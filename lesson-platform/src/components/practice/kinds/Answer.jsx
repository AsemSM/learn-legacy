import { Choices } from './Choices.jsx';
import { MatchAnswer } from './MatchAnswer.jsx';
import { NumericAnswer } from './NumericAnswer.jsx';
import { ShortAnswer } from './ShortAnswer.jsx';
import { WrittenAnswer } from './WrittenAnswer.jsx';
const KIND = { mcq: Choices, multi: Choices, match: MatchAnswer, numeric: NumericAnswer, short: ShortAnswer, written: WrittenAnswer };
/** Picks the answer area for a question's kind. */
export function Answer({ q, onGraded }) { const C = KIND[q.kind]; return C ? <C q={q} onGraded={onGraded} /> : null; }
