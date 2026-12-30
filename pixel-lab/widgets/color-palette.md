# Widget: Expanding the palette

Compares the original orange scale with independently adjustable red and blue inputs.

## How to display it

Use the first option that works:

1. **Copy.** Display the code below as a live, interactive widget inside the chat. Copy it exactly: same markup, styles, script and data. Change only the settings. If your display needs a full HTML page, wrap the code in one without changing it.
2. **Use the full code.** If the app blocks the script, open https://raw.githubusercontent.com/jzhang621/interactive-lessons/widget-test/pixel-lab/widgets/src/color-palette.html and display that code exactly instead.
3. **Rebuild.** If you can't display that either, build the closest interactive version you can, with the same layout, labels, colors and numbers.
4. **Text.** If rendering fails, use this example. The bottom edge is orange alone. Increasing the blue input adds [0, 0.4, 1] times that input.

## Settings

No startup configuration required. Select a sample or drag on the palette.

## Code

```html
<div id="lab33" role="group" aria-label="Expanding the palette">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@62f37e82bb3cad4a4eade65ad9fe7f4bd3afb0ec/pixel-lab/widgets/color-palette.js" onerror="document.getElementById('lab33').textContent='This app blocked the widget.'"></script>
```
