// Guide text may hold links written as [label](/path/ or https://...). Nothing else is parsed.
export type TextPart = { text: string; href?: string };

export function textParts(source: string): TextPart[] {
  const parts: TextPart[] = [];
  let end = 0;
  for (const m of source.matchAll(/\[([^\]]+)\]\(((?:\/|https:\/\/)[^)\s]*)\)/g)) {
    if (m.index > end) parts.push({ text: source.slice(end, m.index) });
    parts.push({ text: m[1], href: m[2] });
    end = m.index + m[0].length;
  }
  if (end < source.length) parts.push({ text: source.slice(end) });
  return parts;
}

// The same text as a visitor reads it
export const plainText = (source: string) => textParts(source).map((p) => p.text).join("");
