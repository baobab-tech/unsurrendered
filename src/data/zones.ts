// The task map: two questions sort any task into one of four zones.
//   across: how easy is it to check what the AI gives you?
//   up:     is this a skill or judgement you want to keep?
export const zones = [
  {
    id: 'hand-over', label: 'Hand it over', check: 'easy', keep: false,
    line: 'Easy to check, and not a skill you need. Let the AI do it and glance at the result.',
    habit: 'Glance at the result before you use it.',
  },
  {
    id: 'hand-over-and-check', label: 'Hand it over, then check', check: 'hard', keep: false,
    line: 'You do not need the skill, but errors hide well. Check the parts that would hurt if wrong.',
    habit: 'Read the plan before it runs. Then check the claim that would hurt if wrong.',
  },
  {
    id: 'think-first', label: 'Think first, then ask', check: 'easy', keep: true,
    line: 'A skill you want to grow. Make your own attempt, then use AI to compare, hint or critique.',
    habit: 'Attempt first. Ask for hints or critique, not the answer.',
  },
  {
    id: 'keep-it', label: 'Keep it yours', check: 'hard', keep: true,
    line: 'Judgement, values and relationships. Decide yourself. Use AI as a second opinion, after.',
    habit: 'Decide first. Then ask the AI to argue against you.',
  },
] as const;

export const kinds = {
  remember: 'remembering', find: 'finding', understand: 'understanding', produce: 'producing',
  analyse: 'analysing', decide: 'deciding', create: 'creating', relate: 'relating to people',
} as const;
