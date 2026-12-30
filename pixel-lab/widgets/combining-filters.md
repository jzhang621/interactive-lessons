# Widget: Combining filters

Shows both Yellowstone contributions alongside each other and their sum below.

## How to display it

Use the first option that works:

1. **Copy.** Display the code below as a live, interactive widget inside the chat. Copy it exactly: same markup, styles, script and data. Change only the settings. If your display needs a full HTML page, wrap the code in one without changing it.
2. **Use the full code.** If the app blocks the script, open https://raw.githubusercontent.com/jzhang621/interactive-lessons/widget-test/pixel-lab/widgets/src/combining-filters.html and display that code exactly instead.
3. **Rebuild.** If you can't display that either, build the closest interactive version you can, with the same layout, labels, colors and numbers.
4. **Text.** If rendering fails, use this example. Orange uses [1, 0.6, 0] scaled by red. Blue uses [0, 0.4, 1] scaled by blue. Add corresponding RGB entries.

## Settings

No startup configuration required. Fixed image comparison.

## Code

```html
<div id="lab31" role="group" aria-label="Combining filters">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@723d6a400651b2c891cffbd6de7997ca564fc5bb/pixel-lab/widgets/combining-filters.js" onerror="document.getElementById('lab31').textContent='This app blocked the widget.'"></script>
```
