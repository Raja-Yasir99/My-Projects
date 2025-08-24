import { NextRequest } from 'next/server';
import { z } from 'zod';
import { getOpenAIClient } from '@/lib/openai';
import { buildResumePrompt, type BigTechKey } from '@/lib/prompts';

const BodySchema = z.object({
  jobDescription: z.string().min(30),
  rawResume: z.string().min(30),
  targetCompany: z.enum(['google', 'amazon', 'meta', 'apple', 'microsoft']).optional()
});

export async function POST(req: NextRequest) {
  try {
    const json = await req.json();
    const { jobDescription, rawResume, targetCompany } = BodySchema.parse(json);

    const prompt = buildResumePrompt({ jobDescription, rawResume, targetCompany: targetCompany as BigTechKey | undefined });
    const openai = getOpenAIClient();

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: 'You are a rigorous resume optimizer focused on big-tech hiring.' },
        { role: 'user', content: prompt }
      ],
      temperature: 0.3,
      max_tokens: 1200
    });

    const text = completion.choices[0]?.message?.content ?? '';

    return new Response(JSON.stringify({ result: text }), {
      status: 200,
      headers: { 'content-type': 'application/json' }
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return new Response(JSON.stringify({ error: message }), {
      status: 400,
      headers: { 'content-type': 'application/json' }
    });
  }
}
