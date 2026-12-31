# Widget: palette filter

Shows six representative colors from the Arches photo, each above the shade the filter turns it into. It is a still picture with no controls or settings.

## How to display it

Use the first option that works:

1. **Copy.** Display the code below as a live, interactive widget inside the chat. Copy it exactly: same markup, styles, script and data. Change nothing. If your display needs a full HTML page, wrap the code in one without changing it.
2. **Use the full code.** If the app blocks the script, open https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/widgets/src/palette-filter.html and display that code exactly instead.
3. **Rebuild.** If you can't display that either, build the closest interactive version you can, with the same layout, labels, colors and numbers.
4. **Text.** If you can't show anything visual, describe three of the changes in words: pale yellow becomes light tan, orange becomes dark brown, and gray-purple becomes medium brown.

Never say the widget appeared if it did not. Don't show the code to the learner in place of the widget. If you received only a summary or part of this file, say so instead of filling in missing code.

## Code

```html
<div id="pp" role="group" aria-label="Six representative colors from the Arches photo, each above the shade of brown the filter turns it into">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@404c1bc27012583690c595a975ec531e440b870a/pixel-lab/widgets/palette-filter.js" onerror="document.getElementById('pp').textContent='This app blocked the widget.'"></script>
```
