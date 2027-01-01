import { appendFileSync } from 'node:fs';
import { createServer } from 'node:http';
import type { AiSession } from '@/lib/server/ai';
import { AiRejected, AiUnavailable } from '@/lib/ai/budget';
import { inputTokenBound, withoutDocuments } from '@/lib/ai/media';
import type { Reply } from '@/lib/ai/protocol';

function events(reply: Reply): string {
  const event = (type: string, data: object) => `event: ${type}\ndata: ${JSON.stringify({ type, ...data })}\n\n`;
  let s = event('message_start', { message: { ...reply, content: [], stop_reason: null, usage: { ...reply.usage, output_tokens: 0 } } });
  reply.content.forEach((b, index) => {
    s += event('content_block_start', { index, content_block: b.type === 'text' ? { ...b, text: '' } : b.type === 'tool_use' ? { ...b, input: {} } : b.type === 'thinking' ? { ...b, thinking: '', signature: '' } : b });
    if (b.type === 'text') s += event('content_block_delta', { index, delta: { type: 'text_delta', text: b.text } });
    if (b.type === 'tool_use') s += event('content_block_delta', { index, delta: { type: 'input_json_delta', partial_json: JSON.stringify(b.input) } });
    // The CLI builds a thinking block from its deltas only. Without them it sends the
    // block back with an empty signature, and the provider refuses the next request.
    if (b.type === 'thinking') {
      s += event('content_block_delta', { index, delta: { type: 'thinking_delta', thinking: b.thinking } });
      s += event('content_block_delta', { index, delta: { type: 'signature_delta', signature: b.signature } });
    }
    s += event('content_block_stop', { index });
  });
  return s + event('message_delta', { delta: { stop_reason: reply.stop_reason, stop_sequence: reply.stop_sequence }, usage: reply.usage }) + event('message_stop', {});
}

/** The action hides the CLI's output, so failures also go to a file the workflow prints. */
function logFailure(message: string) {
  const line = `[ai-gateway] ${message}`;
  console.error(line);
  if (process.env.AI_GATEWAY_LOG) try { appendFileSync(process.env.AI_GATEWAY_LOG, `${new Date().toISOString()} ${line}\n`); } catch { /* logging never fails a request */ }
}

export function createAiGateway(ai: Pick<AiSession, 'create'>, token: string) {
  return createServer(async (req, res) => {
    if (req.headers['x-api-key'] !== token && req.headers.authorization !== `Bearer ${token}`) { res.writeHead(401).end(); return; }
    try {
      const buffers: Buffer[] = []; let size = 0;
      for await (const chunk of req) {
        size += chunk.length;
        if (size > 32_000_000) throw new Error('Request too large');
        buffers.push(chunk);
      }
      const body = JSON.parse(Buffer.concat(buffers).toString());
      if (req.url?.split('?')[0] === '/v1/messages/count_tokens') {
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ input_tokens: inputTokenBound(withoutDocuments(body)).tokens + 8192 })); return;
      }
      if (req.url?.split('?')[0] !== '/v1/messages') { res.writeHead(404).end(); return; }
      // Strip client-only settings and unsupported provider fallback/pricing hints.
      const reply = await ai.create({ model: body.model, max_tokens: Math.min(body.max_tokens, 16000),
        system: body.system, messages: body.messages, tools: body.tools, output_config: body.output_config,
        tool_choice: body.tool_choice, stop_sequences: body.stop_sequences }, String(req.headers['anthropic-beta'] ?? ''));
      res.setHeader('Content-Type', body.stream ? 'text/event-stream' : 'application/json');
      res.end(body.stream ? events(reply) : JSON.stringify(reply));
    } catch (e) {
      // Pass a refusal on with its own status. On a 400 the CLI resends the request
      // without the feature that was refused; behind a 500 it only repeats the same
      // request until it gives up.
      if (e instanceof AiRejected) {
        logFailure(`${e.message}${e.reason ? `: ${e.reason}` : ''}`);
        res.writeHead(e.status, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ type: 'error', error: { type: 'invalid_request_error', message: e.message } }));
        return;
      }
      const budget = e instanceof AiUnavailable;
      logFailure(e instanceof Error ? e.message : 'unknown error');
      res.writeHead(budget ? 402 : 500, { 'Content-Type': 'application/json' });
      // Do not emit provider responses or prompts into logs.
      res.end(JSON.stringify({ type: 'error', error: { type: budget ? 'billing_error' : 'api_error', message: budget ? 'Both AI providers are unavailable or out of budget' : 'AI request failed' } }));
    }
  });
}
