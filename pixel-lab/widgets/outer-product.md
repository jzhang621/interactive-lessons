# Widget: Outer product

Combine a Marigold column with a measurement row. Select a different row to recalculate the matrix and the output for one water pixel.

## How to display it

Use the first option that works:

1. **Copy.** Display the code below as a live, interactive widget inside the chat. Copy it exactly: same markup, styles, script and data. Change only the settings. If your display needs a full HTML page, wrap the code in one without changing it.
2. **Use the full code.** If the app blocks the script, open https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/widgets/src/outer-product.html and display that code exactly instead.
3. **Rebuild.** If you can't display that either, build the closest interactive version you can, with the same layout, labels, colors and numbers.
4. **Text.** With Blue, the first two columns are zero and the third is [1, 0.6, 0.2]. Multiplication by [0, 60, 195] gives [195, 117, 39].

Never claim a widget rendered if you cannot see it.

## Settings

```html
<div id="op" data-measure="Blue">
```

Set `data-measure` to Red, Green, Blue or Average.

## Code

```html
<div id="op" data-measure="Blue">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@422fe1cd6d0859df5aed9c9c5010aef8952fd3ee/pixel-lab/widgets/outer-product.js" onerror="document.getElementById('op').textContent='This app blocked the widget.'"></script>
```
