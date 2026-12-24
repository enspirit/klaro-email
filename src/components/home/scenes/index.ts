import type { ProblemKey } from '../../../data/problems';
import Answer from './Answer.astro';
import FollowUp from './FollowUp.astro';
import Mailboxes from './Mailboxes.astro';
import Noise from './Noise.astro';
import Questions from './Questions.astro';
import Todos from './Todos.astro';
import Unread from './Unread.astro';
import Who from './Who.astro';

type Tone = 'white' | 'yolk' | 'sky';

/** The drawing of each share, and the colours of the words under its answer, which are those of the drawing. */
export const scenes: Record<ProblemKey, { drawing: typeof Unread; tones: Tone[] }> = {
  unread: { drawing: Unread, tones: ['white', 'yolk', 'sky', 'white'] },
  who: { drawing: Who, tones: ['white', 'sky', 'yolk'] },
  questions: { drawing: Questions, tones: ['yolk', 'white', 'white', 'white'] },
  noise: { drawing: Noise, tones: ['yolk', 'white', 'sky'] },
  mailboxes: { drawing: Mailboxes, tones: ['yolk', 'white', 'sky', 'white'] },
  answer: { drawing: Answer, tones: ['yolk', 'white'] },
  followup: { drawing: FollowUp, tones: ['sky', 'yolk', 'white'] },
  todos: { drawing: Todos, tones: ['yolk', 'sky', 'white'] },
};
