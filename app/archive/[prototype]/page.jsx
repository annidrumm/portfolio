import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { notFound } from 'next/navigation';

const archives = {
  'mindful-journal-1-0': { title: 'Mindful Journal 1.0', file: 'mindful-journal-1.0.html' },
  'health-in-minutes-1-0': { title: 'Health in Minutes 1.0', file: 'health-in-minutes-1.0.html' },
};

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(archives).map(prototype => ({ prototype }));
}
export async function generateMetadata({ params }) {
  const { prototype } = await params;
  const archive = archives[prototype];
  return { title: archive ? archive.title + ' · Archived prototype' : 'Archived prototype', robots: { index: false, follow: false } };
}

export default async function ArchivePage({ params }) {
  const { prototype } = await params;
  const archive = archives[prototype];
  if (!archive) notFound();
  const html = await readFile(join(process.cwd(), 'public', 'archive', archive.file), 'utf8');
  return <iframe
    title={archive.title}
    srcDoc={html}
    sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
    style={{ display: 'block', width: '100%', height: '100dvh', border: 0 }}
  />;
}
