# Widget: pixel inspector

Shows the Arches photo, a magnified 5 by 5 neighborhood around the selected pixel, and that pixel's RGB column vector.

## How to display it

Use the first option that works:

1. **Copy.** Display the code below as a live, interactive widget inside the chat. Copy it exactly: same markup, styles, script and data. Change only the settings. If your display needs a full HTML page, wrap the code in one without changing it.
2. **Use the full code.** If the app blocks the script, open https://raw.githubusercontent.com/jzhang621/interactive-lessons/widget-test/pixel-lab/widgets/src/pixel-inspector.html and display that code exactly instead.
3. **Rebuild.** If you can't display that either, build the closest interactive version you can, with the same layout, labels, colors and numbers.
4. **Text.** If you can't show anything interactive, show the pixel and its vector: sunlit sandstone (50, 23) is [233, 137, 76]; shadow (55, 24) is [73, 45, 65]; sky (49, 17) is [233, 175, 133].

Never say the widget appeared if it did not. Don't show the code to the learner in place of the widget. If you received only a summary or part of this file, say so instead of filling in missing code.

## Settings

Settings are attributes on this line of the code:

```html
<div id="pi" data-pixel="50,23">
```

| Setting | Meaning | Allowed values |
|---|---|---|
| `data-pixel` | Starting pixel | Two whole numbers, x,y: x from 0 to 95 (left to right), y from 0 to 53 (top to bottom) |

## Code

```html
<div id="pi" data-pixel="50,23">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@0b5aba2bac997592c1b32c8a822b8a2ae77a7aea/pixel-lab/widgets/pixel-inspector.js" onerror="document.getElementById('pi').textContent='This app blocked the widget.'"></script>
```
