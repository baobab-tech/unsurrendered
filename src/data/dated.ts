// Flags findings that may be out of date because the AI they tested has changed.
// A finding about what the model could do (ages: 'model') is flagged once its
// fieldwork is more than DATED_AFTER_MONTHS before the build. Findings about how
// people behave (ages: 'person') are not flagged. The site is rebuilt monthly.
import type { CollectionEntry } from 'astro:content';

export const DATED_AFTER_MONTHS = 12;

type Study = CollectionEntry<'studies'>;
type Moment = CollectionEntry<'timeline'>;

const months = (ym: string) => {
  const [y, m] = ym.split('-').map(Number);
  return y * 12 + (m - 1);
};
const now = () => {
  const d = new Date();
  return d.getUTCFullYear() * 12 + d.getUTCMonth();
};

// Fieldwork date, or failing that the first public release (data is at least that old).
export const dataDate = (s: Study) => s.data.fieldwork ?? s.data.fieldworkBy;

export const dataLabel = (s: Study) =>
  s.data.fieldwork ? s.data.fieldwork : s.data.fieldworkBy ? `by ${s.data.fieldworkBy}` : undefined;

// The same for people: "Mar 2025", or "by Jul 2026" when only the release month is known.
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const monthYear = (ym: string) => `${MONTHS[Number(ym.slice(5, 7)) - 1]} ${ym.slice(0, 4)}`;
export const dataMonth = (s: Study) =>
  s.data.fieldwork ? monthYear(s.data.fieldwork) : s.data.fieldworkBy ? `by ${monthYear(s.data.fieldworkBy)}` : undefined;

export const isDated = (s: Study) => {
  const d = dataDate(s);
  return s.data.ages === 'model' && !!d && now() - months(d) > DATED_AFTER_MONTHS;
};

// Newer studies on the same theme that are not dated themselves.
// Studies sharing a domain (e.g. writing, coding) come first, then newest data first.
export const newerWork = (s: Study, all: Study[], max = 3) => {
  const d = dataDate(s);
  if (!d) return [];
  const shares = (o: Study) => (o.data.domain.some((x) => s.data.domain.includes(x)) ? 1 : 0);
  return all
    .filter((o) => o.id !== s.id && o.data.theme === s.data.theme && dataDate(o) && months(dataDate(o)!) > months(d) && !isDated(o))
    .sort((a, b) => shares(b) - shares(a) || months(dataDate(b)!) - months(dataDate(a)!))
    .slice(0, max);
};

// Capability entries on the timeline dated after the fieldwork.
export const capabilitiesSince = (s: Study, timeline: Moment[]) =>
  dataDate(s)
    ? timeline.filter((t) => t.data.kind === 'capability' && months(t.data.date) > months(dataDate(s)!)).sort((a, b) => months(a.data.date) - months(b.data.date))
    : [];

export const agesLabel = { person: 'how people behave (ages slowly)', model: 'what the AI could do (ages fast)' } as const;
