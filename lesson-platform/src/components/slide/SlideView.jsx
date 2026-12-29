import { TitleArea } from './TitleArea.jsx';
import { Block } from './Block.jsx';
import { EmptyState } from '../shared/EmptyState.jsx';
/** @param {{slide:import('../../types').Slide}} p */
export function SlideView({ slide }) {
  return (
    <article class="slide" key={slide.id}>
      <TitleArea label={slide.label} title={slide.title} />
      {slide.blocks.length ? slide.blocks.map((b, i) => <Block key={i} block={b} />)
        : <EmptyState icon="book" title="This slide has no content yet" />}
    </article>
  );
}
