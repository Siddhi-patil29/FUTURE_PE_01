interface VercelReq {
  method?: string;
  headers?: Record<string, string | string[] | undefined>;
  body?: Record<string, unknown>;
}

interface VercelRes {
  status: (code: number) => VercelRes;
  json: (data: unknown) => void;
}

const VALID_ENQUIRY_TYPES = new Set([
  'Website Copywriting Services',
  'Website Content Customisation',
  'AI Content Generation Support',
  'Business Collaboration',
  'Technical Support',
  'Internship or Project Enquiry',
  'Other',
]);

// Simple in-memory rate limit per IP (resets on cold start)
const recentSubmissions = new Map<string, number>();

export default async function handler(req: VercelReq, res: VercelRes) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = req.body || {};

    // Honeypot spam check
    if (typeof body.websiteTrap === 'string' && body.websiteTrap.trim().length > 0) {
      return res.status(400).json({ error: 'Invalid submission.' });
    }

    const clientIp =
      (typeof req.headers?.['x-forwarded-for'] === 'string'
        ? req.headers['x-forwarded-for'].split(',')[0].trim()
        : 'unknown') || 'unknown';

    const lastTime = recentSubmissions.get(clientIp);
    if (lastTime && Date.now() - lastTime < 15000) {
      return res
        .status(429)
        .json({ error: 'Please wait a few seconds before submitting another enquiry.' });
    }

    const fullName = String(body.fullName || '').trim();
    const email = String(body.email || '').trim();
    const phone = String(body.phone || '').trim();
    const businessName = String(body.businessName || '').trim();
    const businessCategory = String(body.businessCategory || '').trim();
    const websiteUrl = String(body.websiteUrl || '').trim();
    const enquiryType = String(body.enquiryType || '').trim();
    const subject = String(body.subject || '').trim();
    const message = String(body.message || '').trim();

    if (!fullName || fullName.length < 2) {
      return res.status(400).json({ error: 'Please enter your full name.' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }
    if (phone && !/^[+\d\s\-()]{7,20}$/.test(phone)) {
      return res.status(400).json({ error: 'Please enter a valid phone number.' });
    }
    if (!VALID_ENQUIRY_TYPES.has(enquiryType)) {
      return res.status(400).json({ error: 'Please select a valid enquiry type.' });
    }
    if (!subject || subject.length < 3) {
      return res.status(400).json({ error: 'Please enter a subject.' });
    }
    if (!message || message.length < 10) {
      return res
        .status(400)
        .json({ error: 'Please enter a message of at least 10 characters.' });
    }

    recentSubmissions.set(clientIp, Date.now());

    // 1. Persist to Supabase if configured
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;
    let storedInDatabase = false;

    if (supabaseUrl && supabaseKey) {
      const dbRes = await fetch(`${supabaseUrl}/rest/v1/contact_enquiries`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          Prefer: 'return=minimal',
        },
        body: JSON.stringify({
          full_name: fullName,
          email,
          phone: phone || null,
          business_name: businessName || null,
          business_category: businessCategory || null,
          website_url: websiteUrl || null,
          enquiry_type: enquiryType,
          subject,
          message,
          status: 'New',
        }),
      });

      if (!dbRes.ok) {
        const errText = await dbRes.text();
        return res
          .status(502)
          .json({ error: `Database error while saving enquiry: ${errText}` });
      }
      storedInDatabase = true;
    }

    // 2. Send emails via Resend if configured
    const resendKey = process.env.RESEND_API_KEY;
    const adminEmail = process.env.ADMIN_EMAIL;
    let emailsSent = false;

    if (resendKey && adminEmail) {
      const submittedAt = new Date().toISOString();

      // Admin Notification
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${resendKey}`,
        },
        body: JSON.stringify({
          from: 'CopyCraft AI <onboarding@resend.dev>',
          to: [adminEmail],
          subject: `[CopyCraft AI Enquiry] ${enquiryType}: ${subject}`,
          text: [
            `New contact enquiry received:`,
            ``,
            `Customer Name: ${fullName}`,
            `Customer Email: ${email}`,
            `Business Name: ${businessName || 'Not supplied'}`,
            `Enquiry Type: ${enquiryType}`,
            `Subject: ${subject}`,
            `Message: ${message}`,
            `Submission Date: ${submittedAt}`,
          ].join('\n'),
        }),
      });

      // Customer Acknowledgement
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${resendKey}`,
        },
        body: JSON.stringify({
          from: 'CopyCraft AI <onboarding@resend.dev>',
          to: [email],
          subject: 'Thank You for Contacting CopyCraft AI',
          text: [
            `Hello,`,
            ``,
            `Thank you for reaching out to CopyCraft AI.`,
            ``,
            `We have successfully received your enquiry. Our team appreciates your interest and will review your message.`,
            ``,
            `We look forward to connecting with you.`,
            ``,
            `Best regards,`,
            `CopyCraft AI Team`,
          ].join('\n'),
        }),
      });

      emailsSent = true;
    }

    return res.status(200).json({
      success: true,
      storedInDatabase,
      emailsSent,
      message:
        'Thank you for contacting CopyCraft AI! Your enquiry has been received. We appreciate your interest and will get back to you soon.',
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Failed to process enquiry.';
    return res.status(500).json({ error: msg });
  }
}
