# Widget: What each row means

Lesson 4.5, first visual. Shows the filter matrix with one row selected and a plain-English description of what that row does. There is no input pixel, because the description holds for every pixel.

## How to display it

1. Display the code below as a live inline widget. Copy the markup and script link exactly.
2. If scripts are blocked, use the full source from https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/widgets/src/row-meaning.html and render it unchanged.
3. If rendering fails, say so and describe the green row [0.6, 0, 0.4]: the filter builds green from 60% of the original red and 40% of the original blue, and ignores the original green.

## Settings

No startup configuration required. Select Red out, Green out or Blue out. It opens on Green out.

## Code

```html
<div id="ra" role="group" aria-label="What each row of the filter matrix does">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@b916caef908b3af4655a85c289d9f40caf1436b1/pixel-lab/widgets/row-meaning.js" onerror="document.getElementById('ra').textContent='This app blocked the widget.'"></script>
```
