# Widget: same-input check

Shows two pixels of the Arches photo with the same color and different neighbors, and asks what the filtered color of the second must be. It gives feedback on each choice and shows the second output once the learner chooses correctly.

## How to display it

Use the first option that works:

1. **Copy.** Display the code below as a live, interactive widget inside the chat. Copy it exactly: same markup, styles, script and data. Change only the settings. If your display needs a full HTML page, wrap the code in one without changing it.
2. **Use the full code.** If the app blocks the script, open https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/widgets/src/same-input-check.html and display that code exactly instead.
3. **Rebuild.** If you can't display that either, build the closest interactive version you can, with the same layout, labels, colors and numbers.
4. **Text.** If you can't show anything interactive, describe the pixels: A and B are both [233, 137, 76], with different neighbors, and the filter turns A into [76, 61, 46]. Offer the three choices: B must have the same output color, B may differ because its neighbors differ, or we can't tell without the formula. Don't reveal the answer before the learner tries.

Never say the widget appeared if it did not. Don't show the code to the learner in place of the widget. If you received only a summary or part of this file, say so instead of filling in missing code.

## Settings

This widget has no settings.

## Code

```html
<div id="sic">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@fecbd724d9315e506faa7e4adb64404e95ec88a0/pixel-lab/widgets/same-input-check.js" onerror="document.getElementById('sic').textContent='This app blocked the widget.'"></script>
```
