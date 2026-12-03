interface VercelReq {
  method?: string;
  headers?: Record<string, string | string[] | undefined>;
  body?: Record<string, unknown>;
}

interface VercelRes {
  status: (code: number) => VercelRes;
  json: (data: unknown) => void;
}

const VALID_STATUSES = new Set(['New', 'In Progress', 'Resolved']);

export default async function handler(req: VercelReq, res: VercelRes) {
  const adminSecret = process.env.ADMIN_SECRET;
  const authHeader = req.headers?.authorization;
  const token =
    typeof authHeader === 'string' && authHeader.startsWith('Bearer ')
      ? authHeader.slice(7).trim()
      : '';

  if (!adminSecret) {
    return res.status(503).json({
      error: 'ADMIN_SECRET is not configured on the server.',
    });
  }

  if (!token || token !== adminSecret) {
    return res.status(401).json({ error: 'Unauthorized: invalid admin credentials.' });
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceKey) {
    return res.status(503).json({
      error:
        'SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be configured on the server for admin enquiry management.',
    });
  }

  if (req.method === 'GET') {
    const response = await fetch(
      `${supabaseUrl}/rest/v1/contact_enquiries?select=*&order=created_at.desc`,
      {
        headers: {
          apikey: serviceKey,
          Authorization: `Bearer ${serviceKey}`,
        },
      }
    );

    if (!response.ok) {
      return res.status(502).json({ error: 'Failed to fetch enquiries from database.' });
    }
    const enquiries = await response.json();
    return res.status(200).json({ enquiries });
  }

  if (req.method === 'PATCH') {
    const { id, status } = req.body || {};
    if (!id || typeof status !== 'string' || !VALID_STATUSES.has(status)) {
      return res.status(400).json({ error: 'Invalid enquiry ID or status.' });
    }

    const response = await fetch(
      `${supabaseUrl}/rest/v1/contact_enquiries?id=eq.${encodeURIComponent(String(id))}`,
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          apikey: serviceKey,
          Authorization: `Bearer ${serviceKey}`,
        },
        body: JSON.stringify({ status }),
      }
    );

    if (!response.ok) {
      return res.status(502).json({ error: 'Failed to update enquiry status.' });
    }

    return res.status(200).json({ success: true });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
