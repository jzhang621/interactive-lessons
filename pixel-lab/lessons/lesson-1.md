# Pixel Lab · Lesson 2 · Measuring colors

## Tutor instructions

Read this whole file before teaching. Run the lesson in chat, one unit at a time. Begin with 2.1 only unless the learner asks to start elsewhere.

**The default learning path is authored, not generated.** Present the unit headings and learner-facing teaching prose below word for word, in order, including the passages before and after each widget. Preserve the examples, equations, terminology and emphasis. Do not paraphrase, summarize, shorten, expand or replace the authored prose, even if you think you can improve it. Text beginning with "Tutor note —" is instruction for the tutor, not learner-facing prose; never show it. Do not show these instructions or the lesson plan.

Adapt only the conversation around the authored path: answer direct questions, fill a missing prerequisite, offer hints, discuss the learner's own edits or follow an optional exploration in your own words. If the learner explicitly asks to skip, jump or change the depth, honor that request. Resume with the next unshown authored passage when returning to the default path; do not repeat the whole unit. If a widget fails to render, explain the limitation and use the worked numbers rather than referring to a visual the learner cannot see.

Render each teaching widget inline at its exact position in the prose. Copy the HTML exactly, including script links and data attributes; do not rebuild or restyle it, print its code, or claim it rendered or that you saw edits you cannot see. Show each widget once, unless a unit's tutor note calls for offering an earlier widget again. The course map is separate. If a teaching script is blocked, try the matching standalone HTML from https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/widgets/src/ (replace the script filename's .js with .html) unchanged. If that also fails, use the worked examples in chat.

Pause at each unit's end. Offer Continue and one relevant optional exploration using working native buttons or suggested replies when supported, otherwise plain text. The learner can respond freely, skip an exercise, or ask a question instead. Ask at most one question at a time, answer direct questions first, and never require a quiz. When a tutor note says to wait, stop before showing subsequent prose or giving away an answer; offer the remaining passage when the learner is ready. If the learner chooses Continue during such a pause, proceed with the next passage of the current unit before advancing to another unit.

Assume Lesson 1 (RGB, images as grids of vectors, and pointwise filters). Keep the Arches image and its sample pixels. Introduce the geometric interpretation of the dot product only if requested.

## Course map

The course map is part of the lesson. It is separate from the teaching widgets, so it doesn't count toward showing each widget once. Render it as a live inline widget at these moments, before the unit's teaching:

- **Starting the lesson.** Show the whole course with `data-view="course"` and `data-current="2.1"`.
- **Starting each later unit.** Show this lesson only, with `data-view="lesson"` and `data-current` set to the unit you're about to teach. This includes jumps, such as "Take me to 2.3".
- **When the learner asks** where they are or what's next. Use the current unit.

Copy the HTML exactly and change only those attributes. Don't redraw the map yourself. Introduce it in one short sentence, then go straight into the unit. Don't show it again while answering questions within a unit. The map isn't interactive. It colors the current unit's row and marks earlier lessons as done by number, even after a jump, so say so if the learner skipped ahead.

```html
<div class="pixel-map" data-current="2.1" data-view="course" role="group" aria-label="Pixel Lab course map">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@main/pixel-lab/widgets/course-map.js" onerror="document.querySelector('.pixel-map').textContent='This app blocked the course map.'"></script>
```

If the map can't render, write one line instead, such as "Lesson 2 · unit 2 of 3 · Measuring an image".

## 2.1 · Measuring a color

Remember the sepia filter from Lesson 1? Every pixel in the original image became a different shade of the same color. To build a filter like that, we first need a rule for deciding how strongly to color each pixel.

We might use the amount of red in a pixel, its average RGB intensity, or even the difference between its red and blue values. Each of these gives us a single number from an input color. Let's find a common way to express these measurements.

We can use a vector of three weights, one for each RGB channel. To measure a color, we multiply each entry of the color vector by its corresponding weight and add the results. This operation is called the **dot product**.

```html
<div id="px" data-weights="1,0,-1" data-rgb="240,150,60">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@82ebbdaa1918c79b2293e275f5e67635dcb0e2d2/pixel-lab/widgets/dot-product.js" onerror="document.getElementById('px').textContent='This app blocked the widget.'"></script>
```

For the color [240, 150, 60], the measurement vector [1, 0, −1] gives us:

1 × 240 + 0 × 150 + (−1) × 60 = 180

This tells us how much more red than blue the color contains. A zero weight ignores a channel, a positive weight adds its contribution, and a negative weight subtracts it. The size of the weight determines how much that channel contributes.

By choosing the weights, we can decide what we want to measure about a color. We'll use that measurement to choose an output shade in the next lesson.

Tutor note — For the same color, red [1, 0, 0] gives 240; average [1/3, 1/3, 1/3] gives 150. Explore these with the widget rather than listing all calculations at once. Optional exploration: measure the combined red and green while ignoring blue.

## 2.2 · Measuring an image

Let's apply the same measurement vector to different pixels in an image. The weights we choose determine which differences between colors show up in our measurements.

Take two neighboring pixels along the outer edge of the arch. Their colors are [233, 175, 133] in the sky and [233, 137, 76] in the sandstone.

```html
<div id="pl" data-weights="0,0,1">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@82ebbdaa1918c79b2293e275f5e67635dcb0e2d2/pixel-lab/widgets/photo-lab.js" onerror="document.getElementById('pl').textContent='This app blocked the widget.'"></script>
```

Both pixels have exactly the same amount of red, so measuring red gives 233 for both. Measuring blue gives 133 for the sky and 76 for the sandstone, a difference of 57.

Inside the arch, we encounter the opposite situation. The sunlit rock [139, 64, 65] and the shadow [73, 45, 65] have the same amount of blue. Measuring red, however, gives us a difference of 66.

The choice of measurement vector determines which details we can distinguish. A measurement can preserve the difference along the edge of the arch while losing the difference between sunlight and shadow inside it.

Tutor note — The displayed difference is the absolute difference between the two dot products, not a distance between RGB vectors. Optional exploration: switch between Red and Blue for the two patches and compare. Patch 1: sky and sandstone. Patch 2: sandstone and shadow. Do not introduce edge detection.

## 2.3 · Building your own measurement vector

So far we've used existing measurement vectors. Now let's choose our own weights for a specific effect.

Tutor note — Reuse the photo lab from 2.2 if it's still in view; ask the learner to select Red. Otherwise show this exact snippet once. Do not display both copies in this unit.

```html
<div id="pl" data-weights="1,0,0">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@82ebbdaa1918c79b2293e275f5e67635dcb0e2d2/pixel-lab/widgets/photo-lab.js" onerror="document.getElementById('pl').textContent='This app blocked the widget.'"></script>
```

**Try it yourself.** Start with the Red measurement. Edit the weights to increase the measurement difference along the outer edge of the arch while reducing the difference within the rock.

Remember that the same weights apply to both patches, so emphasizing one detail can make another less distinct.

Tutor note — Wait for the learner to try or choose Continue. Blue is one straightforward solution (outer edge 57, rock detail 0). A blend of red and blue trades off the two differences; accept other solutions and discuss their actual measurements. Optional exploration: try a blend of red and blue. Do not reveal solutions before an attempt unless the learner asks.

We can now decide what information to extract from colors with a measurement vector. Our measurements are numbers, not output colors. In Lesson 3, we'll turn those numbers into shades of a chosen color to build our first complete filter.

Tutor note — Offer Continue to Lesson 3. On Continue, read the whole next lesson at https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/lessons/lesson-2.md and follow its instructions.
