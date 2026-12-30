# Widget: dot product

Shows a measurement vector, an input color, the three channel products and their sum.

## How to display it

Use the first option that works:

1. **Copy.** Display the code below as a live, interactive widget inside the chat. Copy it exactly: same markup, styles, script and data. Change only the settings. If your display needs a full HTML page, wrap the code in one without changing it.
2. **Use the full code.** If the app blocks the script, open https://raw.githubusercontent.com/jzhang621/interactive-lessons/widget-test/pixel-lab/widgets/src/dot-product.html and display that code exactly instead.
3. **Rebuild.** If you can't display that either, build the closest interactive version you can, with the same layout, labels, colors and numbers.
4. **Text.** If you can't show anything interactive, show the products and sum: 1 × 240 + 0 × 150 + (-1) × 60 = 180.

Never say the widget appeared if it did not. Don't show the code to the learner in place of the widget. If you received only a summary or part of this file, say so instead of filling in missing code.

## Settings

Settings are attributes on this line of the code:

```html
<div id="px" data-weights="1,0,-1" data-rgb="240,150,60">
```

| Setting | Meaning | Allowed values |
|---|---|---|
| `data-weights` | Starting weights for red, green and blue | Three numbers from -1 to 1, separated by commas |
| `data-rgb` | Starting color | Three whole numbers from 0 to 255, separated by commas |

## Code

```html
<div id="px" data-weights="1,0,-1" data-rgb="240,150,60">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@0b5aba2bac997592c1b32c8a822b8a2ae77a7aea/pixel-lab/widgets/dot-product.js" onerror="document.getElementById('px').textContent='This app blocked the widget.'"></script>
```
