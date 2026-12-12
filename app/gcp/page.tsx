import { HomeView } from './_components/HomeView';
import { CHAPTERS } from '@/lib/gcp/content';
import { GLOSSARY } from '@/lib/gcp/glossary';
import type { Block } from '@/lib/gcp/types';
import { questions as QA } from '@/lib/gcp/content/interview/questions-a';
import { questions as QB } from '@/lib/gcp/content/interview/questions-b';

function count(blocks: Block[], acc: Record<string, number>) {
  for (const b of blocks) {
    acc[b.t] = (acc[b.t] ?? 0) + 1;
    if (b.t === 'quiz') acc.questions = (acc.questions ?? 0) + b.questions.length;
    if (b.t === 'details') count(b.blocks, acc);
  }
}

export default function Page() {
  const acc: Record<string, number> = {};
  Object.values(CHAPTERS).forEach((c) => count(c.blocks, acc));
  return (
    <HomeView stats={{
      concepts: acc.concept ?? 0, products: acc.product ?? 0, interview: (acc.interview ?? 0) + QA.length + QB.length,
      interactive: (acc.widget ?? 0) + (acc.tree ?? 0) + (acc.scenario ?? 0), questions: acc.questions ?? 0, terms: GLOSSARY.length,
    }} />
  );
}
