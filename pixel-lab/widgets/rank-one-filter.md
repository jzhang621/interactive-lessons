# Widget: rank-one filter

Shows the Yellowstone photo before and after a filter made from one measurement vector and one color profile, and traces a selected pixel through both steps.

## How to display it

Use the first option that works:

1. **Copy.** Display the code below as a live, interactive widget inside the chat. Copy it exactly: same markup, styles, script and data. Change only the settings. If your display needs a full HTML page, wrap the code in one without changing it.
2. **Use the full code.** If the app blocks the script, open https://raw.githubusercontent.com/jzhang621/interactive-lessons/widget-test/pixel-lab/widgets/src/rank-one-filter.html and display that code exactly instead.
3. **Rebuild.** If you can't display that either, build the closest interactive version you can, with the same layout, labels, colors and numbers.
4. **Text.** If you can't show anything interactive, trace one pixel: [0, 60, 195] measured with [0, 0, 1] gives 195, and 195 × [1, 0.6, 0.2] = [195, 117, 39]. Offer to calculate any vectors the learner types.

Never say the widget appeared if it did not. Don't show the code to the learner in place of the widget. If you received only a summary or part of this file, say so instead of filling in missing code.

## Settings

Settings are attributes on this line of the code:

```html
<div id="rf" data-pixel="49,30" data-weights="0,0,1" data-profile="1,0.6,0.2">
```

| Setting | Meaning | Allowed values |
|---|---|---|
| `data-pixel` | Starting pixel | x,y: x from 0 to 95, y from 0 to 53 |
| `data-weights` | Starting measurement vector | Three numbers from -1 to 1, separated by commas. `1/3` is allowed. |
| `data-profile` | Starting color profile | Three numbers from 0 to 1, separated by commas |

## Code

```html
<div id="rf" data-pixel="49,30" data-weights="0,0,1" data-profile="1,0.6,0.2">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@5838ff06154cbbf188eef21a550f573788a2be76/pixel-lab/widgets/rank-one-filter.js" onerror="document.getElementById('rf').textContent='This app blocked the widget.'"></script>
```
