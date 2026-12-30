# Widget: color shades

Shows five shades of one color profile, from 0 to 255, each with its RGB vector.

## How to display it

Use the first option that works:

1. **Copy.** Display the code below as a live, interactive widget inside the chat. Copy it exactly: same markup, styles, script and data. Change only the settings. If your display needs a full HTML page, wrap the code in one without changing it.
2. **Use the full code.** If the app blocks the script, open https://raw.githubusercontent.com/jzhang621/interactive-lessons/widget-test/pixel-lab/widgets/src/color-shades.html and display that code exactly instead.
3. **Rebuild.** If you can't display that either, build the closest interactive version you can, with the same layout, labels, colors and numbers.
4. **Text.** If you can't show anything interactive, show the vectors: [0, 0, 0], [64, 64, 64], [128, 128, 128], [192, 192, 192] and [255, 255, 255].

Never say the widget appeared if it did not. Don't show the code to the learner in place of the widget. If you received only a summary or part of this file, say so instead of filling in missing code.

## Settings

Settings are attributes on this line of the code:

```html
<div id="cs" data-profile="1,1,1">
```

| Setting | Meaning | Allowed values |
|---|---|---|
| `data-profile` | Color profile | Three numbers from 0 to 1, separated by commas |

## Code

```html
<div id="cs" data-profile="1,1,1">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@7c7a5ac004e6f6d76086873bc60645baceaf2776/pixel-lab/widgets/color-shades.js" onerror="document.getElementById('cs').textContent='This app blocked the widget.'"></script>
```
