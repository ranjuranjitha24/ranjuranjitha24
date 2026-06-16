import { NextRequest } from 'next/server';
import { SYSTEM_PROMPT } from '@/config/ai-prompt';
import { portfolioData } from '@/config/data';

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    const systemMessage = {
      role: 'system',
      content: `${SYSTEM_PROMPT}\n\nPORTFOLIO DATA:\n${JSON.stringify(portfolioData, null, 2)}`
    };

    const payload = {
      model: 'llama3',
      messages: [systemMessage, ...messages],
      stream: true,
    };

    const response = await fetch('http://127.0.0.1:11434/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Ollama API error: ${response.statusText}`);
    }

    // Return the stream directly to the client
    return new Response(response.body, {
      headers: {
        'Content-Type': 'application/x-ndjson',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });
  } catch (error) {
    console.error('Chat API Error:', error);
    return new Response(JSON.stringify({ error: 'Failed to connect to local Ollama instance. Make sure it is running.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
