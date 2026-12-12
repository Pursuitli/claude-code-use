import { notFound } from 'next/navigation';
import { MODULES, moduleById } from '@/lib/gcp/curriculum';
import { getChapter } from '@/lib/gcp/content';
import { ModuleView } from '../_components/ModuleView';

export const dynamicParams = false;
export function generateStaticParams() { return MODULES.map((m) => ({ module: m.id })); }

export default async function Page({ params }: { params: Promise<{ module: string }> }) {
  const { module } = await params;
  const m = moduleById(module);
  if (!m) notFound();
  const chapters = m.chapters.map((c) => {
    const ch = getChapter(`${m.id}/${c.slug}`);
    return { slug: c.slug, summary: ch?.summary ?? '', outcomes: ch?.outcomes ?? [] };
  });
  return <ModuleView moduleId={m.id} chapters={chapters} />;
}
