# Widget: Build your own filter

Lesson 4.6. Select an input column and edit its weights from 0 to 1. The large image is the combined output. The two thumbnails isolate the selected contribution and the sum of the other two. Reset restores the lesson matrix.

## How to display it

Display the code below inline. If blocked, try https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/widgets/src/matrix-lab.html unchanged. If unavailable, use the lesson's pale ground example and let the learner choose a weight in chat.

## Settings

| Setting | Meaning | Allowed values |
|---|---|---|
| `data-goal` | Optional. Marks two fixed pixels, shows their input, output and target vectors, and adds a hint, a Check answer button and feedback. Leave it out for free exploration. | `selective-red`: raise the red output of the water with one entry while barely changing the deposits |

## Code

```html
<div id="lab36" role="group" aria-label="Contribution and combined output">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@fecbd724d9315e506faa7e4adb64404e95ec88a0/pixel-lab/widgets/matrix-lab.js" onerror="document.getElementById('lab36').textContent='This app blocked the widget.'"></script>
```
