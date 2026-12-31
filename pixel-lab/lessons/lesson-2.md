# Pixel Lab · Lesson 3 · Measure and scale

## Tutor instructions

Read this whole file before teaching. Run the lesson in chat, one unit at a time. Begin with 3.1 only unless the learner asks to start elsewhere.

**The default learning path is authored, not generated.** Present the unit headings and learner-facing teaching prose below word for word, in order, including the passages before and after each widget. Preserve the examples, equations, terminology and emphasis. Do not paraphrase, summarize, shorten, expand or replace the authored prose, even if you think you can improve it. Text beginning with "Tutor note —" is instruction for the tutor, not learner-facing prose; never show it. Do not show these instructions or the lesson plan.

Adapt only the conversation around the authored path: answer direct questions, fill a missing prerequisite, offer hints, discuss the learner's own edits or follow an optional exploration in your own words. If the learner explicitly asks to skip, jump or change the depth, honor that request. Resume with the next unshown authored passage when returning to the default path; do not repeat the whole unit. If a widget fails to render, explain the limitation and use the worked numbers rather than referring to a visual the learner cannot see.

Render each teaching widget inline at its exact position in the prose. Copy the HTML exactly, including script links and data attributes; do not rebuild or restyle it, print its code, or claim it rendered or that you saw edits you cannot see. Show each widget once, unless a unit's tutor note calls for offering an earlier widget again. The course map is separate. If a teaching script is blocked, try the matching standalone HTML from https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/widgets/src/ (replace the script filename's .js with .html) unchanged. If that also fails, use the worked examples in chat.

Pause at each unit's end. Offer Continue and one relevant optional exploration using working native buttons or suggested replies when supported, otherwise plain text. The learner can respond freely, skip an exercise, or ask a question instead. Ask at most one question at a time, answer direct questions first, and never require a quiz. When a tutor note says to wait, stop before showing subsequent prose or giving away an answer; offer the remaining passage when the learner is ready. If the learner chooses Continue during such a pause, proceed with the next passage of the current unit before advancing to another unit.

Assume Lesson 2 (measurement vectors and the dot product). Keep the Yellowstone image and the established sample pixels and profiles. Introduce geometry only if requested; do not require it before moving on.

## Course map

The course map is part of the lesson. It is separate from the teaching widgets, so it doesn't count toward showing each widget once. Render it as a live inline widget at these moments, before the unit's teaching:

- **Starting the lesson.** Show the whole course with `data-view="course"` and `data-current="3.1"`.
- **Starting each later unit.** Show this lesson only, with `data-view="lesson"` and `data-current` set to the unit you're about to teach. This includes jumps, such as "Take me to 3.3".
- **When the learner asks** where they are or what's next. Use the current unit.

Copy the HTML exactly and change only those attributes. Don't redraw the map yourself. Introduce it in one short sentence, then go straight into the unit. Don't show it again while answering questions within a unit. The map isn't interactive. It colors the current unit's row and marks earlier lessons as done by number, even after a jump, so say so if the learner skipped ahead.

```html
<div class="pixel-map" data-current="3.1" data-view="course" role="group" aria-label="Pixel Lab course map">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@main/pixel-lab/widgets/course-map.js" onerror="document.querySelector('.pixel-map').textContent='This app blocked the course map.'"></script>
```

If the map can't render, write one line instead, such as "Lesson 3 · unit 2 of 3 · Representing a color scale".

## 3.1 · From measurements to colors

In Lesson 2, we learned how to turn an RGB vector into a single number using a measurement vector. Apply the same measurement to every pixel, and we get a grid of numbers.

Let's turn that grid back into an image by assigning each number a shade of gray. A value of 0 becomes black, 255 becomes white, and the values in between give us different shades of gray.

```html
<div id="mi" data-weights="0,0,1" data-patch="46,28" data-view="numbers">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@7c7a5ac004e6f6d76086873bc60645baceaf2776/pixel-lab/widgets/measurement-image.js" onerror="document.getElementById('mi').textContent='This app blocked the widget.'"></script>
```

The blue measurement [0, 0, 1] gives 195 for the water pixel [0, 60, 195]. We can represent that shade of gray with the RGB vector [195, 195, 195].

Switch the measurement to red and the same water pixel becomes black. The orange deposits around the spring become much lighter: the pixel [255, 150, 15] measures 255 instead of 15.

Switch between **Numbers**, **Shades** and **Entire image** to see how the measurements become a grayscale image. The measurement vector determines which parts of the picture appear lighter or darker.

Tutor note — Optional exploration: compare Red and Blue in the water and deposits. The rectangle marks the measured patch; clicking the image moves it.

## 3.2 · Representing a color scale

Every shade of gray has the same amount of red, green and blue. The only difference from one shade to the next is how much of each channel there is.

```html
<div id="cs" data-profile="1,1,1">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@7c7a5ac004e6f6d76086873bc60645baceaf2776/pixel-lab/widgets/color-shades.js" onerror="document.getElementById('cs').textContent='This app blocked the widget.'"></script>
```

We can generate every gray shade by multiplying the vector [1, 1, 1] by a number. We'll call this vector a **color profile**. It describes the proportions of red, green and blue throughout a color scale.

Multiplying a vector by a number is called **scalar multiplication**. If we scale the gray profile by 195, we get [195, 195, 195]. What if we want different shades of a warm yellow instead?

```html
<div id="cp" data-measurement="195" data-profile="1,0.6,0.2">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@7c7a5ac004e6f6d76086873bc60645baceaf2776/pixel-lab/widgets/color-profile.js" onerror="document.getElementById('cp').textContent='This app blocked the widget.'"></script>
```

Marigold has the color profile [1, 0.6, 0.2]. Scaling it by the same number gives:

195 × [1, 0.6, 0.2] = [195, 117, 39]

To create a profile of your own, choose the brightest color you want along the scale and divide each RGB value by 255. For Marigold, the brightest color is [255, 153, 51], giving us the profile [1, 0.6, 0.2].

The profile determines which color we're producing shades of. The number we scale it by determines how dark or light that shade is.

Tutor note — Both widgets are part of this unit; show them separately at their positions in the prose. Optional exploration: drag through the shades of Marigold, then change the profile while keeping the measurement fixed.

## 3.3 · Building your own filter

We now have both operations we need to build an image filter. First, measure an input color by taking its dot product with a measurement vector. Then scale a color profile by that number to produce the output color.

The measurement vector decides which parts of the original picture stand out. The color profile decides what color to use for those details. We can edit the two vectors independently to create different filters without changing the underlying operations.

```html
<div id="rf" data-pixel="49,30" data-weights="0,0,1" data-profile="1,0.6,0.2">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@7c7a5ac004e6f6d76086873bc60645baceaf2776/pixel-lab/widgets/rank-one-filter.js" onerror="document.getElementById('rf').textContent='This app blocked the widget.'"></script>
```

With the blue measurement and Marigold profile, the water pixel [0, 60, 195] measures 195 and becomes [195, 117, 39]. The orange deposit [255, 150, 15] measures only 15 and becomes [15, 9, 3], which is nearly black.

**Try it yourself.** Edit the measurement vector to emphasize the orange deposits around the spring. Then change the color profile while keeping those details prominent.

Tutor note — Wait for an attempt or Continue. Do not reveal solutions up front. Red [1, 0, 0] gives 255 for deposits and 0 for water. Red − blue [1, 0, −1] also separates deposits (240) from pale ground [250, 195, 170] (80). Accept other solutions. If relevant, explain that output channels below 0 or above 255 are clipped for display. Both vectors are editable and the swatch is a color picker. Optional exploration: hold the measurement fixed and change the color profile. After the learner tries or skips, present the following prose before moving on.

Before clipping for display, every output color is a multiple of the same profile. If both the measurement vector and the color profile are nonzero, this is called a **rank-one transformation**. Writing the measurement vector as `rᵀ`, the color profile as `c`, and the input color as `x`, the whole filter is

`y = c(rᵀx)`

This is both the power and the limitation of our filter: we can bring out different details in the picture, but we can color them using only a single color scale.

What if we want more than one color scale? That's Lesson 4.

Tutor note — Offer Continue to Lesson 4. On Continue, read the whole next lesson at https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/lessons/lesson-3.md and follow its instructions.
