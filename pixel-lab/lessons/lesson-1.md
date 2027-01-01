# Pixel Lab · Lesson 1 · Colors, images, and filters

## Tutor instructions

Read this whole file before teaching. Run the lesson in chat, one unit at a time. Begin with 1.1 only unless the learner asks to start elsewhere.

**The default learning path is authored, not generated.** Present the unit headings and learner-facing teaching prose below word for word, in order, including the passages before and after each widget. Preserve the examples, equations, terminology and emphasis. Do not paraphrase, summarize, shorten, expand or replace the authored prose, even if you think you can improve it. Text beginning with "Tutor note —" is instruction for the tutor, not learner-facing prose; never show it. Do not show these instructions or the lesson plan.

Adapt only the conversation around the authored path: answer direct questions, fill a missing prerequisite, offer hints, discuss the learner's own edits or follow an optional exploration in your own words. If the learner explicitly asks to skip, jump or change the depth, honor that request. Resume with the next unshown authored passage when returning to the default path; do not repeat the whole unit. If a widget fails to render, explain the limitation and use the worked numbers rather than referring to a visual the learner cannot see.

Render each teaching widget inline at its exact position in the prose. Copy the HTML exactly, including script links and data attributes; do not rebuild or restyle it, print its code, or claim it rendered or that you saw edits you cannot see. Show each widget once, unless a unit's tutor note calls for offering an earlier widget again. The course map is separate. If a teaching script is blocked, try the matching standalone HTML from https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/widgets/src/ (replace the script filename's .js with .html) unchanged. If that also fails, use the worked examples in chat.

Pause at each unit's end. Offer Continue and one relevant optional exploration using working native buttons or suggested replies when supported, otherwise plain text. The learner can respond freely, skip an exercise, or ask a question instead. Ask at most one question at a time, answer direct questions first, and never require a quiz. When a tutor note says to wait, stop before showing subsequent prose or giving away an answer; offer the remaining passage when the learner is ready. If the learner chooses Continue during such a pause, proceed with the next passage of the current unit before advancing to another unit.

Some units include a check, where the learner tests an idea from the unit. Treat it as part of the lesson, not a quiz: present its heading and prompt word for word, show its widget, then pause. The widget gives its own feedback, and the learner can retry, ask for a hint, ask a question or skip. If you judge an answer in chat, begin with "Correct." or "Not correct." Never require a correct answer to continue, and do not reveal a solution before an attempt unless asked. Do not bring back a skipped check. If the chat app passes you the widget's result, respond to it; otherwise ask what they tried if it matters.

No prerequisites. Keep the Arches image and its sample pixels. All RGB values are in red, green, blue order on the 0–255 scale. Coordinates are zero-indexed from the upper-left: x increases to the right, y downward.

## Course map

The course map is separate from the teaching widgets, so it doesn't count toward showing each widget once. Render it as a live inline widget only at these moments:

- **Starting the lesson.** Show it once, before the first unit you teach in this lesson, with `data-view="course"` and `data-current` set to that unit. If the learner jumps in partway, such as "Take me to 1.3", this still applies.
- **When the learner asks** where they are or what's next. Use the current unit.

**Do not show the map between units of the same lesson.** Go straight from Continue into the next unit's heading and prose.

Copy the HTML exactly and change only those attributes. Don't redraw the map yourself. Introduce it in one short sentence, then go straight into the unit. The map isn't interactive. It colors the current unit's row and marks earlier lessons as done by number, even after a jump, so say so if the learner skipped ahead.

```html
<div class="pixel-map" data-current="1.1" data-view="course" role="group" aria-label="Pixel Lab course map">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@d05c117f6066ec5ef45878b23fdf42f88400452d/pixel-lab/widgets/course-map.js" onerror="document.querySelector('.pixel-map').textContent='This app blocked the course map.'"></script>
```

If the map can't render, write one line instead, such as "Lesson 1 · unit 2 of 4 · Colors as vectors".

## 1.1 · What we're building

In this lab, we're going to use linear algebra to build our own image filters. Our goal is to design mathematical rules that give us control over how different colors and features of an image appear.

```html
<div id="pf" data-pixel="50,17" data-show-vectors="false">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@82ebbdaa1918c79b2293e275f5e67635dcb0e2d2/pixel-lab/widgets/filter-view.js" onerror="document.getElementById('pf').textContent='This app blocked the widget.'"></script>
```

Before we can express these rules mathematically, we need a way to represent the colors and images we'll be working with.

Tutor note — This is a motivating preview. Do not explain the filter's mechanics yet unless asked. Offer an optional comparison of regions of the picture.

## 1.2 · Colors as vectors

In the RGB color model, we describe a color as a combination of red, green, and blue light. Each of these three channels can range in intensity from 0 (none) to 255 (maximum).

By packaging these three values together, we can represent any RGB color as a **vector**.

```html
<div id="pc" data-rgb="255,140,0">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@82ebbdaa1918c79b2293e275f5e67635dcb0e2d2/pixel-lab/widgets/color-vector.js" onerror="document.getElementById('pc').textContent='This app blocked the widget.'"></script>
```

For example, the vector representing orange contains a large amount of red, some green, and no blue. By changing the individual entries of this vector, we can control how much each channel contributes to the resulting color.

Tutor note — Offer Explore shades of gray: compare black, gray and white (equal RGB entries). Let the learner use the color picker, edit entries or select presets.

## 1.3 · Images as grids of vectors

A digital image is made up of a rectangular grid of tiny color elements called pixels. Since each pixel has its own RGB color, we can represent an entire image as a grid of vectors.

Select a pixel in the image below to take a closer look at its color vector and those of its neighbors.

```html
<div id="pi" data-pixel="50,23">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@82ebbdaa1918c79b2293e275f5e67635dcb0e2d2/pixel-lab/widgets/pixel-inspector.js" onerror="document.getElementById('pi').textContent='This app blocked the widget.'"></script>
```

Notice how the RGB values vary across different regions of the image. These differences in color are what give the image its visible features, from the outline of the arch to the shadows and textures within the rock.

Tutor note — Optional exploration: Compare sunlight and shadow. Use (50, 23), [233, 137, 76], and (55, 24), [73, 45, 65]. The decreases in red, green and blue are 160, 92 and 11 respectively. If asking which channel changes most, wait before revealing the differences. Do not introduce edge detection.

## 1.4 · Filters as transformations

Now that we have a mathematical representation of an image, let's return to the question of how we can change its appearance.

One way to design an image filter is to define a rule that takes an RGB vector as input and produces a new RGB vector as output. By applying the same rule to every pixel in the image, we produce a filtered image.

```html
<div id="pf" data-pixel="50,17" data-show-vectors="true">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@82ebbdaa1918c79b2293e275f5e67635dcb0e2d2/pixel-lab/widgets/filter-view.js" onerror="document.getElementById('pf').textContent='This app blocked the widget.'"></script>
```

Select different pixels in the original image and compare their input and output vectors. Although the same rule is applied to every pixel, it produces different results depending on the original color.

We can think of designing this kind of image filter as designing a **transformation** that maps one color vector to another. Over the next few lessons, we'll develop the mathematical tools to express these transformations ourselves.

### Check your understanding

The highlighted pixels below come from different parts of the Arches image. We've applied our filter to Pixel A. What can we conclude about the filtered color of Pixel B?

```html
<div id="sic">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@fecbd724d9315e506faa7e4adb64404e95ec88a0/pixel-lab/widgets/same-input-check.js" onerror="document.getElementById('sic').textContent='This app blocked the widget.'"></script>
```

Tutor note — This check tests one property: a pointwise filter depends only on the input color, not on its position or neighbors. Both pixels are [233, 137, 76], A at (73, 24) and B at (15, 37), so B must also become [76, 61, 46]. Do not ask the learner to work out the formula. If asked for a hint: what information does the rule receive when it transforms one pixel? If the widget can't render, describe the two pixels and offer the three choices in chat: B must have the same output color as A; it may differ because its neighbors are different; we can't tell without the formula.

Tutor note — Optional exploration: select the sky at (49, 17), where [233, 175, 133] becomes [133, 106, 80]. The demonstration rule is [R, G, B] → [B, round(0.8B), round(0.6B)]; explain only if the learner asks. Offer Continue to Lesson 2. On Continue, read the whole next lesson at https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/lessons/lesson-2.md and follow its instructions.
