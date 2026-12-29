// Placeholder data so every component renders. No course content lives here.
const slides = (p, n) => Array.from({ length: n }, (_, i) => ({ id: String(i + 1), title: `${p} slide ${i + 1}` }));

/** @type {import('./types').Course} */
export const course = {
  id: 'course', title: 'Course title', short: 'Course',
  chapters: [1, 2, 3].map((num) => ({
    id: String(num), num, title: `Chapter ${num} title`,
    sections: [
      { id: 'a', title: 'First section', slides: slides('Opening', 3) },
      { id: 'b', title: 'Second section', slides: slides('Middle', 4) },
      { id: 'c', title: 'Third section', slides: slides('Closing', 2) },
    ].map((s, si) => ({ ...s, slides: s.slides.map((x, i) => ({ ...x, id: String(si * 4 + i + 1) })) })),
  })),
};

/** Slides done, as "<ch>-<slide>" keys. */
export const progress = { done: new Set(['1-1', '1-2', '1-3', '1-5', '1-6', '2-1']) };

/** @type {import('./types').Slide} */
export const sampleSlide = {
  id: '5', label: 'Second section', title: 'Sample slide title',
  blocks: [
    { type: 'prose', md: 'Placeholder prose that explains one idea in plain words. The key phrase is ==highlighted with the marker so it stands out on every line it wraps across, even when it is long enough to run onto a second line== and the sentence continues after it.' },
    { type: 'heading', text: 'Section heading' },
    { type: 'example', title: 'Example', md: 'A worked example sits in its own card. It shows the idea with **sample values**.' },
    { type: 'why', md: 'Why this matters: one short reason that links the idea to what comes next.' },
    { type: 'formula', name: 'Sample formula', expr: 'T = L / R', purpose: 'What it gives you and when to use it.' },
    { type: 'figure', caption: 'Figure slot: the professor\'s diagram goes here.' },
    { type: 'steps', steps: ['First step of the process.', 'Second step builds on the first.', 'Third step finishes it.'] },
    { type: 'note', md: 'A side note with a small extra detail.' },
    { type: 'activity', title: 'Try it', md: 'An activity asks the learner to do something with the model above.' },
    { type: 'remember', md: 'The one line to ==remember== from this slide.' },
    { type: 'check', q: {
      id: 'q1', prompt: 'Sample quick check question?', hint: 'A hint points at the right idea without giving it away.', source: 'Source: lecture slide 5',
      options: [
        { letter: 'A', text: 'First option', why: 'Why this one is not right.' },
        { letter: 'B', text: 'Second option', correct: true, why: 'Why this one is right.' },
        { letter: 'C', text: 'Third option', why: 'Why this one is not right.' },
      ] } },
  ],
};

/** @type {import('./types').Question[]} */
export const questions = Array.from({ length: 6 }, (_, i) => ({ ...sampleSlide.blocks.at(-1).q, id: `q${i + 1}`, prompt: `Sample practice question ${i + 1}?` }));

/** @type {import('./types').PracticeSection[]} */
export const practiceSections = course.chapters.flatMap((c) => c.sections.map((s, i) => ({
  chapter: c.id, section: s.id, title: s.title, count: [12, 5, 8][i], done: c.num === 1 ? [6, 5, 0][i] : 0, review: c.num === 1 ? [2, 0, 0][i] : 0,
})));

export const practiceLists = { review: 2, key: 9, marked: 3 };

/** @type {import('./types').Note[]} */
export const notes = [
  { id: 'n1', kind: 'idea', text: 'An idea written in my own words.', where: 'Chapter 1, slide 3', date: 'Today' },
  { id: 'n2', kind: 'formula', text: 'T = L / R, gives the time to push bits out.', where: 'Chapter 1, slide 5', date: 'Yesterday' },
  { id: 'n3', kind: 'mistake', text: 'I mixed up the two delays. Check which one depends on distance.', where: 'Practice, chapter 1', date: 'Mon' },
];
