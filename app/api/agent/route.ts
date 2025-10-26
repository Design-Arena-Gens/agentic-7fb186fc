import { NextRequest } from 'next/server';
import { runAgent, type ChatMessage } from '@/lib/agent';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const messages: ChatMessage[] = Array.isArray(body?.messages) ? body.messages : [];
    const reply = await runAgent(messages);
    return new Response(JSON.stringify({ reply }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err?.message ?? 'unknown error' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
}
