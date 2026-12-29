import { Ring } from '../shared/Ring.jsx';
import { Icon } from '../shared/Icon.jsx';
import { EmptyState } from '../shared/EmptyState.jsx';
import { Md } from '../shared/Md.jsx';
/** One section (or list): its questions, what you got, where to go next. */
export function SectionPage({ s, store }) {
  if (!s) return <main class="page"><EmptyState title="Section not found" action={<a class="btn btn-secondary" href="#practice">Back to practice</a>} /></main>;
  const base = `#practice-${s.chapter}-${s.section}`, qs = s.questions;
  const tried = qs.filter((q) => store.res[q.id]).length;
  const next = Math.max(1, qs.findIndex((q) => !store.res[q.id]) + 1);
  return (
    <main class="page page-narrow">
      <a class="backlink" href="#practice"><Icon name="back" size={18} />Practice</a>
      <h1 tabIndex={-1}>{s.title}</h1>
      {qs.length ? <>
        <p class="lead"><Ring value={tried / qs.length} size={22} /> {tried} of {qs.length} tried</p>
        <a class="btn btn-primary btn-lg" href={`${base}-${next}`}>{!tried ? 'Start' : tried === qs.length ? 'Go through again' : `Continue at question ${next}`}</a>
        <ol class="qlist">
          {qs.map((q, i) => (
            <li key={q.id}><a href={`${base}-${i + 1}`} class={store.res[q.id] ? `is-${store.res[q.id]}` : ''}>
              <span class="qlist-n">{i + 1}</span><span class="qlist-t"><Md text={q.prompt.split('\n')[0]} /></span>
              {store.mark.has(q.id) && <Icon name="flag" size={16} />}<Icon name="next" size={18} /></a></li>
          ))}
        </ol>
      </> : <EmptyState title="Nothing here yet" text={s.empty || 'Questions appear here once there are some.'} action={<a class="btn btn-secondary" href="#practice">Back to practice</a>} />}
    </main>
  );
}
