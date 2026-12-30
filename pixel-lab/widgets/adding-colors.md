# Widget: Adding colors

Traces one pixel through two parallel filters, then adds their output vectors.

## How to display it

Use the first option that works:

1. **Copy.** Display the code below as a live, interactive widget inside the chat. Copy it exactly: same markup, styles, script and data. Change only the settings. If your display needs a full HTML page, wrap the code in one without changing it.
2. **Use the full code.** If the app blocks the script, open https://raw.githubusercontent.com/jzhang621/interactive-lessons/widget-test/pixel-lab/widgets/src/adding-colors.html and display that code exactly instead.
3. **Rebuild.** If you can't display that either, build the closest interactive version you can, with the same layout, labels, colors and numbers.
4. **Text.** If rendering fails, use this example. Pale ground gives [250, 150, 0] + [0, 68, 170] = [250, 218, 170].

## Settings

No startup configuration required. Select any of three pixel samples.

## Code

```html
<div id="lab32" role="group" aria-label="Adding colors">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@86688003d86d8e114de2bc7de7ec65b554a2eef7/pixel-lab/widgets/adding-colors.js" onerror="document.getElementById('lab32').textContent='This app blocked the widget.'"></script>
```
