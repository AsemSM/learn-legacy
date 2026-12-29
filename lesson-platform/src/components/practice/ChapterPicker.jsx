import { Chip } from '../shared/Chip.jsx';
/** @param {{chapters:{id:string,num:number}[], value:string, onChange:(v:string)=>void}} p */
export function ChapterPicker({ chapters, value, onChange }) {
  return (
    <div class="picker" role="group" aria-label="Chapters">
      <Chip pressed={value === 'all'} onClick={() => onChange('all')}>All chapters</Chip>
      {chapters.map((c) => <Chip key={c.id} pressed={value === c.id} onClick={() => onChange(c.id)}>Chapter {c.num}</Chip>)}
    </div>
  );
}
