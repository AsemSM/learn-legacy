# Dark glass look: the Liquid Glass rules it follows
Sources: HIG Materials (developer.apple.com/design/human-interface-guidelines/materials), HIG Color, section "Liquid Glass color"
(developer.apple.com/design/human-interface-guidelines/color), Adopting Liquid Glass (developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass),
WWDC25 "Meet Liquid Glass" (developer.apple.com/videos/play/wwdc2025/219) and "Get to know the new design system" (wwdc2025/356).

1. Two layers. Liquid Glass is only for the control and navigation layer that floats above content: top bar, sidebar, bottom bar,
   segmented controls, buttons, tutor panel, pop-ups, toasts. "Don't use Liquid Glass in the content layer" (HIG Materials).
2. Content (cards, question card, options, live panels, tables) sits on a standard material (blur plus tint, hairline separator),
   never glass, so text and code read on a calm surface. Code wells stay solid.
3. Regular variant everywhere (blurs and adjusts luminosity for legibility); larger, text-heavy glass (sidebar, tutor) is more opaque.
   The clear variant is not used: the backdrop is not media-rich.
4. Glass has no colour of its own. Primary action = tinted glass: system blue #0A84FF (dark) / #0066DD (light) over the blur, white label;
   secondary = clear glass with a faint rim. One prominent button per view (HIG Color, Liquid Glass color).
5. Bars stay monochrome; selection is a neutral fill with a white label, floating sidebar inset with rounded corners (HIG Toolbars, Sidebars).
6. Capsule controls; corner radii concentric with their container (inner radius = outer radius minus inset).
7. Controls are a second glass layer on top of the bar or card: they lens what is under them (brighter, more saturated),
   with a bright top-left rim, a fainter bottom-right rim, inner light at the top, refracted light along the bottom edge,
   layered shadows lifting them off the surface, a highlight that follows the pointer. Deep, dark surfaces let controls carry the light.
8. Transient exception: option rows in a check are content, but take the glass edge while hovered or pressed (HIG Materials,
   sliders and toggles "take on a Liquid Glass appearance" when activated).
9. Motion: states morph with a short spring (about 250 ms); press scales to .97. Reduce Motion removes movement.
10. Scroll edge effect: content fades and blurs under the top and bottom bars instead of a hard divider.
11. Accessibility: Reduce Transparency makes every surface opaque; Increase Contrast strengthens rims and labels; AA contrast on all text.
12. Phones (600 px and below): no backdrop blur, denser fills, same cues ("Performance test your app", Adopting Liquid Glass).

## Round 3 (2026-12-17): the ghosted title bug and a closer Liquid Glass pass
Bug. A slide title that scrolled up to the top bar turned into a grey, embossed double ("The rules of JSX").
Root cause: the scroll edge (header.top::before) reached 22 px below the bar and carried a backdrop blur under a fading mask.
A masked backdrop blur cross-fades a sharp copy and a blurred copy of whatever is beneath, so text in that band showed twice,
and the .55 to .82 dark wash greyed it. It hit every heading and paragraph that passed under the bar, not only titles.
Fix: the blur layer is exactly the bar's height and never masked; the soft edge below it is a plain fade with no blur.
Both appear only once content is under the bar (class lg-scrolled), as Apple's scroll edge effect does. Phones (no blur) use an opaque edge.
Follow-up (UX batch 1): the blur layer was filled with the edge colour (2,2,3 at .86 in dark), so on desktop the scrolled bar read as a
solid black band. The bar now has its own tint, --tb-glass: a clear blue-grey at .5 in dark and white at .6 in light, under the same
24 px blur and 190% saturation, so the backdrop colour shows through and text under the bar is only a soft blur (still no mask, no
ghost). The fade below it uses the same tint. Phones and Reduce Transparency use a fully opaque tint: a 95% fill still let slide text
read through on phones.

Closer to Liquid Glass (WWDC25 "Meet Liquid Glass", HIG Materials):
- Lensing: floating controls in the top bar, the bottom bar and the slide corner (Notes, bookmark) bend what passes under their rim.
  The script builds an SVG displacement map per control size (a convex bezel band along the shape) and sets --lgr to url(#lgr-...).
  Chromium only, above 600 px, not under Reduce Transparency; elsewhere --lgr stays empty and the control keeps its plain blur.
  A lensed control blurs 5 px instead of 10 so the bend reads; the label still sits on a calm field.
- Specular rim that follows the shape: a 1 px ::after ring (conic gradient, masked to the border) brightest on the top-left curve,
  a fainter catch light bottom right, dim along the sides. Selects and answer squares keep the inset-shadow rim (no pseudo element there).
- Adaptive shadows: when content runs under a bar, the controls on it take a deeper, wider shadow (lg-scrolled, and the bottom bar
  until the page end, lg-atend). The bottom fade also disappears at the page end, since nothing is under it.
- Light response on press: glass capsules swell to 1.04 and brighten from the press point (pointerdown sets the highlight there);
  the blue primary stays deep so its white label keeps AA contrast. Rows and cards still give a little (.97 / .985).
- Restraint and speed: content cards lost their backdrop blur. What sits behind them is the fixed, smooth ambient light, so the blur
  showed nothing and cost a filter per card while scrolling. Glass stays on controls and navigation only.
- The segmented control in the top bar is its own glass, so text scrolling under it is blurred rather than read through it.
- Remember line: the round 3 blue marker band was undone at the owner's request. The messy yellow highlighter with dark ink is a deliberate signature, kept in every look, Dark glass included (it gives the notebook feel); aglass.css.js does not restyle it.
