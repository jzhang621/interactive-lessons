# Widget: filter view

Shows the Arches photo beside its filtered version. The same pixel is marked in both, with its input and output color vectors below.

## How to display it

Use the first option that works:

1. **Copy.** Display the code below as a live, interactive widget inside the chat. Copy it exactly: same markup, styles, script and data. Change only the settings. If your display needs a full HTML page, wrap the code in one without changing it.
2. **Use the full code.** If the app blocks the script, open https://raw.githubusercontent.com/jzhang621/interactive-lessons/widget-test/pixel-lab/widgets/src/filter-view.html and display that code exactly instead.
3. **Rebuild.** If you can't display that either, build the closest interactive version you can, with the same layout, labels, colors and numbers.
4. **Text.** If you can't show anything interactive, show these input and output colors: [233, 137, 76] → [76, 61, 46] at pixel (50, 17), and [233, 175, 133] → [133, 106, 80] at pixel (49, 17).

Never say the widget appeared if it did not. Don't show the code to the learner in place of the widget. If you received only a summary or part of this file, say so instead of filling in missing code.

## Settings

Settings are attributes on this line of the code:

```html
<div id="pf" data-pixel="50,17" data-show-vectors="true">
```

| Setting | Meaning | Allowed values |
|---|---|---|
| `data-pixel` | Starting pixel | Two whole numbers, x,y: x from 0 to 95 (left to right), y from 0 to 53 (top to bottom) |
| `data-show-vectors` | Whether to show the input and output vectors | `true` or `false` |

## Code

```html
<div id="pf" data-pixel="50,17" data-show-vectors="true">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@0b5aba2bac997592c1b32c8a822b8a2ae77a7aea/pixel-lab/widgets/filter-view.js" onerror="document.getElementById('pf').textContent='This app blocked the widget.'"></script>
```
