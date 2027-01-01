import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Render a paragraph's plain text with selected phrases wrapped in a
 * localized product/resource <Link>. The visible copy is byte-for-byte
 * identical to the original text — only the wrapped phrase becomes a link.
 *
 * `links` is an ordered list of { phrase, href }. Each phrase is replaced at
 * its FIRST non-overlapping occurrence, so callers must pass phrases that
 * appear verbatim in `text` and do not overlap one another.
 */
export interface InlineLinkSpec {
  phrase: string;
  href: string;
}

interface InlineLinkTextProps {
  text: string;
  links: InlineLinkSpec[];
  className?: string;
  linkClassName?: string;
}

export function InlineLinkText({
  text,
  links,
  className,
  linkClassName = "text-[#1C1F24] underline decoration-[#B45309] underline-offset-2 hover:text-[#B45309]",
}: InlineLinkTextProps): ReactNode {
  if (!links.length) return text;

  // Locate first occurrence of each phrase, skipping overlaps.
  const hits: { start: number; end: number; href: string }[] = [];
  for (const l of links) {
    const idx = text.indexOf(l.phrase);
    if (idx < 0) continue;
    const start = idx;
    const end = idx + l.phrase.length;
    if (hits.some((h) => !(end <= h.start || start >= h.end))) continue; // overlap
    hits.push({ start, end, href: l.href });
  }
  hits.sort((a, b) => a.start - b.start);

  if (!hits.length) return text;

  const parts: ReactNode[] = [];
  let cursor = 0;
  hits.forEach((h, i) => {
    if (h.start > cursor) parts.push(text.slice(cursor, h.start));
    parts.push(
      <Link key={i} href={h.href} className={linkClassName}>
        {text.slice(h.start, h.end)}
      </Link>
    );
    cursor = h.end;
  });
  if (cursor < text.length) parts.push(text.slice(cursor));

  return <span className={className}>{parts}</span>;
}

export default InlineLinkText;