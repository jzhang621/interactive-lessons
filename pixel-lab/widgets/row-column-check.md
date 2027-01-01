# Widget: row or column check

Shows the filter matrix with its input and output channels labeled, and asks which row or column explains how the filter can produce green. It gives feedback on each choice.

## How to display it

Use the first option that works:

1. **Copy.** Display the code below as a live, interactive widget inside the chat. Copy it exactly: same markup, styles, script and data. Change only the settings. If your display needs a full HTML page, wrap the code in one without changing it.
2. **Use the full code.** If the app blocks the script, open https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/widgets/src/row-column-check.html and display that code exactly instead.
3. **Rebuild.** If you can't display that either, build the closest interactive version you can, with the same layout, labels, colors and numbers.
4. **Text.** If you can't show anything interactive, show the matrix with rows [1, 0, 0], [0.6, 0, 0.4] and [0, 0, 1], label its columns as red, green and blue input and its rows as red, green and blue output, and ask for a row or column. Don't reveal the answer before the learner tries.

Never say the widget appeared if it did not. Don't show the code to the learner in place of the widget. If you received only a summary or part of this file, say so instead of filling in missing code.

## Settings

This widget has no settings.

## Code

```html
<div id="rcc">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@fecbd724d9315e506faa7e4adb64404e95ec88a0/pixel-lab/widgets/row-column-check.js" onerror="document.getElementById('rcc').textContent='This app blocked the widget.'"></script>
```
