// Markdown copy of a study page, built from the content file.
import type { APIRoute } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { SITE, absoluteLinks, mdDoc, mdResponse } from '../../lib/agent-md.mjs';
import { isDated, dataLabel, agesLabel } from '../../data/dated';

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
    ['Data collected', dataLabel(s) ? `${dataLabel(s)}${d.models.length ? ` on ${d.models.join(', ')}` : ''}` : undefined],
    ['About', d.ages ? agesLabel[d.ages] : undefined],
    ['May be dated', isDated(s) ? 'yes: about what the AI could do, data over a year old; look for newer work' : undefined],
    ['Checked against the source', d.reviewed ? 'by a person' : d.aiChecked ? `by AI (${d.aiChecked}), judgement calls by a person; method: /about#checking` : 'no (unchecked draft)'],
    ['Conflicts of interest', d.conflicts],
  ].filter(([, v]) => v !== undefined && v !== '');
  const notes = d.notes.map((n) => `- **${n.kind}:** ${n.text}${n.source ? ` Source: [${n.source.label}](${n.source.url})` : ''}`);
  const body = [
    `# ${d.shortTitle}`,
    d.finding,
    fields.map(([k, v]) => `- ${k}: ${v}`).join('\n'),
    d.versions.length > 1 ? `## How this study changed\n\n${d.versions.map((v) => `- ${v.label} (${v.date}${v.sample ? `, ${v.sample}` : ''}): ${v.claim} [source](${v.url})`).join('\n')}` : '',
    s.body ?? '',
    notes.length ? `## Notes\n\n${notes.join('\n')}` : '',
    practices.length ? `## Try\n\n${practices.map((p) => `- [${p.data.title}](/practices/${p.id})`).join('\n')}` : '',
  ].filter(Boolean).join('\n\n');
  return mdResponse(mdDoc({ title: d.shortTitle, description: d.finding, canonical: `${SITE}/evidence/${s.id}`, strength: d.strength, reviewed: d.reviewed, aiChecked: d.aiChecked, dated: isDated(s) || undefined }, absoluteLinks(body)));
};
