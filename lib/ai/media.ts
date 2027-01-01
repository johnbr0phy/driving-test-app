import type { Ask, Block } from '@/lib/ai/protocol';

/**
 * The most tokens one picture can cost on any Claude model: larger ones are scaled down first.
 * https://platform.claude.com/docs/en/build-with-claude/vision, checked December 31, 2026.
 */
export const MAX_IMAGE_TOKENS = 4784;

/** A whole PDF has no cost ceiling we can work out from its bytes, so it is never sent. */
export const PDF_NOTE = 'This PDF was not opened: whole PDFs cannot be read here. Read it again with the pages option to see chosen pages as pictures, or take its text out with pdftotext (python3 can run it).';

function mapBlocks(ask: Ask, change: (b: Block) => Block): Ask {
  const visit = (b: Block): Block => {
    const next = change(b);
    return next === b && Array.isArray(b.content) ? { ...b, content: (b.content as Block[]).map(visit) } : next;
  };
  return { ...ask, messages: ask.messages.map((m) => typeof m.content === 'string' ? m : { ...m, content: m.content.map(visit) }) };
}

/** Puts a note in place of each whole PDF. The file stays in the conversation, so refusing it would end the run. */
export function withoutDocuments(ask: Ask): Ask {
  return mapBlocks(ask, (b) => b.type === 'document' ? { type: 'text', text: PDF_NOTE } : b);
}

/** An upper bound on the input tokens: UTF-8 bytes bound the text, and each picture counts at its ceiling. */
export function inputTokenBound(ask: Ask): { tokens: number; images: number } {
  let images = 0;
  const text = mapBlocks(ask, (b) => { if (b.type !== 'image') return b; images++; return { type: 'image' }; });
  return { tokens: Buffer.byteLength(JSON.stringify(text)) + images * MAX_IMAGE_TOKENS, images };
}
