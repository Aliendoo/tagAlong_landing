# TagAlong — Morning Frost, variation B

A separate material study. The preserved design system remains at `/design-system/`.
This version lives at `/design-system-morning-frost/`.

## Material

Keep the original rounded controls, their defined fills, and their playful bounce.
The moving paper gradient belongs behind the controls and cards. The hero uses
brighter sky blues (#A6DDFF, #65B8F4, #83B5F1), icy cyan (#B2ECFF) and luminous
white (#EAF7FF). Card specimens use lighter tints with Midnight Ink labels.
No yellow or lavender washes. The original core color tokens are unchanged.

Butter (#FFF0B3) remains a small accent on the original primary CTA; the original
periwinkle and neutral frost fills are inherited unchanged. Create trip has no
extra arrow. Functional back and submit icons retain their meaning.

The availability specimens keep a directional 125-degree dark-to-light gradient:
Midnight Ink (#173655) through Soft Blue (#759CD0) to Open Sky (#DDEDF9), and
Soft Blue through clear sky to a bright frosted white (#F5FBFF).

A transparent Paper Mesh Gradient layer creates luminous mist above that steady
base. Clear stops leave deep blue visible while pearl and pale-blue pools move
across it. The whole gradient no longer slides back and forth. Card shaders use
speed 0.12, distortion 0.65, swirl 0.16, grain mixer 0.001 and grain overlay 0.002.
Only the mist canvas receives a 6px blur. The content pane is 70% white;
labels and buttons stay still and crisp. The same
Gentle drift toggle and reduced-motion preferences pause the mist.
Grain is deliberately fine rather than a visible noisy texture.

## Motion and geometry

Paper Mesh Gradient: speed 0.075, distortion 0.48, swirl 0.24,
grain mixer 0.004 and grain overlay 0.008. One canvas per demonstration scene,
not per button; each is capped at 900,000 pixels. The mount suspends animation
when the scene is offscreen. The Gentle drift toggle pauses all new gradients.
Reduced Motion and Reduced Transparency make the new gradients still.
A static CSS gradient is available if WebGL cannot initialize.

The inherited button geometry remains 44 / 48 / 52 pt, with 44 pt icon targets,
20 pt Mini icons and the same spacing specification. Pressing animates the
visible surface inside the fixed target; the existing 560 ms spring is retained.
Reduced transparency and increased contrast use solid card backings.
Buttons inherit the original system’s accessibility and state rules.

The palette under translucent controls is deliberately light and controlled;
do not reuse these opacity values over arbitrary photography. Validate actual
contrast again when compositing the material over new content.

## Editing and building

Shader source: `design/morning-frost/material.js`.
Styles: `public/design-system-morning-frost/morning-frost.css`.
Page: `public/design-system-morning-frost/index.html`.
From `design/morning-frost`, run `npm ci` then `npm run build`.
This builds the local `morning-frost.bundle.js`; there is no runtime CDN dependency.

Paper Shaders version 0.0.84 is pinned with its lockfile. Source and documentation:
https://shaders.paper.design/mesh-gradient
https://github.com/paper-design/shaders

Paper Shaders is distributed under Apache-2.0; the license and notice are included
as PAPER-SHADERS-LICENSE.txt and PAPER-SHADERS-NOTICE.txt. Heroicons' license and
all inherited design assets remain included separately.

## Preserved comparison

Baseline commit: 32180ec. `design/morning-frost/preserved-version.json` records
SHA-256 checksums for every original `/design-system/` file. The separate study
copies its dependencies so future edits can remain isolated.
