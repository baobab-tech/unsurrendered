// Markdown copy of a study page, built from the content file.
import type { APIRoute } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { SITE, absoluteLinks, mdDoc, mdResponse } from '../../lib/agent-md.mjs';

export async function getStaticPaths() {
  const studies = await getCollection('studies');
  return studies.map((s) => ({ params: { slug: s.id }, props: { study: s } }));
}

export const GET: APIRoute = async ({ props }) => {
  const s = props.study as CollectionEntry<'studies'>;
  const d = s.data;
  const practices = (await getCollection('practices')).filter((p) => p.data.evidence.some((e) => e.id === s.id));
  const fields = [
    ['Source', `[${d.title}](${d.url})`],
    ['By', `${d.authors}, ${d.institution}`],
    ['Year', d.year],
    ['Design', d.design],
    ['Sample', d.sample],
    ['Peer reviewed', d.peerReviewed ? 'yes' : 'no'],
    ['Evidence strength', d.strength],
    ['Checked against the source by a person', d.reviewed ? 'yes' : 'no (unchecked draft)'],
    ['Conflicts of interest', d.conflicts],
  ].filter(([, v]) => v !== undefined && v !== '');
  const notes = d.notes.map((n) => `- **${n.kind}:** ${n.text}${n.source ? ` Source: [${n.source.label}](${n.source.url})` : ''}`);
  const body = [
    `# ${d.shortTitle}`,
    d.finding,
    fields.map(([k, v]) => `- ${k}: ${v}`).join('\n'),
    s.body ?? '',
    notes.length ? `## Notes\n\n${notes.join('\n')}` : '',
    practices.length ? `## Try\n\n${practices.map((p) => `- [${p.data.title}](/practices/${p.id})`).join('\n')}` : '',
  ].filter(Boolean).join('\n\n');
  return mdResponse(mdDoc({ title: d.shortTitle, description: d.finding, canonical: `${SITE}/evidence/${s.id}`, strength: d.strength, reviewed: d.reviewed }, absoluteLinks(body)));
};
