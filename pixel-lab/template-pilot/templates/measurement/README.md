# Lesson 1 — measurement templates

Three views share the same mathematical representation and controls. Reference PNGs are design examples, not substitutes for live calculations.

| View | Template purpose | Reference | Self-contained interactive example |
|---|---|---|---|
| dot | Color + measurement vector → three weighted channel contributions → one number | [dot.png](dot.png) | [dot.html](dot.html) |
| comparison | Full Arches image → linked magnified patch → two neighboring RGB vectors and their measurements | [comparison.png](comparison.png) | [comparison.html](comparison.html) |
| lab | Two image regions, one editable measurement vector, simultaneous measurement differences | [lab.png](lab.png) | [lab.html](lab.html) |

Use [parameters.json](parameters.json) to choose a view, initial weights, color or region. To instantiate a different example with Node.js (no dependencies), download [render.cjs](render.cjs), the parameters and [exact Arches data](../image-views/arches.json):

```sh
node render.cjs dot figure.html parameters.json
node render.cjs comparison figure.html parameters.json arches.json
node render.cjs lab figure.html parameters.json arches.json
```

You may instead use the host's native inline visualization or interactive artifact. The generated HTML contains all needed data and code and needs no network connection. Display directly in the lesson rather than merely linking to an HTML or PNG download. If external images fail, embed the original exact RGB data in the visualization itself. When a matching static reference is the best available fallback, render it inline and let the learner request a change in chat.

## Visual contract

- Keep the row-vector notation for measurement weights and column-vector notation for RGB pixels visible; use actual bracketed vectors, not only sliders. Weight edits and presets change the calculations immediately. Editable weights are between −1 and 1. RGB channels are 0–255. Support arbitrary input color in the dot view.
- The dot view shows each channel contribution separately and their sum. Preserve negative and fractional measurements; no clipping or grayscale conversion.
- The comparison view keeps the original image visible alongside the enlarged patch, with A/B markers connecting actual neighboring pixels to their RGB vectors and measurements. Switch between the two regions without changing the weight vector.
- The lab expands the comparison view: keep the full image and both linked patches in view while editing one measurement vector. Show both absolute differences simultaneously. The bars share a scale (0–128, enough for the two approved pairs); show exact numerical differences. Do not reveal the solution before the learner explores.
- Avoid redundant explanatory captions, invented pixels, and unnecessary decorative controls. Use host-native controls when possible. If the host allows a working action, offer a way to discuss the current vector in chat (pass its actual values). Otherwise invite the learner to type the vector.

## Verified example data

Arches is 96 × 54. Coordinates are zero-indexed (x,y) from the top left. All pixels below are from the provided asset, not invented.

| Region | A | B |
|---|---|---|
| Outer edge | Sky (49,17): [233,175,133] | Sandstone (50,17): [233,137,76] |
| Rock detail | Sandstone (54,24): [139,64,65] | Shadow (55,24): [73,45,65] |

Red gives outer-edge difference 0 and rock-detail difference 66. Blue gives outer-edge difference 57 and rock-detail difference 0. Difference means absolute difference of the two dot products, not a spatial edge-detection convolution or distance between RGB vectors.
