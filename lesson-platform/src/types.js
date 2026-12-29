// Data shapes the UI expects. Real course data (per-slide Markdown/JSON) will be loaded into these later.
/**
 * @typedef {{id:string, title:string}} SlideRef
 * @typedef {{id:string, title:string, slides:SlideRef[]}} Section
 * @typedef {{id:string, num:number, title:string, sections:Section[]}} Chapter
 * @typedef {{id:string, title:string, short:string, chapters:Chapter[]}} Course
 * @typedef {{type:'heading'|'prose'|'example'|'why'|'note'|'activity'|'remember'|'formula'|'check'|'steps'|'figure', [k:string]:any}} Block
 * @typedef {{id:string, label:string, title:string, blocks:Block[]}} Slide
 * @typedef {{letter:string, text:string, correct?:boolean, why?:string}} Option
 * @typedef {{id:string, prompt:string, options:Option[], hint?:string, source?:string}} Question
 * @typedef {{chapter:string, section:string, title:string, count:number, done:number, review:number}} PracticeSection
 * @typedef {{id:string, kind:'idea'|'formula'|'mistake', text:string, where:string, date:string}} Note
 * @typedef {{done:Set<string>}} Progress
 */
export {};
