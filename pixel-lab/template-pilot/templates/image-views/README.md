# Pixel Lab image views

Two adaptable templates use the same 96 × 54 Arches image and exact RGB data.

| Template / view | Purpose | Parameters | Reference | Interactive example |
|---|---|---|---|---|
| image-pixel-inspector | Connect image, patch, pixel and RGB column vector | [inspector.json](inspector.json) | [inspector.png](inspector.png) | [inspector.html](inspector.html) |
| image-pixel-inspector / comparison | Compare two actual pixels in context | [comparison.json](comparison.json) | [comparison.png](comparison.png) | Static |
| filter-transformation / image-pair | Preview the goal of the lab | [opening.json](opening.json) | [opening.png](opening.png) | Static |
| filter-transformation / image-pair-and-pixel | Show how the same position changes color | [filter.json](filter.json) | [filter.png](filter.png) | [filter.html](filter.html) |

## Adaptation contract

Keep the original pixel art, compact labels, bracketed column vectors, and visual association between the selected pixel and its RGB values. Avoid explanatory captions that merely repeat the diagram. When supported, selection of a pixel updates its patch, swatch and vector; in the paired view the same pixel position is marked in both images. Arrow keys move the selection. Comparison labels and pixel positions can be changed. Do not make up RGB values.

Coordinates are zero-based (x, y) from the top-left. The inspector accepts patch sizes 3, 5 or 7; the transformation accepts views image-pair, image-pair-and-pixel and pixel. Set editable to false for a static view. The default approved filter is blue-sepia, output [B, round(0.8B), round(0.6B)]; do not explain the formula during Lesson 0 unless asked.

## Rendering

Download [render.cjs](render.cjs), [arches.json](arches.json) and the relevant JSON parameter file into the same directory. Use Node.js (no npm dependencies):

```sh
node render.cjs svg inspector.json figure.svg
node render.cjs html inspector.json figure.html
node verify.cjs
```

Change the parameter JSON and rerender for different samples. HTML contains the image data and renderer and works offline. If the host can build a native interactive visualization, reproduce the reference layout and behavior rather than changing the design. If it cannot, display a matching PNG or render SVG as an image; do not present static controls as interactive. If images cannot be displayed inline, link the reference and provide exact RGB values in chat.

[arches.json](arches.json) stores the exact pixel data as row-major runs [count, R, G, B], with width, height and asset ID. The original source is [Arches.png](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/Originals/Arches.png).

Verified samples: (50,23) sunlight [233,137,76], (55,24) shadow [73,45,65], (49,17) sky [233,175,133].
