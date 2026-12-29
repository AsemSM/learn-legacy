import * as stub from '../../stubs.js';
import { Button } from '../shared/Button.jsx';
import { Card } from '../shared/Card.jsx';
import { Chip } from '../shared/Chip.jsx';
import { Icon, iconNames } from '../shared/Icon.jsx';
import { EmptyState } from '../shared/EmptyState.jsx';
import { Ring } from '../shared/Ring.jsx';
import { SegBar } from '../shared/SegBar.jsx';
import { ThemeToggle } from '../shared/ThemeToggle.jsx';
import { TopBar } from '../shell/TopBar.jsx';
import { Outline } from '../shell/Outline.jsx';
import { ProgressBar } from '../shell/ProgressBar.jsx';
import { BottomBar } from '../shell/BottomBar.jsx';
import { ResumeToast } from '../shell/ResumeToast.jsx';
import { ContinueCard } from '../course/ContinueCard.jsx';
import { PracticeSummaryCard } from '../course/PracticeSummaryCard.jsx';
import { ChapterCard } from '../course/ChapterCard.jsx';
import { Block } from '../slide/Block.jsx';
import { TitleArea } from '../slide/TitleArea.jsx';
import { ChapterPicker } from '../practice/ChapterPicker.jsx';
import { PracticeContinueCard } from '../practice/PracticeContinueCard.jsx';
import { ListCards } from '../practice/ListCards.jsx';
import { ChapterGroup } from '../practice/ChapterGroup.jsx';
import { SectionCard } from '../practice/SectionCard.jsx';
import { ClassActivitiesCard } from '../practice/ClassActivitiesCard.jsx';
import { NumberStrip } from '../practice/NumberStrip.jsx';
import { NoteCard } from '../notebook/NoteCard.jsx';
import { Composer } from '../notebook/Composer.jsx';
import { TestMeCard } from '../notebook/TestMeCard.jsx';

const ch = stub.course.chapters[0], done = stub.progress.done;
const Item = ({ name, children, wide }) => <div class={`g-item${wide ? ' is-wide' : ''}`}><span class="g-name">{name}</span><div class="g-demo">{children}</div></div>;
const Group = ({ title, children }) => <section class="g-group"><h2 class="h2">{title}</h2><div class="g-grid">{children}</div></section>;

/** Every component with stub props, for review. */
export function Gallery() {
  return (
    <div class="shell">
      <TopBar crumbs={[{ label: 'Course', href: '#home' }, { label: 'Gallery' }]} mode="learn" modeHrefs={{ learn: '#home', practice: '#practice', notebook: '#notebook' }} />
      <main class="page gallery">
        <h1>Component gallery</h1>
        <p class="lead g-lead">Every UI part with placeholder props. Pages: <a href="#home">course</a>, <a href="#1-5">slide</a>, <a href="#practice">practice</a>, <a href="#practice-1-a">section</a>, <a href="#practice-1-a-2">question</a>, <a href="#notebook">notebook</a>.</p>

        <Group title="Shared">
          <Item name="Buttons"><div class="g-row">
            <Button kind="primary">Primary</Button><Button>Secondary</Button><Button kind="quiet" icon="back">Quiet</Button>
            <Button icon="close" label="Close" /><Button kind="primary" disabled>Disabled</Button><Button kind="primary" busy>Saving</Button></div></Item>
          <Item name="Chips"><div class="g-row"><Chip>Plain</Chip><Chip tone="good">Right</Chip><Chip tone="bad">To review</Chip><Chip tone="amber">Key</Chip><Chip pressed onClick={() => {}}>Pressed</Chip><Chip onClick={() => {}}>Toggle</Chip></div></Item>
          <Item name="Rings and bar"><div class="g-row"><Ring value={0} /><Ring value={0.4} /><Ring value={1} /><Ring value={0.66} size={28} /></div>
            <SegBar segs={[{ value: 1 }, { value: 0.5, current: true }, { value: 0 }]} /></Item>
          <Item name="Theme toggle"><ThemeToggle /></Item>
          <Item name="Icons" wide><div class="g-row g-icons">{iconNames.map((n) => <span key={n} title={n}><Icon name={n} /></span>)}</div></Item>
          <Item name="Cards"><div class="g-stack"><Card><p>Plain card</p></Card><Card tone="accent"><p>Accent card</p></Card><Card tone="soft"><p>Soft card</p></Card><Card href="#gallery"><p>Link card, hover me</p></Card></div></Item>
          <Item name="Empty state"><EmptyState title="Nothing here yet" text="A short line says what will appear and when." action={<Button>Go somewhere</Button>} /></Item>
        </Group>

        <Group title="Shell">
          <Item name="Progress bar" wide><ProgressBar chapter={ch} done={done} current="5" /></Item>
          <Item name="Rail outline (also the phone sheet)"><div class="g-rail"><Outline chapter={ch} done={done} current="5" /></div></Item>
          <Item name="Bottom bar"><div class="g-static"><BottomBar backHref="#gallery" nextHref="#gallery" nextTitle="Middle slide 2" pos="5 of 9" /></div>
            <div class="g-static"><BottomBar nextTitle="" pos="9 of 9" /></div></Item>
          <Item name="Resume toast"><div class="g-static"><ResumeToast title="Middle slide 2" href="#1-5" stay /></div></Item>
        </Group>

        <Group title="Course page">
          <Item name="Continue card"><ContinueCard where="Chapter 1, Chapter 1 title" title="Middle slide 2" href="#1-5" segs={[{ value: 1 }, { value: 0.5 }, { value: 0 }]} /></Item>
          <Item name="Continue card, first visit"><ContinueCard first title="Opening slide 1" href="#1-1" segs={[{ value: 0 }, { value: 0 }, { value: 0 }]} /></Item>
          <Item name="Practice summary"><div class="g-stack"><PracticeSummaryCard review={2} done={11} total={75} href="#practice" /><PracticeSummaryCard review={0} done={0} total={75} href="#practice" /></div></Item>
          <Item name="Chapter card" wide><div class="g-stack"><ChapterCard chapter={ch} done={5} total={9} current review={2} /><ChapterCard chapter={stub.course.chapters[1]} done={0} total={9} /></div></Item>
        </Group>

        <Group title="Slide parts">
          <Item name="Title area" wide><TitleArea label="Second section" title="Sample slide title" /></Item>
          {stub.sampleSlide.blocks.map((b, i) => <Item key={i} name={b.type} wide={['prose', 'check', 'steps', 'figure'].includes(b.type)}><Block block={b} /></Item>)}
        </Group>

        <Group title="Practice">
          <Item name="Chapter picker" wide><ChapterPicker chapters={stub.course.chapters} value="all" onChange={() => {}} /></Item>
          <Item name="Continue card"><PracticeContinueCard title="First section" where="Chapter 1" href="#practice-1-a-7" left={6} /></Item>
          <Item name="Section cards, sized by count"><div class="sgrid">{stub.practiceSections.slice(0, 3).map((s) => <SectionCard key={s.section} s={s} />)}<ClassActivitiesCard count={4} href="#practice" /></div></Item>
          <Item name="List cards" wide><ListCards counts={stub.practiceLists} /></Item>
          <Item name="List cards, empty" wide><ListCards counts={{ review: 0, key: 0, marked: 0 }} /></Item>
          <Item name="Chapter group (folds)" wide><ChapterGroup chapter={ch} sections={stub.practiceSections.filter((s) => s.chapter === '1')} /></Item>
          <Item name="Number strip (2 or more only)" wide><NumberStrip n={8} at={4} state={{ 1: 'right', 2: 'wrong', 3: 'right' }} hrefFor={() => '#gallery'} /></Item>
        </Group>

        <Group title="Notebook">
          <Item name="Note cards"><div class="g-stack">{stub.notes.map((n) => <NoteCard key={n.id} note={n} />)}</div></Item>
          <Item name="Composer"><Composer where="Chapter 1, slide 5" /></Item>
          <Item name="Test me"><div class="g-stack"><TestMeCard count={3} href="#notebook" /><TestMeCard count={0} href="#notebook" /></div></Item>
        </Group>
      </main>
    </div>
  );
}
