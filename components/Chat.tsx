"use client";

import { useState } from 'react';

type Message = { role: 'user' | 'assistant' | 'system'; content: string };

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'system', content: 'You are a helpful agent with calculator and time tools.' },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  async function send() {
    if (!input.trim()) return;
    const nextMessages = [...messages, { role: 'user', content: input } as Message];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);
    try {
      const res = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextMessages }),
      });
      const data = await res.json();
      setMessages([...nextMessages, { role: 'assistant', content: data.reply }]);
    } catch (e: any) {
      setMessages([...nextMessages, { role: 'assistant', content: 'Error: ' + (e?.message ?? 'unknown') }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <div className="card" style={{ marginBottom: 16 }}>
        <div className="message"><span className="role">system</span><br />Simple Agent ready. Try prompts like:</div>
        <div className="hint">- calculate: 12 * (3 + 4)<br />- what is the current time?<br />- add 2.5 and 7.1</div>
      </div>
      <div className="card">
        {messages.filter(m => m.role !== 'system').map((m, i) => (
          <div key={i} className="message">
            <span className="role">{m.role}</span><br />{m.content}
          </div>
        ))}
        <div className="row" style={{ marginTop: 8 }}>
          <input
            className="input"
            placeholder="Ask the agent..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                send();
              }
            }}
            disabled={loading}
          />
          <button className="button" onClick={send} disabled={loading}>{loading ? 'Thinking…' : 'Send'}</button>
        </div>
      </div>
    </div>
  );
}
