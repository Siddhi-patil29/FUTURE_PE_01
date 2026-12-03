interface VercelReq {
  method?: string;
}

interface VercelRes {
  status: (code: number) => VercelRes;
  json: (data: unknown) => void;
}

export default function handler(req: VercelReq, res: VercelRes) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  return res.status(200).json({
    status: 'ok',
    model: 'gemini-3.5-flash-lite',
    commit: process.env.VERCEL_GIT_COMMIT_SHA || 'local',
    hasGeminiKey: Boolean(process.env.GEMINI_API_KEY),
  });
}
