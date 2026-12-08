// Markdown copy of a practice page, built from the content file.
import type { APIRoute } from 'astro';
import { getCollection, getEntries, type CollectionEntry } from 'astro:content';
import { SITE, absoluteLinks, mdDoc, mdResponse } from '../../lib/agent-md.mjs';

export async function getStaticPaths() {
  const practices = await getCollection('practices');
  return practices.map((p) => ({ params: { slug: p.id }, props: { practice: p } }));
}

export const GET: APIRoute = async ({ props }) => {
  const p = props.practice as CollectionEntry<'practices'>;
  const studies = await getEntries(p.data.evidence);
  const body = [
    `# ${p.data.title}`,
    `*${p.data.summary}*`,
    p.body ?? '',
    studies.length ? `## Why\n\n${studies.map((s) => `- [${s.data.shortTitle}](/evidence/${s.id}) (${s.data.strength}): ${s.data.finding}`).join('\n')}` : '',
  ].filter(Boolean).join('\n\n');
  return mdResponse(mdDoc({ title: p.data.title, description: p.data.summary, canonical: `${SITE}/practices/${p.id}` }, absoluteLinks(body)));
};
