# Widget: color profile

Shows five shades of one color profile, and the equation measurement × color profile = output color. Dragging along the scale changes the measurement.

## How to display it

Use the first option that works:

1. **Copy.** Display the code below as a live, interactive widget inside the chat. Copy it exactly: same markup, styles, script and data. Change only the settings. If your display needs a full HTML page, wrap the code in one without changing it.
2. **Use the full code.** If the app blocks the script, open https://raw.githubusercontent.com/jzhang621/interactive-lessons/widget-test/pixel-lab/widgets/src/color-profile.html and display that code exactly instead.
3. **Rebuild.** If you can't display that either, build the closest interactive version you can, with the same layout, labels, colors and numbers.
4. **Text.** If you can't show anything interactive, show the equation: 195 × [1, 1, 1] = [195, 195, 195] for grayscale, and 195 × [1, 0.6, 0.2] = [195, 117, 39] for Marigold. Offer to calculate any other measurement or profile.

Never say the widget appeared if it did not. Don't show the code to the learner in place of the widget. If you received only a summary or part of this file, say so instead of filling in missing code.

## Settings

Settings are attributes on this line of the code:

```html
<div id="cp" data-measurement="195" data-profile="1,1,1">
```

| Setting | Meaning | Allowed values |
|---|---|---|
| `data-measurement` | Starting measurement | A whole number from 0 to 255 |
| `data-profile` | Starting color profile | Three numbers from 0 to 1, separated by commas |

## Code

```html
<div id="cp" data-measurement="195" data-profile="1,1,1">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@5838ff06154cbbf188eef21a550f573788a2be76/pixel-lab/widgets/color-profile.js" onerror="document.getElementById('cp').textContent='This app blocked the widget.'"></script>
```
