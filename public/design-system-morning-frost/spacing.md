# TagAlong — iOS spacing

Use the same spacing choices across screens. Values below are **TagAlong defaults in logical iOS points**, not Apple-mandated distances. Web samples use CSS pixels as a layout approximation; actual device scale and browser zoom vary.

## Scale

| Token | pt | Purpose |
|---|---:|---|
| space-4 | 4 | Title to subtitle or metadata |
| space-8 | 8 | Icon to label; label to field; field to helper |
| space-12 | 12 | Buttons, chips, cards in a list, action-tray padding |
| space-16 | 16 | Compact card padding; section title to content |
| space-20 | 20 | Screen side margins; roomy card padding |
| space-24 | 24 | Field groups; content to action row |
| space-32 | 32 | Separate sections within an app screen |
| space-48 | 48 | Onboarding illustration / large visual breaks |

## Layout recipes

**Screen:** system safe area → 20 pt leading/trailing inset → aligned content. Use 32 pt between sections, 16 pt from section title to content, and 4 pt between a title and its subtitle. Use leading/trailing rather than hard-coded left/right.

**Card:** 16 pt internal padding for compact content, 20 pt for roomy content. Use 12 pt between separate cards and 8 pt between related internal elements. Align card edges to the screen content edge; inner text follows the card inset. Shadows and sticker transparency are not spacing boundaries.

**Form:** label → 8 pt → input → 8 pt → helper/error slot → 24 pt → next field label. Reserve 36 pt for two lines of 13/18 pt supporting text at default size. Grow the slot for larger type or longer errors. A reserved default size is not permission to crop text.

**Button group:** 12 pt between equal-sized targets, 8 pt between icon and label. Stack pairs vertically at accessibility text sizes or whenever labels cannot fit; retain 12 pt between rows. Maintain at least a 44 × 44 pt hit target with no overlapping hit regions.

**Swipe:** 24 pt between the stable card-deck layout bounds and the voting row. All three vote targets are 64 × 64 pt with 52 pt art and a minimum 12 pt gap; labels sit 8 pt below artwork controls. Decorative card tilt/shadow may cross this space during motion, but controls remain tappable and stable.

**Bottom action tray:** 20 pt side inset, 12 pt internal top and bottom inset, 12 pt between paired actions. Use the system safe area. Never hard-code a home-indicator inset, count it twice, or let the keyboard cover an action. In SwiftUI a `safeAreaInset(edge: .bottom)` container can reserve the tray space for scroll content.

## Button sizing exceptions

The 4 pt scale governs layout relationships, not every optical adjustment. Preserve the approved button sizes:

- Compact: 20 pt label line + 12 pt top/bottom = 44 pt.
- Standard: 22 pt label line + 13 pt top/bottom = 48 pt.
- Large: 22 pt label line + 15 pt top/bottom = 52 pt.
- Large with a 24 pt icon: use 14 pt top/bottom to retain 52 pt default height.
- Swipe sticker: 52 pt artwork + 6 pt all around = 64 pt.

These are minimum sizes at default text settings. Native font metrics and Dynamic Type can require larger heights.

## Responsive behavior

- Keep the spacing scale stable while text, controls and containers grow.
- Reflow button rows and multi-column content instead of reducing type or tap targets.
- Use size class / available width to adapt iPad layouts, with 24–32 pt outer margins and readable content widths. Do not simply stretch iPhone controls edge-to-edge across iPad.
- Keep decorative clouds behind system UI, while meaningful content respects safe areas.
- Check small phones, landscape, long localized labels, right-to-left layout, keyboard visibility, and largest accessibility text.
- Measurements apply between layout bounds. Visual alignment may need small optical adjustments for asymmetrical icons.

## Handoff

- `spacing-tokens.css`: numeric and semantic web tokens.
- `TagAlongSpacing.swift`: native CGFloat constants in logical points.
- `button-sizing.md`: component dimensions and states.

The visual specimen's annotations can be toggled without changing layout. It illustrates custom screen content; native bars should use system-provided layouts.

## Reference

[Apple Layout](https://developer.apple.com/design/human-interface-guidelines/layout) supports alignment, grouping, adaptable layouts and safe areas. The numeric spacing scale above is TagAlong's design choice.
