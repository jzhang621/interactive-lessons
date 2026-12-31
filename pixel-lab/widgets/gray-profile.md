# Widget: Gray profile

Drag the measurement to scale [1, 1, 1] and see the corresponding gray.

## How to display it

Use the first option that works:

1. **Copy.** Display the code below as a live, interactive widget inside the chat. Copy it exactly: same markup, styles, script and data. Change only the settings. If your display needs a full HTML page, wrap the code in one without changing it.
2. **Use the full code.** If the app blocks the script, open https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/widgets/src/gray-profile.html and display that code exactly instead.
3. **Rebuild.** If you can't display that either, build the closest interactive version you can, with the same layout, labels, colors and numbers.
4. **Text.** 195 × [1, 1, 1] = [195, 195, 195].

Never claim a widget rendered if you cannot see it.

## Settings

```html
<div id="gp" data-measurement="195" data-profile="1,1,1">
```

Use `data-measurement` from 0 through 255 and keep the gray profile `1,1,1`.

## Code

```html
<div id="gp" data-measurement="195" data-profile="1,1,1">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@422fe1cd6d0859df5aed9c9c5010aef8952fd3ee/pixel-lab/widgets/gray-profile.js" onerror="document.getElementById('gp').textContent='This app blocked the widget.'"></script>
```
