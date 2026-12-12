import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { MODULES, chapterMeta } from '@/lib/gcp/curriculum';
import { getChapter } from '@/lib/gcp/content';
import { ChapterView } from '../../_components/ChapterView';

export const dynamicParams = false;

export function generateStaticParams() {
  return MODULES.flatMap((m) => m.chapters.map((c) => ({ module: m.id, chapter: c.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ module: string; chapter: string }> }): Promise<Metadata> {
  const { module, chapter } = await params;
  const meta = chapterMeta(`${module}/${chapter}`);
  if (!meta) return {};
  const t = meta.chapter.title;
  const title = typeof t === 'string' ? t : `${t.zh} · ${t.en ?? ''}`;
  return { title: `${title} — Google Cloud Data & AI Portal` };
}

export default async function Page({ params }: { params: Promise<{ module: string; chapter: string }> }) {
  const { module, chapter } = await params;
  const data = getChapter(`${module}/${chapter}`);
  if (!data) notFound();
  return <ChapterView chapter={data} />;
}
