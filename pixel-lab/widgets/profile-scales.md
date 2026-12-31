# Widget: Profile scales

Compare the grayscale, Marigold and Lagoon scales.

## How to display it

Use the first option that works:

1. **Copy.** Display the code below as a live, interactive widget inside the chat. Copy it exactly: same markup, styles, script and data. Change only the settings. If your display needs a full HTML page, wrap the code in one without changing it.
2. **Use the full code.** If the app blocks the script, open https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/widgets/src/profile-scales.html and display that code exactly instead.
3. **Rebuild.** If you can't display that either, build the closest interactive version you can, with the same layout, labels, colors and numbers.
4. **Text.** Each scale starts at black. At 255 the three endpoints are [255, 255, 255], [255, 153, 51] and [51, 204, 204].

Never claim a widget rendered if you cannot see it.

## Settings

```html
<div id="ps">
```

This illustration has no settings.

## Code

```html
<div id="ps">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@422fe1cd6d0859df5aed9c9c5010aef8952fd3ee/pixel-lab/widgets/profile-scales.js" onerror="document.getElementById('ps').textContent='This app blocked the widget.'"></script>
```
