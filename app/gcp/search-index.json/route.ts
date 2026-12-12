import { MODULES } from '@/lib/gcp/curriculum';
import { CHAPTERS } from '@/lib/gcp/content';
import { GLOSSARY } from '@/lib/gcp/glossary';
import type { Block, L } from '@/lib/gcp/types';
import { questions as QA } from '@/lib/gcp/content/interview/questions-a';
import { questions as QB } from '@/lib/gcp/content/interview/questions-b';

export const dynamic = 'force-static';

interface Hit { t: string; s: string; x: string; h: string; k: string }

const both = (l: L | undefined) => (l == null ? '' : typeof l === 'string' ? l : `${l.zh} ${l.en ?? ''}`);
const clip = (s: string, n = 600) => s.replace(/[*`\[\]!|]/g, ' ').replace(/\s+/g, ' ').slice(0, n);

function walk(blocks: Block[], href: string, where: string, out: Hit[]) {
  for (const b of blocks) {
    if (b.t === 'h') out.push({ k: 'section', t: both(b.text), s: where, x: '', h: b.id ? `${href}#${b.id}` : href });
    else if (b.t === 'concept') out.push({ k: 'concept', t: `${both(b.c.title)} ${b.c.en}`, s: where, x: clip(`${both(b.c.oneLine)} ${both(b.c.plain)} ${b.c.say}`), h: `${href}#${b.c.id}` });
    else if (b.t === 'product') out.push({ k: 'product', t: b.p.name, s: where, x: clip(`${both(b.p.tagline)} ${both(b.p.problem)} ${both(b.p.category)}`), h: `${href}#${b.p.id}` });
    else if (b.t === 'interview') out.push({ k: 'interview', t: b.q.q.en, s: where, x: clip(`${b.q.q.zh} ${b.q.strong.en}`), h: `${href}#${b.q.id}` });
    else if (b.t === 'tree') out.push({ k: 'tool', t: both(b.tree.title), s: where, x: '', h: href });
    else if (b.t === 'scenario') out.push({ k: 'tool', t: both(b.s.title), s: where, x: clip(both(b.s.context), 300), h: href });
    else if (b.t === 'widget' && b.title) out.push({ k: 'tool', t: both(b.title), s: where, x: '', h: href });
    else if (b.t === 'details') walk(b.blocks, href, where, out);
  }
}

export function GET() {
  const out: Hit[] = [];
  for (const m of MODULES) {
    for (const c of m.chapters) {
      const id = `${m.id}/${c.slug}`;
      const href = `/gcp/${id}/`;
      const where = `M${m.n} · ${both(m.title)}`;
      const ch = CHAPTERS[id];
      out.push({ k: 'chapter', t: both(c.title), s: where, x: clip(both(ch?.summary)), h: href });
      if (ch) walk(ch.blocks, href, `M${m.n} · ${both(c.title)}`, out);
    }
  }
  for (const q of [...QA, ...QB]) out.push({ k: 'interview', t: q.q.en, s: 'M11 · Question bank', x: clip(`${q.q.zh} ${q.strong.en}`), h: `/gcp/interview/questions/#${q.id}` });
  for (const g of GLOSSARY) out.push({ k: 'term', t: `${g.en} ${g.zh !== g.en ? g.zh : ''}`, s: 'Glossary', x: clip(`${g.def.zh} ${g.def.en}`, 300), h: `/gcp/glossary/#${g.id}` });
  return Response.json(out);
}
