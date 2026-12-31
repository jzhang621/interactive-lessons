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

If the map can't render, write one line instead, such as "Lesson 1 · unit 2 of 4 · Colors as vectors".

## 1.1 · What we're building

We're going to use linear algebra to build our own image filters. By the end of Pixel Lab, you'll be able to change an entry in a matrix and predict what it will do to the picture.

```html
<div id="pf" data-pixel="50,17" data-show-vectors="false">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@82ebbdaa1918c79b2293e275f5e67635dcb0e2d2/pixel-lab/widgets/filter-view.js" onerror="document.getElementById('pf').textContent='This app blocked the widget.'"></script>
```

A filter follows a rule for changing the colors throughout an image, from the bright sky to the sandstone and shadows beneath the arch. Both pictures show the same scene; what changed is the color at each pixel.

Before we can write a rule for changing colors, we need a mathematical way to represent them.

Tutor note — This is a motivating preview. Do not explain the filter's mechanics yet unless asked. Offer an optional comparison of regions of the picture.

## 1.2 · Colors as vectors

In the RGB color model, a color is made up of three channels: red, green and blue. Each channel has an intensity from 0 (none) to 255 (maximum).

We can package the three values together into a **vector**. It's an ordered list of numbers, where each entry tells us the intensity of a particular channel.

```html
<div id="pc" data-rgb="255,140,0">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@82ebbdaa1918c79b2293e275f5e67635dcb0e2d2/pixel-lab/widgets/color-vector.js" onerror="document.getElementById('pc').textContent='This app blocked the widget.'"></script>
```

Take orange: its RGB vector is [255, 140, 0]. It contains full red intensity, some green, and no blue. Change one of the entries and you'll see how that channel affects the color.

By representing colors as vectors, we can use numbers and mathematical operations to control them.

Tutor note — Offer Explore shades of gray: compare black, gray and white (equal RGB entries). Let the learner use the color picker, edit entries or select presets.

## 1.3 · Images as grids of vectors

A digital image is a rectangular grid of tiny color elements called pixels. Each pixel has a position in the grid and a color of its own. Since we can represent each color as an RGB vector, we can think of the entire image as a grid of vectors.

```html
<div id="pi" data-pixel="50,23">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@82ebbdaa1918c79b2293e275f5e67635dcb0e2d2/pixel-lab/widgets/pixel-inspector.js" onerror="document.getElementById('pi').textContent='This app blocked the widget.'"></script>
```

The selected sandstone pixel sits at coordinates (50, 23) and has the RGB vector [233, 137, 76]. The coordinates tell us where the pixel is; the vector tells us what color it is.

Select another pixel in the picture or its magnified patch to see how the RGB values change from one region to another.

Tutor note — Optional exploration: Compare sunlight and shadow. Use (50, 23), [233, 137, 76], and (55, 24), [73, 45, 65]. The decreases in red, green and blue are 160, 92 and 11 respectively. If asking which channel changes most, wait before revealing the differences. Do not introduce edge detection.

## 1.4 · Filters as transformations

Now that we can represent an image as a grid of vectors, we can describe a color filter as a rule that takes one color vector as input and returns another as output.

```html
<div id="pf" data-pixel="50,17" data-show-vectors="true">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@82ebbdaa1918c79b2293e275f5e67635dcb0e2d2/pixel-lab/widgets/filter-view.js" onerror="document.getElementById('pf').textContent='This app blocked the widget.'"></script>
```

Look at the selected pixel before and after filtering. Its color changes from [233, 137, 76] to [76, 61, 46]. It's the same pixel location, but the values in its vector are different.

We apply the same rule to every pixel to produce the filtered image. A pixel's new color depends only on its original color, not its position or neighboring pixels. This kind of filter is called a **pointwise color filter**.

We've now represented the things we want to transform. In the next lesson, we'll learn how to extract a useful piece of information from a color, which is the first step toward designing our own filter.

Tutor note — Optional exploration: select the sky at (49, 17), where [233, 175, 133] becomes [133, 106, 80]. The demonstration rule is [R, G, B] → [B, round(0.8B), round(0.6B)]; explain only if the learner asks. Offer Continue to Lesson 2. On Continue, read the whole next lesson at https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/lessons/lesson-1.md and follow its instructions.
