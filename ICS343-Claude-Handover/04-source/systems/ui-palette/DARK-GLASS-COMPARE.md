# Dark glass vs Apple Liquid Glass in dark mode (macOS Tahoe, iOS 26)

Compared against our v3 screenshots (08-publish/design/aglass-dark-1600-*). "Fixed" marks the gaps addressed in v4.

| Element | Apple, dark mode | Ours (v3) | Gap |
|---|---|---|---|
| Toolbar | No bar background; controls float as glass capsules over a scroll edge effect that blurs and fades content [1][2] | Full-width tinted slab with a hairline | Big. Fixed: scroll-edge fade, floating controls |
| Toolbar groups | Related icon buttons share one glass capsule; text-labelled items kept separate [2] | Every button its own capsule | Medium. Fixed: theme and tutor share a capsule |
| Sidebar | Floats in the glass layer above content, inset with rounded corners, content extends beneath; refracts what is behind it [3][4] | Edge-to-edge panel with a hard divider | Big. Fixed: inset floating panel, 24 px corners |
| Sidebar selection | Neutral rounded fill, accent on the icon, not a blue label | Blue tint plus blue text | Medium. Fixed: neutral fill, white label |
| Segmented control | Recessed track, lighter glass thumb, monochrome label (toolbars stay monochromatic) [2][5] | Thumb right, label blue | Small. Fixed: white label |
| Primary button | Tinted glass: system blue (#0A84FF dark) at moderate opacity over the blur, light rim, soft highlight, white label [2][5] | Opaque deep-blue gradient read as violet on the bar | Big. Fixed: #0A84FF at 64% over blur |
| Secondary button | Clear glass, barely tinted, faint rim, label in primary text colour [2] | Dark pill with a strong white ring (Back) | Medium. Fixed: clear glass, thin rim |
| Bottom bar | iOS 26 tab bar and toolbars float above content; no slab [1] | Full-width bar | Medium. Fixed: fade, floating Back and Next |
| Cards / content | Content layer is not glass; dark grouped backgrounds are near-opaque greys [6] | Translucent blurred cards (60%) | Medium. Fixed: 84% opaque content surfaces |
| Popovers, sheets | Regular glass, more opaque for text, large concentric radius [6] | Thick glass, 22 px | Small |
| Backdrop | Dark mode reads as near-black ("a moonless night") with wallpaper colour coming through [7] | Near-black with dim blue light | None |

Sources:
1. Adopting Liquid Glass: https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass
2. HIG Toolbars: https://developer.apple.com/design/human-interface-guidelines/toolbars
3. HIG Sidebars: https://developer.apple.com/design/human-interface-guidelines/sidebars
4. Apple Newsroom, macOS Tahoe 26: https://www.apple.com/newsroom/2025/06/macos-tahoe-26-makes-the-mac-more-capable-productive-and-intelligent-than-ever/
5. HIG Color, Liquid Glass color: https://developer.apple.com/design/human-interface-guidelines/color
6. HIG Materials: https://developer.apple.com/design/human-interface-guidelines/materials
7. Eclectic Light, Tahoe review: https://eclecticlight.co/2025/12/28/last-year-on-my-mac-look-back-in-disbelief/
Also read: Six Colors Tahoe review (https://sixcolors.com/post/2025/09/macos-26-tahoe-review-power-under-glass/), MacRumors Tahoe review (https://www.macrumors.com/2025/08/01/macos-tahoe-review).
