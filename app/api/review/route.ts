import Groq from 'groq-sdk'
import { NextResponse } from 'next/server'

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })

export async function POST(request: Request) {
  try {
    const { text } = await request.json()

    if (!text || !text.trim()) {
      return NextResponse.json({ error: 'Text is required.' }, { status: 400 })
    }

    const prompt = `You are a professional writing coach. Review the text below and return ONLY a valid JSON object — no markdown, no code fences, no extra text. Raw JSON only.

The JSON must have exactly these fields:
- "tone": one sentence describing the overall tone
- "clarity": one sentence on how clear and readable it is
- "suggestions": array of exactly 3 specific improvement tips (each a string)
- "revised": a lightly improved version of the original text

Text to review:
"""
${text}
"""

Return ONLY the raw JSON object.`

    const completion = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 1024,
    })

    const rawText = completion.choices[0]?.message?.content ?? ''

    // Strip any code fences the model might add
    const cleaned = rawText
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim()

    const parsed = JSON.parse(cleaned)

    return NextResponse.json(parsed)
  } catch (err: unknown) {
    const errorMessage =
      err instanceof Error ? err.message : 'An unexpected error occurred.'
    return NextResponse.json({ error: errorMessage }, { status: 500 })
  }
}
