# Widget: Apply one row to a pixel

Lesson 4.5, second visual. Applies the selected row of the filter matrix to a pixel and writes out the full dot product, including the zero terms.

## How to display it

1. Display the code below as a live inline widget. Copy the markup and script link exactly.
2. If scripts are blocked, use the full source from https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/widgets/src/row-apply.html and render it unchanged.
3. If rendering fails, say so and work through the green row for pale ground: 0.6 × 250 + 0 × 195 + 0.4 × 170 = 218.

## Settings

No startup configuration required. Select Pale ground, Orange deposits or Blue water, then Red out, Green out or Blue out. It opens on Pale ground and Green out.

## Code

```html
<div id="rb" role="group" aria-label="Apply one row to a pixel">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@d05c117f6066ec5ef45878b23fdf42f88400452d/pixel-lab/widgets/row-apply.js" onerror="document.getElementById('rb').textContent='This app blocked the widget.'"></script>
```
