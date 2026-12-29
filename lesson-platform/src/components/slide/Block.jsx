import { Prose } from './Prose.jsx';
import { SectionHeading } from './SectionHeading.jsx';
import { ExampleCard } from './ExampleCard.jsx';
import { WhyBox } from './WhyBox.jsx';
import { Note } from './Note.jsx';
import { ActivityBox } from './ActivityBox.jsx';
import { RememberBox } from './RememberBox.jsx';
import { FormulaRow } from './FormulaRow.jsx';
import { QuickCheck } from './QuickCheck.jsx';
import { StepPlayer } from './StepPlayer.jsx';
import { FigureSlot } from './FigureSlot.jsx';
import { Board } from './Board.jsx';
import { LinkBlock } from './LinkBlock.jsx';

const MAP = { prose: Prose, heading: SectionHeading, example: ExampleCard, why: WhyBox, note: Note, activity: ActivityBox,
  remember: RememberBox, formula: FormulaRow, check: QuickCheck, steps: StepPlayer, figure: FigureSlot, board: Board, link: LinkBlock };

/** Renders one content block by its type. Unknown types render nothing. */
export function Block({ block }) {
  const C = MAP[block.type];
  return C ? <C {...block} /> : null;
}
