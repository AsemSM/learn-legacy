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
