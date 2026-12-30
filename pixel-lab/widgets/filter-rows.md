# Widget: Reading output rows

Lesson 3.5 uses the pale ground pixel [250, 195, 170] from the previous example. Each selectable row computes one output channel. Begin with the green output and connect the weights to the measurement vectors in Lesson 1.

## How to display it

1. Display the code below as a live inline widget. Copy the markup and script link exactly.
2. If scripts are blocked, use the full source from https://raw.githubusercontent.com/jzhang621/interactive-lessons/widget-test/pixel-lab/widgets/src/filter-rows.html and render it unchanged.
3. If rendering fails, say so and work through the green row [0.6, 0, 0.4]. The output has 0.6 × 250 + 0.4 × 170 = 218 green even though the green input weight is zero.

## Settings

No startup configuration required. Select Red out, Green out or Blue out for an English interpretation and worked calculation.

## Code

```html
<div id="readfilter" role="group" aria-label="Reading output rows">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@62f37e82bb3cad4a4eade65ad9fe7f4bd3afb0ec/pixel-lab/widgets/filter-rows.js" onerror="document.getElementById('readfilter').textContent='This app blocked the widget.'"></script>
```
