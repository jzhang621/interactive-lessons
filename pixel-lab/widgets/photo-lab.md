# Widget: photo lab

Shows the Arches photo with two magnified patches. Each patch compares the measurements of two neighboring pixels, A and B, using one shared measurement vector.

## How to display it

Use the first option that works:

1. **Copy.** Display the code below as a live, interactive widget inside the chat. Copy it exactly: same markup, styles, script and data. Change only the settings. If your display needs a full HTML page, wrap the code in one without changing it.
2. **Use the full code.** If the app blocks the script, open https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/widgets/src/photo-lab.html and display that code exactly instead.
3. **Rebuild.** If you can't display that either, build the closest interactive version you can, with the same layout, labels, colors and numbers.
4. **Text.** If you can't show anything interactive, show these pixels and the absolute difference between the measurements of A and B.

   | Patch | Pixel A | Pixel B |
   |---|---|---|
   | 1. Outer edge | Sky [233, 175, 133] | Sandstone [233, 137, 76] |
   | 2. Rock detail | Sandstone [139, 64, 65] | Shadow [73, 45, 65] |

Never say the widget appeared if it did not. Don't show the code to the learner in place of the widget. If you received only a summary or part of this file, say so instead of filling in missing code.

## Settings

Settings are attributes on this line of the code:

```html
<div id="pl" data-weights="1,0,0">
```

| Setting | Meaning | Allowed values |
|---|---|---|
| `data-weights` | Starting weights for red, green and blue | Three numbers from -1 to 1, separated by commas |
| `data-goal` | Optional. Shows a target on each patch, a Check answer button and feedback. Leave it out for free exploration. | `outline`: an edge difference of at least 50 and a rock difference of 10 or less |

## Code

```html
<div id="pl" data-weights="1,0,0">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@a31bdf1bf343ebc0e685f4381f11edfdb92c8baa/pixel-lab/widgets/photo-lab.js" onerror="document.getElementById('pl').textContent='This app blocked the widget.'"></script>
```
