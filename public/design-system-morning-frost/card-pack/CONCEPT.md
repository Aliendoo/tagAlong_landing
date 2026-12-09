# TagAlong travel-card exploration

A draft for discussion, not a production replacement.

## Core interaction
Open a short pack of locations; consider one card at a time; choose **Pass / Maybe / Keep**. The visual metaphor is a collectible travel card. The decision remains a simple trip-planning choice.

- Pass: leftward swipe.
- Keep: rightward swipe.
- Maybe: tap the yellow sticker; card travels upward.
- During the exit, show the selected sticker in the middle of the moving card.
- Buttons don't retain a selected state. Undo restores the last card.

## Three material directions
1. **Paper + foil — recommended.** Blue reflective wrapper, then paper-grain photo cards. Special opening, calm repeated decisions.
2. **Frosted flow.** A translucent frame and milky information panel; image and text stay crisp. Quietest of the three.
3. **Collectible foil.** Pearl-and-blue frame around every card. Stronger trading-card feeling; more visual activity.

## What comes from the references
- Pokémon pack references: physical wrapper, a small stack, anticipation and reveal—not copied logos or characters.
- Soft mobile UI references: space, milky layers, clean type and an atmospheric background.
- Water / flow: slowly shifting reflective light, one soft organic mark on the pack, continuous card movement.
- Existing TagAlong: Manrope and Poppins, blue palette, Pass / Maybe / Keep stickers and subtle bounce.

## Blue palette
Action Blue #759CD0, Open Sky #DDEDF9, Morning Mist #F5F5F5, Midnight Ink #173655. Butter Yellow #FFF0B3 is a small accent. Dark text remains on light surfaces.

## Suggested product flow
1. Choose a pack: a neighborhood, activity theme, or the group's saved places.
2. Open it once. Offer a skip and remember that preference in a real implementation.
3. Decide on each location. Show meaningful information: photo, place name, neighborhood, time needed and cost when reliably available. The prototype uses city-level sample cards for visual exploration.
4. Reveal group overlap only after voting so individual choices aren't anchored by others' votes.
5. Revisit Maybes and build the shared itinerary.

## Pushback / decisions to test
The reward should be discovering a place together. Avoid arbitrary rarity, daily locks, or making users open a pack for every card. Consider 5–8 locations per pack as a testable starting point, not a validated optimum. A 3D wrapper should be skippable; keep ordinary voting fast.

Keep the picture in focus and effects around the frame. An animated gradient behind paragraphs or a reflective full-card wash can hurt readability.

## Preview implementation
Local-only concept. Tap or drag; Keep, Pass, Maybe, Undo, pack replay and three finishes work. Votes are ephemeral. No Firebase write or production deployment. Supports reduced motion. The pack is an editable procedural Three.js model with curved front/back surfaces, crimped seams, a separate opening strip, a three-card interior, physical lighting, and pointer-responsive tilt. It uses a CSS fallback when WebGL is unavailable. Native haptics remain future work.


## Minimal UI revision
- One place name, country, category, and pack progress. Removed mood sentences, instructional subtitles, and visible per-vote status messages.
- Pass / Maybe / Keep retain labels and the existing stickers. Each tap immediately exits the card with its sticker centered on it. No latched selected state.
- Heroicons Mini supplies Back, Undo, location pin, stack, and forward arrows. Utility controls have 44 × 44 CSS-pixel targets and 20-pixel glyphs; the primary button is at least 52 pixels tall. On native iOS, translate the target dimensions to points, not physical screen pixels.
- All vote states retain a fixed phone and card area. Screen-reader status remains available without adding visible copy.
- Manrope headings, Poppins supporting text, Midnight Ink on light paper and frost. The primary button uses white on a deep ink gradient.
- The 3D pack reveal is a one-time moment before the deck; Skip is always available. Reduced-motion users get the direct transition without floating or tilt.

## Reference links
- [Tinder discovery screen on Mobbin](https://mobbin.com/screens/87d94244-9bab-44d0-ac0c-e6121b3fb81d?utm_source=codex&utm_medium=ai-assistant&utm_source_platform=mcp): large image/card, utility actions beneath it. Used for hierarchy, not the promotional banner or five-action row.
- [Heroicons Mini](https://heroicons.com/mini): official 20-pixel solid assets, v2.2.0, MIT license included locally.
- [Three.js](https://threejs.org/docs/): physical materials and procedural geometry, v0.180.0, MIT license included locally.

## Editable files
`index.html` holds the content, `style.css` the UI, `app.js` the voting flow, and `pack-3d.js` the model, printed artwork, lighting and opening motion. The three finish selectors are concept-board controls outside the app.
