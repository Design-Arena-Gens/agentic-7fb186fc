export type ChatMessage = { role: 'user' | 'assistant' | 'system'; content: string };

function safeEvalMath(expression: string): string {
  try {
    // Very constrained evaluator: numbers, operators, parentheses, decimal points, spaces
    if (!/^[-+*/().%\d\s]+$/.test(expression)) {
      return 'I can only evaluate basic arithmetic.';
    }
    // eslint-disable-next-line no-new-func
    const result = Function(`"use strict"; return (${expression})`)();
    if (typeof result === 'number' && Number.isFinite(result)) {
      return String(result);
    }
    return 'Could not compute a finite number.';
  } catch {
    return 'Sorry, I could not evaluate that expression.';
  }
}

function now(): string {
  return new Date().toLocaleString();
}

function detectCalculation(text: string): string | null {
  const calcPrefix = /^(calc|calculate)\s*:\s*(.+)$/i.exec(text.trim());
  if (calcPrefix) return calcPrefix[2];
  // Try to extract simple math like "what is 2+2" or "add 3 and 4"
  const simple = /([-+]?\d+(?:\.\d+)?)\s*([+\-*/%])\s*([-+]?\d+(?:\.\d+)?)/.exec(text);
  if (simple) return `${simple[1]} ${simple[2]} ${simple[3]}`;
  const addTwo = /add\s+([-+]?\d+(?:\.\d+)?)\s+(?:and|&|to)\s+([-+]?\d+(?:\.\d+)?)/i.exec(text);
  if (addTwo) return `${addTwo[1]} + ${addTwo[2]}`;
  return null;
}

export async function runAgent(messages: ChatMessage[]): Promise<string> {
  const last = messages[messages.length - 1];
  const userText = last?.content ?? '';

  const calc = detectCalculation(userText);
  if (calc) {
    const value = safeEvalMath(calc);
    return `Result: ${value}`;
  }

  if (/\b(time|date|day)\b/i.test(userText)) {
    return `Current time: ${now()}`;
  }

  // Default helpful echo
  return "I'm a simple agent. Try 'calculate: 3*(4+5)' or ask for the time.";
}
