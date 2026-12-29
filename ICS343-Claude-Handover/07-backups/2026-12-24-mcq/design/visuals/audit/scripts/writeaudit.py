import json,re
A=json.load(open('audit2.json',encoding='utf8'))
OUT='C:/Users/Asems/OneDrive/Desktop/University/ICS343-Claude-Handover/ICS343-Claude-Handover/04-source/design/visuals/AUDIT.md'
clean=lambda s:re.sub(r'\s+',' ',str(s).replace(' \u2014 ',': ').replace('\u2014',', ').replace('\u2013','-').replace('|','/')).strip()
pdfname=lambda x:clean(x['pdfshort'].replace('Ch3 Module1_Datalink_Basics_Framing','Ch3 M1').replace('Ch3 Module2_Error_Detection_Correction','Ch3 M2').replace('Ch3 Module3_HDLC_PPP','Ch3 M3').replace('Ch3 Module4_Random_access','Ch3 M4').replace('Ch3 Module5_Controlled_access_Channelization','Ch3 M5').replace('Ch6 Devices/VLANs','Ch6'))
top=[(175,"Who hears the collision?","17 controls in 6 rows, 966 px, and six yes/no answer buttons plus Reveal: a question on a teaching slide. The one idea (A stops before the news returns) is buried under presets."),
(211,"Data as numbers, and Walsh tables","23 tap targets plus a 4-step player plus a table switcher for one rule (rows are orthogonal, the table doubles)."),
(274,"Can A hear the collision? (Ch4)","10 controls in 5 rows, 933 px. Same idea as the Ch3 lab, built a second time with different controls."),
(195,"Counting the cost of polling","18 buttons in 4 rows: a schedule builder. It is a practice exercise sitting on a teaching slide."),
(248,"Flip a bit, watch the wire","17 controls and two tables to show one rule: bytes keep their order, bits inside each byte reverse. Nothing about the rule needs input."),
(52,"What 2D parity catches and what it misses","45 tappable cells plus 4 presets. The slide's four fixed cases say it faster as small multiples."),
(21,"The framing machine","13 controls in 4 rows (mode, stuffing, input, 5 presets, step, run, reset). Most of it repeats the two slides before it."),
(166,"Which method when","1,006 px: a table, then two charts, then station and p controls, for what the professor's comparison table already says."),
(280,"A bridge splits the collisions (+ 'Who gets how much bandwidth')","16 buttons (4 layouts, 12 station toggles), then 5 more on the next slide, for one idea: the bridge cuts the domain in two."),
(303,"Watch the table fill (+ 'How a switch teaches itself')","14 buttons in 4 rows after a 4-step player. The professor's slide 16 already shows the four finished states side by side."),
]
L=[]
w=L.append
w('# Audit of teaching-slide figures, ICS 343 Chapters 3, 4 and 6')
w('')
w('Built 2026-12-13 from the live build `04-source/_build/ics343/index.html` (344 slides). Every slide that is not a quick check and not a `Practice ·` slide, and that has an `after` hook, a `steps` player or an SVG in `b`, is listed: **161 figures** (Ch3 123, Ch4 20, Ch6 18).')
w('')
w('## How the numbers were taken')
w('')
w('- **Controls**: visible `button`, `input`, range and `select` elements inside the figure area, counted in Chromium at 1180 px (`b` buttons, `i` inputs, `r` ranges, `s` selects). Tappable bits and cells count as buttons. **Rows** = rows of `.ctl` control bars. **Steps** = step-player steps.')
w('- **Height** = pixels from the top of the figure area to its bottom at 1180 px (a phone screen shows about 700 px).')
w('- **Est. s** = estimated seconds before the single idea is on screen and understood. It is a model, not a stopwatch: 6 s base + 1.6 s per control (max 25) + 3 s per control row + 0.18 s per word of instructions and readout + 2.5 s per step + 8 s if taller than 800 px. Static figures: 4 s + 0.15 s per label. Rounded to 5. Use it to rank, not as a fact; PROPOSAL.md suggests a real timed test.')
w('- **UI chrome**: `yes` when the figure is driven by the app\'s button rows (pills, segmented buttons, chips), `partly` when it is static but drawn with the same rounded boxes as the UI.')
w('- **Professor figure**: the slide page in `01-course-files/chapter-slides/` matched by text similarity and then checked by hand. M1 to M5 are the Ch3 module PDFs; Ch4 = `261-Ch04-LANs.pdf`; Ch6 = `Chapter6_Devices_VLANs.pdf`. "p." is the PDF page.')
w('- **Verdicts**: `keep` (restyle only), `keep, complete first` (it works; only show the finished figure at once and make stepping optional, the rule from Asim\'s Stop-and-Wait comment), `simplify` (one or two controls, on the figure), `static` (replace with an annotated static figure), `animation` (short animation, figure complete first, "Play it" optional), `replace` (prototyped), `cut` (move to Practice or merge).')
w('')
from collections import Counter
c=Counter(x['verdict'] for x in A)
w('**Totals.** '+', '.join(f'{k}: {v}' for k,v in sorted(c.items(),key=lambda t:-t[1]))+'. '+f"{sum(1 for x in A if x['chrome']=='yes')} of 161 are driven by app buttons. Median controls per figure: {sorted(x['ctl'] for x in A)[80]}. {sum(1 for x in A if x['ctl']>=8)} figures have 8 or more controls; {sum(1 for x in A if x['box'] and x['box']['h']>700)} are taller than 700 px.")
w('')
w('## Top 10 worst offenders')
w('')
w('Ranked by estimated time to the idea and by how far the controls exceed what the idea needs. Screenshots (1180 px; some also 390 px) are in `audit/`.')
w('')
w('| Rank | Ch | Slide | Why it hurts | Verdict | Screenshot |')
w('|---|---|---|---|---|---|')
AK={x['k']:x for x in A}
for i,(k,t,why) in enumerate(top,1):
    x=AK[k];shot=f"audit/{x['ch']}-{k:03d}-{x['after'][4:] or 'static'}-1180.png"
    import os
    exists=os.path.exists('C:/Users/Asems/OneDrive/Desktop/University/ICS343-Claude-Handover/ICS343-Claude-Handover/04-source/design/visuals/'+shot)
    w(f"| {i} | {x['ch'][2:]} | {clean(t)} | {clean(why)} | {clean(x['verdict'])}: {clean(x['plan'])} | {('`'+shot+'`') if exists else 'see contact sheet'} |")
w('')
w('Runners-up: Ch4 "All three tables in one place" (10 controls, 946 px, a lookup filter), Ch3 "One bit, or a burst" (34 bit buttons), "Same channel, two versions" (1,093 px), "Who wins as the load grows" (12 controls, 899 px), "The CDMA mixer" (11 controls, 948 px), and "Sending the password, or proving you know it", which shows nothing until a button is pressed.')
w('')
w('**What is already good** (keep, restyle only): the direct-manipulation figures where you drag or tap the drawing itself, such as Ch3 "Send whenever you have a frame" and "Only start at the beginning of a slot" (drag frames on their rows), Ch6 "Move the root, cut a cable" and "Break the tree" (tap the switch or cable), and the plain static figures (seven fields, persistence diagrams). Asim named the Ch3 Stop-and-Wait step diagram as good; it is the reference for "keep, complete first".')
w('')
w('## Patterns seen across all 161')
w('')
w('1. **The figure is wrapped in app UI.** A row of pill buttons above, a status paragraph below, a grey `.panel` card around it. 144 of 161 are driven by app buttons. Stations, ports and bytes are drawn as the same rounded boxes as the buttons, so the eye cannot tell what is a thing in the network and what is a control.')
w('2. **Instructions before meaning.** Most models open with a sentence like "Tap a bit... then follow its line... Tap another byte to open it." The student reads how to operate the figure before it says anything about networks.')
w('3. **The idea is hidden behind a state.** Step players open on step 1 of N, labs open on a default that does not show the point, and a few show nothing until pressed. The finished picture, which is what the professor\'s slide shows, is the last thing you see.')
w('4. **Sandboxes on teaching slides.** Presets, random buttons, "your own" inputs and builders turn a figure into a tool. These are practice, and several are exercises (A2, A3, C1, C2, E2, take-home) that the professor gave as activities.')
w('5. **Same idea built twice.** Ch3 Module 4 and Ch4 both have a space-time collision lab; Ch3 Module 1 and Ch4 both have the hop-by-hop frame story; Ch4 "dom" and "bw" are one idea on two slides.')
w('6. **Tall.** '+str(sum(1 for x in A if x['box'] and x['box']['h']>700))+' figures are taller than 700 px, so on a phone the readout scrolls away from the drawing it describes (Mayer\'s spatial contiguity).')
w('7. **Little real world.** Analogies live in the prose (receptionist, post office, hotel, phone call, assembly) but almost never in the drawing. Devices are labelled boxes, not a switch with ports or a computer on a cable.')
w('')
w('## Full table')
w('')
w('`k` is the slide index in the combined build (open it with `#<chapter>-<slide id>` or the outline).')
w('')
w('| k | Ch | Slide | Hook | Single idea | Controls (b/i/r/s) | Rows | Steps | Height | Est. s | UI chrome | Professor figure | Verdict | Plan |')
w('|---|---|---|---|---|---|---|---|---|---|---|---|---|---|')
for x in A:
    w(f"| {x['k']} | {x['ch'][2:]} | {clean(x['hh'])} | {x['after'][4:] or 'static SVG'} | {clean(x['idea'])} | {x['ctl']} ({x['buttons']}/{x['inputs']}/{x['ranges']}/{x['selects']}) | {x['ctlRows']} | {x['nsteps'] or ''} | {int(x['box']['h']) if x['box'] else ''} | {x['secs']} | {x['chrome']} | {pdfname(x)} p.{x['page']}: {clean(x['pagetitle'])[:44]} | {clean(x['verdict'])} | {clean(x['plan'])} |")
w('')
w('## Files')
w('')
w('- `audit/*.png`: clean screenshots of the top offenders and a few good ones (sticky bars hidden), 1180 px and 390 px.')
w('- The crawler, the metrics and the page matching were run from a scratch copy of the build with two globals exposed; nothing in `04-source` outside `design/visuals/` was changed.')
s='\n'.join(L)+'\n'
assert '\u2014' not in s
open(OUT,'w',encoding='utf8').write(s);print(len(s))
