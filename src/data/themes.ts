// Order and labels for grouping studies on the evidence page.
export const themes = [
  { id: 'offloading', label: 'Memory and offloading', line: 'What happens to what we remember when a tool remembers for us.' },
  { id: 'judgement', label: 'Judgement and trust', line: 'When people follow AI advice, including wrong advice.' },
  { id: 'metacognition', label: 'Knowing what you know', line: 'Whether AI changes how well we judge our own understanding.' },
  { id: 'learning', label: 'Learning', line: 'Students and novices learning with AI, with and without guardrails.' },
  { id: 'creativity', label: 'Creativity and sameness', line: 'Better individual ideas, fewer different ones.' },
  { id: 'work', label: 'Skills at work', line: 'Output goes up. Whether skill does is a separate question.' },
  { id: 'what-helps', label: 'What helps', line: 'Designs and habits that keep people thinking while using AI.' },
] as const;

export const stanceLabel = { harm: 'hurt', mixed: 'mixed', benefit: 'helped', null: 'no effect' } as const;
