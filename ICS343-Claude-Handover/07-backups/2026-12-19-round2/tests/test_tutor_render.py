"""Tutor reply renderer and message sorting, on the built course (python -P tools/build.py ics343 first). Prints ERRORS [].
usage: python -P tests/test_tutor_render.py [path to built index.html]
  - a multiple-choice question the model writes as text, all options on one line (even run together, "...connectionB. ...",
    the reply Asim got on Ch3 slide 7), renders one option per line as separate buttons, at 1180 and 390 px
  - options one per line, "- **A.** x" bullets, "(A) x" and a ">> stem A. x B. y C. z" lead are split the same way;
    ordinary sentences with "A" and "B." in them are left alone
  - ```quiz blocks: letters inside opts are stripped, key aliases (question/options/answer), the answer given as option
    text, opts as one string, and plain text inside the fence all render as separate options; no answer key gives
    tap-to-answer options instead of nothing
  - tapping a text option sends it to the tutor as the student's message
  - small talk and a bare "?" are recognised (English and Arabic); questions, "ok" and "sure" are not
"""
import os, re, sys, json
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PATH = sys.argv[1] if len(sys.argv) > 1 else os.path.join(R, '_build', 'ics343', 'index.html')
URL = 'file:///' + os.path.abspath(PATH).replace('\\', '/')
errs = []
def bad(*a): errs.append(a)

ASIM = ('>> On a shared link, the stations have to take turns.\n'
        'Which kind of link do five laptops on one Wi-Fi network share? '
        'A. Point-to-point, because each laptop has its own connectionB. Broadcast, because they all share the airC. Neither, Wi-Fi is not a linkD. Both at once\n'
        '!! Point-to-point: two devices, whole capacity. Broadcast: shared.')
MOCK = """window.__calls=[];window.__reply='>> ok';window.claude={use:function(n){var s=function(turns,opts){window.__calls.push(turns[turns.length-1].content);return Promise.resolve({text:window.__reply})};
 s.limits=function(){return Promise.resolve({tools:{maxCount:4}})};return Promise.resolve(s)}};"""

SPLIT = {   # text -> expected options (None: must stay a sentence)
    'A. one\nB. two\nC. three': ['one', 'two', 'three'],
    '- **A.** one\n- **B.** two': ['one', 'two'],
    '(A) hub (B) switch (C) router (D) bridge': ['hub', 'switch', 'router', 'bridge'],
    'Which? A) x B) y C) z': ['x', 'y', 'z'],
    '>> Which device floods? A. hub B. switch C. router': ['hub', 'switch', 'router'],
    'Plan A. then B. done': None,
    'I think A sends to B. Then C replies.': None,
    'The answer is B. Flooding.': None,
    'Use 10Base-T. B. no': None,
}
QUIZ = {    # ```quiz body -> (options, answer index or None for tap-to-answer)
    '{"q":"Q?","opts":["A. x","B. y","C. z"],"ans":"B","why":"w"}': (['x', 'y', 'z'], 1),
    '{"question":"Q?","options":["x","y"],"answer":"y","explanation":"w"}': (['x', 'y'], 1),
    '{"q":"Q?","opts":"A. x B. y C. z","ans":"C"}': (['x', 'y', 'z'], 2),
    '{"q":"Q?","opts":["x","y","z"],"ans":"B. y"}': (['x', 'y', 'z'], 1),
    '{"q":"Q? A. x B. y C. z"}': (['x', 'y', 'z'], None),
    'Q? A. x\nB. y\nC. z': (['x', 'y', 'z'], None),
}
SMALL = ['Hi', 'hi!', 'Hello there', 'hey tutor', 'thanks', 'Thank you so much!', 'got it, thanks', 'Hi 👋', 'good morning',
         'مرحبا', 'السلام عليكم', 'شكرا', 'jazakallah khair', 'bye']
NOT_SMALL = ['ok', 'sure', 'yes', 'hi, what is a broadcast link?', 'thanks, but why is MAC optional?', 'what is MAC?', 'quiz me',
             'ما الفرق بين DLC و MAC؟', 'explain']

with sync_playwright() as p:
    b = p.chromium.launch()
    for W in (1180, 390):
        pg = b.new_page(viewport={'width': W, 'height': 844}, has_touch=W < 900)
        pg.route(re.compile(r'^https?://'), lambda r: r.abort()); pg.add_init_script(MOCK)
        pg.on('pageerror', lambda e, W=W: bad('pageerror', W, str(e)[:200]))
        pg.goto(URL); pg.evaluate('localStorage.clear()'); pg.reload(); pg.wait_for_timeout(500)
        if not pg.evaluate('!!window.__tutorT'): bad('no window.__tutorT test hook'); break
        # the reply Asim saw, through the real thread: Ch3 slide 7, typed "Hi"
        pg.evaluate("(r)=>{window.__reply=r;var u=window.__u1;u.go(u.CH[0].first+6)}", ASIM); pg.wait_for_timeout(150)
        pg.click('#tutorBtn'); pg.wait_for_timeout(200); pg.fill('#tAsk', 'Hi'); pg.click('#tSend'); pg.wait_for_timeout(400)
        m = pg.locator('#tThread .msg.ai').last
        boxes = m.locator('.t-mcq .choice button').evaluate_all('(bs)=>bs.map(function(b){var r=b.getBoundingClientRect();return [b.textContent,Math.round(r.top),Math.round(r.bottom),Math.round(r.width)]})')
        if len(boxes) != 4: bad(W, 'one-line MCQ: expected 4 option buttons', boxes)
        else:
            if any(boxes[j + 1][1] < boxes[j][2] for j in range(3)): bad(W, 'one-line MCQ options are not on separate lines', boxes)
            if not boxes[0][0].startswith('A. Point-to-point') or not boxes[0][0].endswith('own connection') or not boxes[1][0].startswith('B. Broadcast'): bad(W, 'one-line MCQ option text', [x[0] for x in boxes])
        stem = m.locator('.t-mcq .t-qq').all_text_contents()
        if stem != ['Which kind of link do five laptops on one Wi-Fi network share?']: bad(W, 'MCQ stem', stem)
        if re.search(r'connectionB\.', m.inner_text()): bad(W, 'options still run together in the reply text')
        # tapping an option sends it as the student's answer
        n0 = pg.evaluate('window.__calls.length'); m.locator('.t-mcq [data-pick="1"]').click(); pg.wait_for_timeout(400)
        last = pg.evaluate('window.__calls[window.__calls.length-1]')
        if pg.evaluate('window.__calls.length') != n0 + 1 or 'STUDENT MESSAGE' not in last or 'B. Broadcast' not in last: bad(W, 'tapping an option did not send it', last[-200:])
        if W == 1180: pg.locator('#tutor').screenshot(path=os.path.join(R, '_build', 'shots', 'tutor-mcq-oneline.png')) if os.path.isdir(os.path.join(R, '_build', 'shots')) else None
        if W != 1180: pg.close(); continue
        # the parser on its own
        for txt, want in SPLIT.items():
            h = pg.evaluate('(x)=>window.__tutorT.rich(x).html', txt)
            got = re.findall(r'data-pick="\d+">[A-H]\. (.*?)</button>', h)
            if want is None and got: bad('sentence split as options', txt, got)
            if want is not None and got != want: bad('options not split', txt, got, h[:200])
        for src, (opts, a) in QUIZ.items():
            h = pg.evaluate('(x)=>window.__tutorT.quiz(x)', src)
            got = re.findall(r'data-(?:j|pick)="\d+">[A-H]\. (.*?)</button>', h)
            ans = re.search(r'data-a="(\d+)"', h)
            if got != opts or (a is None) != (ans is None) or (ans and int(ans.group(1)) != a): bad('quiz block', src, got, ans and ans.group(1), h[:200])
        if 'malformed' not in pg.evaluate('(x)=>window.__tutorT.quiz(x)', '{"q": broken'): bad('broken quiz JSON without options is not reported')
        for t in SMALL:
            if pg.evaluate('(x)=>window.__tutorT.intent(x).kind', t) != 'small': bad('small talk not recognised', t)
        for t in NOT_SMALL:
            if pg.evaluate('(x)=>window.__tutorT.intent(x).kind', t): bad('sorted as small talk', t)
        for t in ['?', '??', '؟']:
            if pg.evaluate('(x)=>window.__tutorT.intent(x).kind', t) != 'blank': bad('bare ? not recognised', t)
        pg.close()
    b.close()
print('ERRORS', errs)
sys.exit(1 if errs else 0)
