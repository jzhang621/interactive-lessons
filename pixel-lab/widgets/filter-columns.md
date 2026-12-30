# Widget: Representing a filter

Lesson 4.4 aligns three scaled color profiles with the columns of the same filter matrix. Selecting a pixel changes both calculations together. Select a profile or a column to see its contribution alongside the sum of the other two columns.

## How to display it

1. Display the code below as a live inline widget. Copy the markup and script link exactly.
2. If scripts are blocked, use the full source from https://raw.githubusercontent.com/jzhang621/interactive-lessons/widget-test/pixel-lab/widgets/src/filter-columns.html and render it unchanged.
3. If that fails, say so and use the worked example. For pale ground, 250 times [1, 0.6, 0] plus 195 times [0, 0, 0] plus 170 times [0, 0.4, 1] gives [250, 218, 170]. The same three profiles are the matrix columns, in RGB order.

## Settings

No startup configuration required. Start with pale ground and the blue column. Choose a sample pixel and select any column.

## Code

```html
<div id="pack34" role="group" aria-label="Read a filter matrix by column">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@62f37e82bb3cad4a4eade65ad9fe7f4bd3afb0ec/pixel-lab/widgets/filter-columns.js" onerror="document.getElementById('pack34').textContent='This app blocked the widget.'"></script>
```
