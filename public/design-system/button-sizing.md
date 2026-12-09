# TagAlong — iOS button sizing

## Units and authority
Use logical **points** in iOS, not physical pixels. A 44 pt target renders as 88 px at 2× or 132 px at 3×; do not multiply layout constraints by screen scale. Web examples use CSS px for layout and rem for type. They are not a native Dynamic Type implementation.

Apple recommends a hit region of at least **44 × 44 pt** and equal sizes for related actions. The remaining numbers here are TagAlong defaults, not mandated Apple button dimensions.

## Component tokens (default text size)

| Variant | Minimum target | Label / line height | Icon | Horizontal / vertical padding |
|---|---|---|---|---|
| Compact | 44 pt high, ≥44 pt wide | 15 / 20 pt, medium | 20 pt | 16 / 12 pt |
| Standard | 48 pt high, ≥44 pt wide | 17 / 22 pt, semibold | 20 pt | 20 / 13 pt |
| Large | 52 pt high, ≥44 pt wide | 17 / 22 pt, semibold | 20–24 pt | 24 / 15 pt |
| Icon only | 44 × 44 pt | Accessible label | 20 pt | 12 pt all sides |
| Swipe vote | 64 × 64 pt each | 13 / 18 pt below | 52 pt artwork box | 6 pt around artwork |

- 8 pt icon-to-label gap; 12 pt between controls; 20 pt page margins plus system safe areas.
- Primary, secondary, and destructive actions in a group share size. Use appearance to indicate priority.
- Capsule buttons; circular icon controls. Native navigation uses native toolbar items where possible.
- Full-width actions fill the safe content width. Other actions use intrinsic label width plus padding, never less than 44 pt.
- Stickers should have optically consistent visible size: transparent asset margins do not count toward the visible glyph.

## Type and accessibility
Keep Manrope for headings and Poppins for button labels. Native implementations must use the actual font files' PostScript names and scale custom fonts relative to an appropriate Dynamic Type style. Use `.body` for standard and large controls, `.subheadline` for compact controls. Native line heights vary by font metrics; table values are design targets, not rigid clipping constraints.

Heights are **minimums**. Let controls grow for multiline labels and accessibility text sizes. Stack paired controls vertically when needed. Never use shrinking text or truncation to preserve default dimensions. Icon controls must grow when scaled icons need more room.

## States and material
Reserve width and height at the current text size across idle, pressed, loading, and success. Loading replaces an icon or overlays the original label slot. Keep accessible busy feedback; prevent duplicate actions. Reserve space for error text below.

Use round capsules with a playful spring: compress the inner visual layer to 0.96 × 0.90 over 90 ms, release to 1.06 × 1.08, then settle through 0.98 × 0.97 and 1.015 × 1.02 to 1 over 560 ms. The hit region and surrounding layout remain fixed. Reduce Motion removes scale/bounce. Keep a visible press-color change. Vote buttons are momentary actions; no selected state. Tap immediately moves the card and centers the chosen sticker on it.

Midnight Ink #173655 on periwinkle Action Blue #A8B9E9 is the everyday pairing (6.36:1). Use Butter Yellow for one key forward action in a group, with neutral frosted secondary actions. Midnight Ink on the deepest butter-gradient endpoint #FFE79A is 10.12:1. Reserve deeper blue #465E9F with white labels for selected states and glass over busy scenery. Use #173655 on light frosted surfaces. White labels require a reliably dark backing. Test glass over its actual backgrounds. Aim for 4.5:1 normal text contrast and 3:1 for essential control graphics. Provide solid backgrounds for Reduce Transparency.

## SwiftUI implementation pattern

```swift
// Inside a custom ButtonStyle or a reusable label view:
HStack(spacing: 8) {
    Image(systemName: "person.badge.plus")
    Text("Invite friends")
        .fixedSize(horizontal: false, vertical: true)
}
.font(.custom("Poppins-SemiBold", size: 17, relativeTo: .body))
.multilineTextAlignment(.center)
.padding(.horizontal, 20)
.padding(.vertical, 13)
.frame(minWidth: 44, minHeight: 48)
.contentShape(Rectangle())
// Use this view inside a real Button. Register your font first and
// verify its PostScript name. Avoid a fixed height or .minimumScaleFactor.
```

For bottom CTAs, use a safe-area-aware container such as `safeAreaInset(edge: .bottom)`; include the home-indicator and keyboard behavior in device testing.

## Release checks
- Check smallest supported iPhone and landscape with safe areas.
- Check default text, largest accessibility text, Bold Text, and long localized labels.
- Confirm VoiceOver names, enabled/disabled states, and focus order.
- Test loading and errors without layout jumps at each text size.
- Confirm tap regions do not overlap; check Reduced Motion and Reduced Transparency.

## Sources
- [Apple Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons)
- [Apple Typography](https://developer.apple.com/design/human-interface-guidelines/typography)
- [Apple Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)

## Related spacing specification
See [TagAlong iOS spacing](spacing.md) for screen margins, card insets, field groups, section spacing, and safe-area-aware action trays.
