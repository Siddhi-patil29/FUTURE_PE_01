import { GoogleGenAI } from '@google/genai';

const GEMINI_MODEL = 'gemini-3.5-flash-lite';

interface VercelReq {
  method?: string;
  body?: {
    prompt?: string;
    systemInstruction?: string;
  };
}

interface VercelRes {
  status: (code: number) => VercelRes;
  json: (data: unknown) => void;
}

export default async function handler(req: VercelReq, res: VercelRes) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { prompt, systemInstruction } = req.body || {};
    if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
      return res.status(400).json({ error: 'Missing or invalid prompt in request body.' });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.error(`[api/generate] Missing GEMINI_API_KEY for model ${GEMINI_MODEL}`);
      return res.status(503).json({
        error:
          'GEMINI_API_KEY is not configured on the server. Add GEMINI_API_KEY in Vercel Project Settings -> Environment Variables and redeploy.',
        model: GEMINI_MODEL,
      });
    }

    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
      config: {
        systemInstruction:
          systemInstruction ||
          'You are CopyCraft AI, an expert website copywriter. Always return valid JSON matching the requested schema.',
        responseMimeType: 'application/json',
        temperature: 0.7,
      },
    });

    if (!response.text) {
      console.error(`[api/generate] Empty response from model ${GEMINI_MODEL}`);
      return res.status(502).json({
        error: `Gemini (${GEMINI_MODEL}) returned an empty response. Please try again.`,
        model: GEMINI_MODEL,
      });
    }

    return res.status(200).json({ text: response.text, model: GEMINI_MODEL });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'AI generation failed';
    console.error(`[api/generate] Error calling model ${GEMINI_MODEL}:`, message);
    const status = message.includes('429') || message.toLowerCase().includes('rate') ? 429 : 500;
    return res.status(status).json({
      error:
        status === 429
          ? 'AI rate limit reached. Please wait a moment and try again.'
          : `[${GEMINI_MODEL}] ${message}`,
      model: GEMINI_MODEL,
    });
  }
}
