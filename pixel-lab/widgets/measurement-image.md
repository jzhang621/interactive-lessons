# Widget: measurement image

Shows the Yellowstone photo beside the measurements of an 8 by 6 patch. The learner can view them as numbers, as gray shades, or as the entire grayscale image.

## How to display it

Use the first option that works:

1. **Copy.** Display the code below as a live, interactive widget inside the chat. Copy it exactly: same markup, styles, script and data. Change only the settings. If your display needs a full HTML page, wrap the code in one without changing it.
2. **Use the full code.** If the app blocks the script, open https://raw.githubusercontent.com/jzhang621/interactive-lessons/widget-test/pixel-lab/widgets/src/measurement-image.html and display that code exactly instead.
3. **Rebuild.** If you can't display that either, build the closest interactive version you can, with the same layout, labels, colors and numbers.
4. **Text.** If you can't show anything interactive, show this patch: with the blue measurement [0, 0, 1], the water pixel [0, 60, 195] gives 195, shown as the gray [195, 195, 195].

Never say the widget appeared if it did not. Don't show the code to the learner in place of the widget. If you received only a summary or part of this file, say so instead of filling in missing code.

## Settings

Settings are attributes on this line of the code:

```html
<div id="mi" data-weights="0,0,1" data-patch="46,28" data-view="numbers">
```

| Setting | Meaning | Allowed values |
|---|---|---|
| `data-weights` | Starting measurement vector | Three numbers from -1 to 1, separated by commas. `1/3` is allowed. |
| `data-patch` | Top-left pixel of the patch | x,y: x from 0 to 88, y from 0 to 48 |
| `data-view` | Starting view | `numbers`, `shades` or `image` |

## Code

```html
<div id="mi" data-weights="0,0,1" data-patch="46,28" data-view="numbers">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@5838ff06154cbbf188eef21a550f573788a2be76/pixel-lab/widgets/measurement-image.js" onerror="document.getElementById('mi').textContent='This app blocked the widget.'"></script>
```
