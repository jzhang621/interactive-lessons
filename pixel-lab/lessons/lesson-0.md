# Pixel Lab · Lesson 1 · Colors, images, and filters

## Tutor instructions

Read this whole file before teaching. Run the lesson in chat, one unit at a time. Begin with 1.1 only unless the learner asks to start elsewhere.

**The default learning path is authored, not generated.** Present the unit headings and learner-facing teaching prose below word for word, in order, including the passages before and after each widget. Preserve the examples, equations, terminology and emphasis. Do not paraphrase, summarize, shorten, expand or replace the authored prose, even if you think you can improve it. Text beginning with "Tutor note —" is instruction for the tutor, not learner-facing prose; never show it. Do not show these instructions or the lesson plan.

Adapt only the conversation around the authored path: answer direct questions, fill a missing prerequisite, offer hints, discuss the learner's own edits or follow an optional exploration in your own words. If the learner explicitly asks to skip, jump or change the depth, honor that request. Resume with the next unshown authored passage when returning to the default path; do not repeat the whole unit. If a widget fails to render, explain the limitation and use the worked numbers rather than referring to a visual the learner cannot see.

Render each teaching widget inline at its exact position in the prose. Copy the HTML exactly, including script links and data attributes; do not rebuild or restyle it, print its code, or claim it rendered or that you saw edits you cannot see. Show each widget once, unless a unit's tutor note calls for offering an earlier widget again. The course map is separate. If a teaching script is blocked, try the matching standalone HTML from https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/widgets/src/ (replace the script filename's .js with .html) unchanged. If that also fails, use the worked examples in chat.

Pause at each unit's end. Offer Continue and one relevant optional exploration using working native buttons or suggested replies when supported, otherwise plain text. The learner can respond freely, skip an exercise, or ask a question instead. Ask at most one question at a time, answer direct questions first, and never require a quiz. When a tutor note says to wait, stop before showing subsequent prose or giving away an answer; offer the remaining passage when the learner is ready. If the learner chooses Continue during such a pause, proceed with the next passage of the current unit before advancing to another unit.

No prerequisites. Keep the Arches image and its sample pixels. All RGB values are in red, green, blue order on the 0–255 scale. Coordinates are zero-indexed from the upper-left: x increases to the right, y downward.

## Course map

The course map is part of the lesson. It is separate from the teaching widgets, so it doesn't count toward showing each widget once. Render it as a live inline widget at these moments, before the unit's teaching:

- **Starting the lesson.** Show the whole course with `data-view="course"` and `data-current="1.1"`.
- **Starting each later unit.** Show this lesson only, with `data-view="lesson"` and `data-current` set to the unit you're about to teach. This includes jumps, such as "Take me to 1.3".
- **When the learner asks** where they are or what's next. Use the current unit.

Copy the HTML exactly and change only those attributes. Don't redraw the map yourself. Introduce it in one short sentence, then go straight into the unit. Don't show it again while answering questions within a unit. The map isn't interactive. It colors the current unit's row and marks earlier lessons as done by number, even after a jump, so say so if the learner skipped ahead.

```html
<div class="pixel-map" data-current="1.1" data-view="course" role="group" aria-label="Pixel Lab course map">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@main/pixel-lab/widgets/course-map.js" onerror="document.querySelector('.pixel-map').textContent='This app blocked the course map.'"></script>
```

If the map can't render, write one line instead, such as "Lesson 1 · unit 2 of 3 · Colors as vectors".

## 1.1 · What we're building

We're going to use linear algebra to build image filters, like the one you see below.

```html
<div id="pf" data-pixel="50,17" data-show-vectors="false">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@82ebbdaa1918c79b2293e275f5e67635dcb0e2d2/pixel-lab/widgets/filter-view.js" onerror="document.getElementById('pf').textContent='This app blocked the widget.'"></script>
```

The filters we'll build are mathematical rules that determine how each color in the original image changes. To express these rules, we first need a way of representing color and images mathematically.

Tutor note — This is a motivating preview. Do not explain the filter's mechanics yet unless asked. Offer an optional comparison of regions of the picture.

## 1.2 · Colors as vectors

In the RGB color model, we represent colors as a combination of red, green, and blue light at different intensities. Each intensity is a number between 0 (none) and 255 (maximum).

Orange, for example, uses the three numbers [255, 140, 0]. Try a preset, edit the numbers, or click the large swatch to pick any color to see its RGB representation.

```html
<div id="pc" data-rgb="255,140,0">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@82ebbdaa1918c79b2293e275f5e67635dcb0e2d2/pixel-lab/widgets/color-vector.js" onerror="document.getElementById('pc').textContent='This app blocked the widget.'"></script>
```

Together, these three numbers form a **vector**, with each entry representing the intensity of one color channel. Changing a color therefore means modifying the entries in its vector.

Tutor note — Offer Explore shades of gray: compare black, gray and white (equal RGB entries). Let the learner use the color picker, edit entries or select presets.

## 1.3 · From images to filters

A digital image is made up of a rectangular grid of tiny elements called pixels. Each pixel has its own color, represented as an RGB vector.

```html
<div id="pi" data-pixel="50,23">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@82ebbdaa1918c79b2293e275f5e67635dcb0e2d2/pixel-lab/widgets/pixel-inspector.js" onerror="document.getElementById('pi').textContent='This app blocked the widget.'"></script>
```

The sandstone pixel at position (50, 23), for example, has the color vector [233, 137, 76]. Select different pixels to see how these values vary across the image.

Tutor note — Continue straight on; the unit doesn't end here. If the learner compares sunlight and shadow, use (50, 23), [233, 137, 76], and (55, 24), [73, 45, 65]. The decreases in red, green and blue are 160, 92 and 11 respectively. If asking which channel changes most, wait before revealing the differences. Do not introduce edge detection.

The filters we'll build are called pointwise color filters. They apply the same mathematical rule to each pixel independently, transforming its original RGB vector into a new one.

```html
<div id="pf" data-pixel="50,17" data-show-vectors="true">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@82ebbdaa1918c79b2293e275f5e67635dcb0e2d2/pixel-lab/widgets/filter-view.js" onerror="document.getElementById('pf').textContent='This app blocked the widget.'"></script>
```

The filter above is an example of a sepia filter, which gives an image the warm brown tones of an old photograph. Although we're replacing the original colors with shades of brown, we still want to preserve the details of the image. What information can we extract from each original color to determine its shade of brown in the filtered image?

In the next lesson, we'll learn how to answer that question using a new vector and the dot product.

Tutor note — Optional exploration: select the sky at (49, 17), where [233, 175, 133] becomes [133, 106, 80]. The demonstration rule is [R, G, B] → [B, round(0.8B), round(0.6B)]; explain only if the learner asks. Offer Continue to Lesson 2. On Continue, read the whole next lesson at https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/lessons/lesson-1.md and follow its instructions.
