/* ch12 twins (trace-kit specs) for the programs the system has no twin for. Node: require('./twins.js')(trace).
   The same run functions are copied into the slides (widgets.js, p816) and into the problem-set steps' values. */
module.exports = function (trace) {
  const T = {};
  /* Book 8.1.6: p = (x < y || done) && list.contains(str); not a method in the book, so a one-line twin */
  T.p816 = trace.define({ name: 'p816', title: '(x < y || done) && list.contains(str)', numbered: false,
    src: ['if ((x < y || done) && list.contains (str))'],
    inputs: [{ name: 'x', type: 'int' }, { name: 'y', type: 'int' }, { name: 'done', type: 'boolean' }, { name: 'list', type: 'string' }, { name: 'str', type: 'string' }],
    defaults: { x: 3, y: 5, done: true, list: 'Rat Cat Dog', str: 'Cat' },
    clauses: { a: 'x < y', b: 'done', c: 'list.contains(str)' }, preds: { '1': '(a || b) && c' },
    run(inp, T) { T.at(1); const a = T.clause('a', inp.x < inp.y, true), b = T.clause('b', inp.done, !a);
      const c = T.clause('c', String(inp.list).split(/[\s,]+/).filter(Boolean).indexOf(inp.str) >= 0, a || b); T.pred('1', (a || b) && c); } });

  /* Figure 7.25 patternIndex, numbered here from the method header */
  T.patternIndex = trace.define({ name: 'patternIndex', title: 'patternIndex(subject, pattern)', numbered: false,
    src: ['public static int patternIndex (String subject, String pattern)'],
    inputs: [{ name: 'subject', type: 'string' }, { name: 'pattern', type: 'string' }], defaults: { subject: 'brown owl', pattern: 'wl' },
    clauses: { a: 'isPat == false', b: 'iSub + patternLen - 1 < subjectLen', c: 'subject.charAt (iSub) == pattern.charAt (0)', d: 'iPat < patternLen', e: 'subject.charAt (iSub + iPat) != pattern.charAt (iPat)' },
    preds: { '9': 'a && b', '11': 'c', '15': 'd', '17': 'e' },
    run(inp, T) { const s = inp.subject, p = inp.pattern; let iSub = 0, rtn = -1, isPat = false; const sl = s.length, pl = p.length; const rows = [];
      for (;;) { T.at(9); const a = T.clause('a', isPat === false, true), b = T.clause('b', iSub + pl - 1 < sl, a); rows.push(['9', a, b]);
        if (!T.pred('9', a && b)) break;
        T.at(11); if (pl === 0) throw new Error('StringIndexOutOfBoundsException: pattern.charAt(0) on an empty pattern');
        const c = T.clause('c', s.charAt(iSub) === p.charAt(0), true); rows.push(['11', c]);
        if (T.pred('11', c)) { rtn = iSub; isPat = true; T.at(14, { rtnIndex: rtn, isPat });
          for (let iPat = 1; ; iPat++) { T.at(15); const d = T.clause('d', iPat < pl, true); rows.push(['15', d]); if (!T.pred('15', d)) break;
            T.at(17); const e = T.clause('e', s.charAt(iSub + iPat) !== p.charAt(iPat), true); rows.push(['17', e]);
            if (T.pred('17', e)) { rtn = -1; isPat = false; T.at(20, { rtnIndex: rtn, isPat }); break; } } }
        iSub++; T.at(25, { iSub }); }
      T.at(27); T.set({ rows: JSON.stringify(rows) }); return T.ret(rtn); } });

  /* Figure 7.32 Quadratic (the book's line numbers); argv as a space-separated string */
  T.quadratic = trace.define({ name: 'quadratic', title: 'Quadratic main(argv)', first: 1,
    src: ['// Program to compute the quadratic root for two numbers'],
    inputs: [{ name: 'argv', type: 'string' }], defaults: { argv: '' },
    clauses: { a: 'argv.length == 3', b: 'ok', c: 'D < 0.0' }, preds: { '12': 'argv.length == 3', '35': 'ok', '48': 'D < 0.0' },
    run(inp, T) { const argv = String(inp.argv).trim() ? String(inp.argv).trim().split(/\s+/) : []; let X, Y, Z;
      T.at(12); if (T.pred('12', T.clause('a', argv.length === 3, true))) { const ok3 = argv.every(v => /^[-+]?\d+$/.test(v));
        if (ok3) { X = +argv[0]; Y = +argv[1]; Z = +argv[2]; T.at(18, { X, Y, Z }); } else { T.at(22); T.out('Inputs not integers, using 8, 10, -33.'); X = 8; Y = 10; Z = -33; T.at(25, { X, Y, Z }); } }
      else { X = 8; Y = 10; Z = -33; T.at(32, { X, Y, Z }); }
      T.at(34); const A = X, B = Y, C = Z; const D = (B * B) - (4.0 * A * C); T.at(47, { D }); let Result, R1, R2;
      T.at(48); if (T.pred('48', T.clause('c', D < 0.0, true))) { Result = false; T.at(50, { Result }); }
      else { R1 = (-B + Math.sqrt(D)) / (2.0 * A); R2 = (-B - Math.sqrt(D)) / (2.0 * A); Result = true; T.at(55, { Root1: R1, Root2: R2, Result }); }
      const ok = Result; T.at(35); const jd = v => (Number.isInteger(v) ? v.toFixed(1) : String(v));
      if (T.pred('35', T.clause('b', ok, true))) T.out('Quadratic: Root 1 = ' + jd(R1) + ', Root 2 = ' + jd(R2)); else T.out('No solution.'); } });

  /* TriTyp triang(), written out here (the book links it), numbered from the method header */
  T.triang = trace.define({ name: 'triang', title: 'triang(Side1, Side2, Side3)', first: 1, src: ['public static int triang (int Side1, int Side2, int Side3)', '{', '   int triOut;', '', '   if (Side1 <= 0 || Side2 <= 0 || Side3 <= 0)', '   {', '      triOut = 4;', '      return (triOut);', '   }', '', '   triOut = 0;', '   if (Side1 == Side2)', '      triOut = triOut + 1;', '   if (Side1 == Side3)', '      triOut = triOut + 2;', '   if (Side2 == Side3)', '      triOut = triOut + 3;', '   if (triOut == 0)', '   {', '      if (Side1+Side2 <= Side3 || Side2+Side3 <= Side1 ||', '          Side1+Side3 <= Side2)', '         triOut = 4;', '      else', '         triOut = 1;', '      return (triOut);', '   }', '', '   if (triOut > 3)', '      triOut = 3;', '   else if (triOut == 1 && Side1+Side2 > Side3)', '      triOut = 2;', '   else if (triOut == 2 && Side1+Side3 > Side2)', '      triOut = 2;', '   else if (triOut == 3 && Side2+Side3 > Side1)', '      triOut = 2;', '   else', '      triOut = 4;', '   return (triOut);', '}'],
    inputs: ['S1', 'S2', 'S3'], defaults: { S1: 3, S2: 4, S3: 5 },
    preds: { '5': 'S1 <= 0 || S2 <= 0 || S3 <= 0', '12': 'S1 == S2', '14': 'S1 == S3', '16': 'S2 == S3', '18': 'triOut == 0', '20': 'S1+S2 <= S3 || S2+S3 <= S1 || S1+S3 <= S2', '28': 'triOut > 3', '30': 'triOut == 1 && S1+S2 > S3', '32': 'triOut == 2 && S1+S3 > S2', '34': 'triOut == 3 && S2+S3 > S1' },
    run(inp, T) { const a = inp.S1, b = inp.S2, c = inp.S3; const R = {}; const P = (id, v, cl) => { R[id] = cl; return T.pred(id, v); };
      T.at(5); if (P('5', a <= 0 || b <= 0 || c <= 0, [a <= 0, b <= 0, c <= 0])) { T.at(7, { triOut: 4 }); T.set({ rows: JSON.stringify(R) }); return T.ret(4); }
      let t = 0; T.at(11, { triOut: 0 });
      T.at(12); if (P('12', a === b, [a === b])) { t += 1; T.at(13, { triOut: t }); }
      T.at(14); if (P('14', a === c, [a === c])) { t += 2; T.at(15, { triOut: t }); }
      T.at(16); if (P('16', b === c, [b === c])) { t += 3; T.at(17, { triOut: t }); }
      T.at(18); if (P('18', t === 0, [t === 0])) { T.at(20); if (P('20', a + b <= c || b + c <= a || a + c <= b, [a + b <= c, b + c <= a, a + c <= b])) { t = 4; T.at(22, { triOut: t }); } else { t = 1; T.at(24, { triOut: t }); } T.set({ rows: JSON.stringify(R) }); return T.ret(t); }
      T.at(28); if (P('28', t > 3, [t > 3])) { t = 3; T.at(29, { triOut: t }); }
      else { T.at(30); if (P('30', t === 1 && a + b > c, [t === 1, a + b > c])) { t = 2; T.at(31, { triOut: t }); }
        else { T.at(32); if (P('32', t === 2 && a + c > b, [t === 2, a + c > b])) { t = 2; T.at(33, { triOut: t }); }
          else { T.at(34); if (P('34', t === 3 && b + c > a, [t === 3, b + c > a])) { t = 2; T.at(35, { triOut: t }); } else { t = 4; T.at(37, { triOut: t }); } } } }
      T.at(38); T.set({ rows: JSON.stringify(R) }); return T.ret(t); } });

  /* GoodFastCheap: the original predicate and the refactored method (exercise 8.3 Q12 (b)) */
  T.gfc = trace.define({ name: 'gfc', title: 'isSatisfactory() refactored', numbered: false, src: ['public boolean isSatisfactory()'],
    inputs: [{ name: 'good', type: 'boolean' }, { name: 'fast', type: 'boolean' }, { name: 'cheap', type: 'boolean' }], defaults: { good: true, fast: true, cheap: true },
    preds: { '3': 'good && fast', '4': 'good && cheap', '5': 'fast && cheap' },
    run(inp, T) { const g = inp.good, f = inp.fast, c = inp.cheap; T.at(3); if (T.pred('3', g && f)) return T.ret(true); T.at(4); if (T.pred('4', g && c)) return T.ret(true); T.at(5); if (T.pred('5', f && c)) return T.ret(true); T.at(6); return T.ret(false); } });
  return T;
};
