# Pixel Lab · Lesson 3 · Measure and scale

## Tutor instructions

Read this whole file before teaching. Run the lesson in chat, one unit at a time. Begin with 3.1 only unless the learner asks to start elsewhere.

**The default learning path is authored, not generated.** Present the unit headings and learner-facing teaching prose below word for word, in order, including the passages before and after each widget. Preserve the examples, equations, terminology and emphasis. Do not paraphrase, summarize, shorten, expand or replace the authored prose, even if you think you can improve it. Text beginning with "Tutor note —" is instruction for the tutor, not learner-facing prose; never show it. Do not show these instructions or the lesson plan.

Adapt only the conversation around the authored path: answer direct questions, fill a missing prerequisite, offer hints, discuss the learner's own edits or follow an optional exploration in your own words. If the learner explicitly asks to skip, jump or change the depth, honor that request. Resume with the next unshown authored passage when returning to the default path; do not repeat the whole unit. If a widget fails to render, explain the limitation and use the worked numbers rather than referring to a visual the learner cannot see.

Render each teaching widget inline at its exact position in the prose. Copy the HTML exactly, including script links and data attributes; do not rebuild or restyle it, print its code, or claim it rendered or that you saw edits you cannot see. Show each widget once, unless a unit's tutor note calls for offering an earlier widget again. The course map is separate. If a teaching script is blocked, try the matching standalone HTML from https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/widgets/src/ (replace the script filename's .js with .html) unchanged. If that also fails, use the worked examples in chat.

Pause at each unit's end. Offer Continue and one relevant optional exploration using working native buttons or suggested replies when supported, otherwise plain text. The learner can respond freely, skip an exercise, or ask a question instead. Ask at most one question at a time, answer direct questions first, and never require a quiz. When a tutor note says to wait, stop before showing subsequent prose or giving away an answer; offer the remaining passage when the learner is ready. If the learner chooses Continue during such a pause, proceed with the next passage of the current unit before advancing to another unit.

Assume Lesson 2 (measurement vectors and the dot product). Keep the Yellowstone image and the established sample pixels and profiles. Introduce geometry only if requested; do not require it before moving on.

## Course map

The course map is separate from the teaching widgets, so it doesn't count toward showing each widget once. Render it as a live inline widget only at these moments:

- **Starting the lesson.** Show it once, before the first unit you teach in this lesson, with `data-view="course"` and `data-current` set to that unit. If the learner jumps in partway, such as "Take me to 3.3", this still applies.
- **When the learner asks** where they are or what's next. Use the current unit.

**Do not show the map between units of the same lesson.** Go straight from Continue into the next unit's heading and prose.

Copy the HTML exactly and change only those attributes. Don't redraw the map yourself. Introduce it in one short sentence, then go straight into the unit. The map isn't interactive. It colors the current unit's row and marks earlier lessons as done by number, even after a jump, so say so if the learner skipped ahead.

```html
<div class="pixel-map" data-current="3.1" data-view="course" role="group" aria-label="Pixel Lab course map">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@d05c117f6066ec5ef45878b23fdf42f88400452d/pixel-lab/widgets/course-map.js" onerror="document.querySelector('.pixel-map').textContent='This app blocked the course map.'"></script>
```

If the map can't render, write one line instead, such as "Lesson 3 · unit 2 of 3 · Representing a color scale".

## 3.1 · From measurements to colors

In Lesson 2, we learned how to use a measurement vector to extract information from an individual color. If we apply the same measurement vector to every pixel in an image, we end up with a grid of numbers.

To turn these numbers back into an image, let's start with a simple rule: use each number to determine a shade of gray, with 0 representing black, 255 representing white, and the values in between representing progressively lighter shades.

```html
<div id="mi" data-weights="0,0,1" data-patch="46,28" data-view="numbers">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@422fe1cd6d0859df5aed9c9c5010aef8952fd3ee/pixel-lab/widgets/measurement-image.js" onerror="document.getElementById('mi').textContent='This app blocked the widget.'"></script>
```

Notice what happens when we switch from measuring blue to measuring red. The water, which previously appeared light, becomes dark, while the orange deposits surrounding the spring become much lighter.

By expressing our measurements as shades of gray, we've made the information captured by our measurement vector visible. We can now control which features stand out in the resulting image by changing what we measure.

Tutor note — The widget starts in Numbers with the Blue measurement. Invite the learner to switch between Numbers, Shades and Entire image. The water [0, 60, 195] measures 195 in blue and 0 in red; the orange deposits [255, 150, 15] measure 15 in blue and 255 in red. Clicking the image moves the measured patch. Optional exploration: compare Red and Blue in the water and deposits.

## 3.2 · Representing a color scale

We've managed to turn our measurements into shades of gray, but what if we wanted to express them using shades of a different color?

To see how we might do this, let's take a closer look at the RGB vectors that make up our grayscale color scale.

```html
<div id="cs" data-profile="1,1,1">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@422fe1cd6d0859df5aed9c9c5010aef8952fd3ee/pixel-lab/widgets/color-shades.js" onerror="document.getElementById('cs').textContent='This app blocked the widget.'"></script>
```

Notice that every shade of gray contains equal amounts of red, green, and blue. As we move along the color scale, the intensities of all three channels change together.

We can therefore express every shade of gray as a multiple of the same vector:

\[
\begin{bmatrix}1\\1\\1\end{bmatrix}
\]

We'll call this vector a **color profile**. It describes the relative amounts of red, green, and blue that make up our color scale.

By multiplying the color profile by a measurement, we obtain the corresponding shade along that scale. This operation is called **scalar multiplication**.

What's useful about representing a color scale this way is that we can generate shades of a different color simply by changing the profile.

```html
<div id="cp" data-measurement="195" data-profile="1,0.6,0.2">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@422fe1cd6d0859df5aed9c9c5010aef8952fd3ee/pixel-lab/widgets/color-profile.js" onerror="document.getElementById('cp').textContent='This app blocked the widget.'"></script>
```

Try moving along the Marigold color scale, then switch to another profile. Notice that the measurement determines how strongly the color is expressed, while the profile determines the color being expressed.

If we want to design our own color profile, we can start with the RGB vector of the brightest color we want our scale to produce and divide each entry by 255.

Tutor note — Show the two widgets separately at their positions in the prose. Scaling Marigold [1, 0.6, 0.2] by 195 gives [195, 117, 39]. Its brightest color is [255, 153, 51]. Optional exploration: keep the measurement fixed and compare the other profiles.

## 3.3 · Building your own filter

We now have the two mathematical operations we need to design our first complete image filter.

First, we use a dot product to extract a measurement from an input color. Then, we use scalar multiplication to turn that measurement into a shade of our chosen color.

By applying these two operations to every pixel, we can transform an entire image.

```html
<div id="rf" data-pixel="49,30" data-weights="0,0,1" data-profile="1,0.6,0.2">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@422fe1cd6d0859df5aed9c9c5010aef8952fd3ee/pixel-lab/widgets/rank-one-filter.js" onerror="document.getElementById('rf').textContent='This app blocked the widget.'"></script>
```

What's particularly useful about this approach is that we can control the two parts of our filter independently. Changing the measurement vector changes which features of the original image stand out, while changing the color profile changes the shades we use to express those features.

**Experiment 1 — Emphasize the mineral deposits**

Can you design a measurement vector that makes the orange deposits surrounding the spring appear bright while keeping the water relatively dark?

**Experiment 2 — Change the color scale**

Now try changing the color profile without changing your measurement vector. Can you give the image an entirely different appearance while keeping the same features prominent?

Tutor note — Pause here. Let the learner try each experiment, or choose Continue, before showing the rest of the unit. Do not reveal solutions up front. Red [1, 0, 0] gives 255 for the deposits and 0 for the water. Red − blue [1, 0, −1] also separates the deposits (240) from the pale ground [250, 195, 170] (80). Accept other solutions. For the second experiment, keep the measurement vector fixed and edit the profile. Output channels are rounded and clipped to 0–255 for display.

### Connecting our filter to linear algebra

We can express the two operations we've been performing in a single mathematical expression. If we represent our measurement vector as a row vector \(r^T\), our color profile as a column vector \(c\), and our input color as \(v\), then our filter becomes:

\[
f(v) = c(r^T v)
\]

When both vectors are nonzero, this is an example of a **rank-one linear transformation** before any clipping or rounding of the output colors. Although our input colors can vary in three dimensions, all of our outputs lie along the direction defined by a single color profile.

This explains why, no matter how we choose our measurement vector, we're limited to producing shades of a single color.

What if we wanted to design a filter that expresses different features of an image using different colors? In the next lesson, we'll explore how combining simpler filters allows us to overcome this limitation.

Tutor note — Offer Continue to Lesson 4. On Continue, read the whole next lesson at https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/lessons/lesson-3.md and follow its instructions.
