# Widget: Build your own filter

Lesson 4.6. Select an input column and edit its weights from 0 to 1. The large image is the combined output. The two thumbnails isolate the selected contribution and the sum of the other two. Reset restores the lesson matrix.

## How to display it

Display the code below inline. If blocked, try https://raw.githubusercontent.com/jzhang621/interactive-lessons/widget-test/pixel-lab/widgets/src/matrix-lab.html unchanged. If unavailable, use the lesson's pale ground example and let the learner choose a weight in chat.

## Code

```html
<div id="lab36" role="group" aria-label="Contribution and combined output">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@3bc3cc3a4511e3e493e7d93221ba0b7dd952bc33/pixel-lab/widgets/matrix-lab.js" onerror="document.getElementById('lab36').textContent='This app blocked the widget.'"></script>
```
