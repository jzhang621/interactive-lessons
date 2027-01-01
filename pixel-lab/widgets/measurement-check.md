# Widget: measurement check

Asks the learner to build a measurement vector for the color [240, 150, 60]. It shows the live dot product and checks that the vector gives the total of red and green while ignoring blue.

## How to display it

Use the first option that works:

1. **Copy.** Display the code below as a live, interactive widget inside the chat. Copy it exactly: same markup, styles, script and data. Change only the settings. If your display needs a full HTML page, wrap the code in one without changing it.
2. **Use the full code.** If the app blocks the script, open https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/widgets/src/measurement-check.html and display that code exactly instead.
3. **Rebuild.** If you can't display that either, build the closest interactive version you can, with the same layout, labels, colors and numbers.
4. **Text.** If you can't show anything interactive, ask for three weights from -1 to 1 for the color [240, 150, 60], calculate the measurement and say what it includes. Don't reveal a solution before the learner tries.

Never say the widget appeared if it did not. Don't show the code to the learner in place of the widget. If you received only a summary or part of this file, say so instead of filling in missing code.

## Settings

This widget has no settings.

## Code

```html
<div id="mvc">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@a31bdf1bf343ebc0e685f4381f11edfdb92c8baa/pixel-lab/widgets/measurement-check.js" onerror="document.getElementById('mvc').textContent='This app blocked the widget.'"></script>
```
