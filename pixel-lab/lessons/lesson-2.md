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

In the previous lesson, we explored how different measurements allow us to capture different details of an image. We'll now use those measurements to create our first set of image filters.

Let's start with a new image of Grand Prismatic Spring at Yellowstone National Park.

In the widget below, select a measurement vector to apply to each pixel in the highlighted region. Taking the dot product of each color vector with our measurement vector gives us a grid of numbers.

```html
<div id="mi" data-weights="0,0,1" data-patch="46,28" data-view="numbers">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@422fe1cd6d0859df5aed9c9c5010aef8952fd3ee/pixel-lab/widgets/measurement-image.js" onerror="document.getElementById('mi').textContent='This app blocked the widget.'"></script>
```

To make these measurements easier to visualize, we can assign each number a shade of gray, with higher values appearing lighter and lower values appearing darker.

Select **Shades** to apply this color scale to the highlighted region, then **Entire image** to see the result across all the pixels.

In visualizing our measurements, we've created our first grayscale filter!

We can describe this filter in terms of two operations. For each pixel in the original image, we:

1. Take the dot product of the measurement vector and the input color.
2. Map the resulting measurement to a shade of gray using our color scale.

We're already using linear algebra to perform the first operation. Let's see how we can use it to perform the second.

Tutor note — The widget starts in Numbers. Selecting Entire image also shows the two steps for the water pixel. Offer Continue to 3.2 and Compare red and blue. For the exploration, compare the water [0, 60, 195] and orange deposits [255, 150, 15] in the full image. Ask which measurement makes the deposits stand out against the water. The learner can click the original image or use the arrow keys to move the patch.

## 3.2 · Representing a color scale

Notice what happens when we label the shades along our grayscale with their corresponding RGB vectors.

```html
<div id="cs" data-profile="1,1,1">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@422fe1cd6d0859df5aed9c9c5010aef8952fd3ee/pixel-lab/widgets/color-shades.js" onerror="document.getElementById('cs').textContent='This app blocked the widget.'"></script>
```

Each shade contains equal amounts of red, green, and blue. We can therefore generate every shade along this scale by multiplying a single vector [1, 1, 1] by a number.

We'll call this vector a **color profile**. It describes the proportions of red, green, and blue that make up each shade along a color scale.

```html
<div id="gp" data-measurement="195" data-profile="1,1,1">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@422fe1cd6d0859df5aed9c9c5010aef8952fd3ee/pixel-lab/widgets/gray-profile.js" onerror="document.getElementById('gp').textContent='This app blocked the widget.'"></script>
```

Multiplying a vector by a number is called **scalar multiplication**. Here, the number we multiply our color profile by determines how light or dark a shade of gray we produce.

### Beyond grayscale

Gray is just one choice of color scale. We can generate shades of other colors by changing the entries of our color profile.

Take Marigold, for example. To create its color profile, we start with the brightest color we want along the scale and divide each of its RGB values by 255.

\[
\frac{1}{255}\begin{bmatrix}255\\153\\51\end{bmatrix}
=\begin{bmatrix}1\\0.6\\0.2\end{bmatrix}
\]

Try scaling this new profile by the same measurement we used for the water pixel.

```html
<div id="cp" data-measurement="195" data-profile="1,0.6,0.2">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@422fe1cd6d0859df5aed9c9c5010aef8952fd3ee/pixel-lab/widgets/color-profile.js" onerror="document.getElementById('cp').textContent='This app blocked the widget.'"></script>
```

We can now use a measurement to produce a shade of any color we choose. Let's put these two operations together to build a complete filter.

Tutor note — Show all three widgets separately in the order above. Offer Continue to 3.3 and Explore another color scale. For the exploration, keep the measurement fixed at 195 and compare Marigold, Lagoon, and Rose. The water pixel with Blue gives 195. Scaling Marigold by 195 gives [195, 117, 39].

## 3.3 · Building your own filter

### Measure and scale

Our filter is now defined by two vectors. The measurement vector determines what information we extract from an input color, and the color profile determines how we express that information in color.

Let's follow a single water pixel through our Marigold filter.

```html
<div id="mg">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@422fe1cd6d0859df5aed9c9c5010aef8952fd3ee/pixel-lab/widgets/marigold-filter.js" onerror="document.getElementById('mg').textContent='This app blocked the widget.'"></script>
```

Repeat these two operations for every pixel in the image and we have our filter.

### Representing a filter

We've used vectors to represent both of the decisions that go into creating our filter. We can go one step further and represent the entire filter using a single matrix.

Let's give our two vectors names.

\[
\underbrace{\mathbf c=\begin{bmatrix}1\\0.6\\0.2\end{bmatrix}}_{\text{Color profile}}
\qquad
\underbrace{\mathbf r^T=\begin{bmatrix}0&0&1\end{bmatrix}}_{\text{Measurement vector}}
\]

For any input color \(\mathbf x\), we can write our measure and scale operation as

\[
\mathbf y = \mathbf c(\mathbf r^T\mathbf x)
\]

We can regroup these multiplications without changing the result.

\[
\mathbf y = (\mathbf c\mathbf r^T)\mathbf x
\]

This allows us to combine our color profile and measurement vector into a single matrix before processing any of the pixels in our image.

```html
<div id="op" data-measure="Blue">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@422fe1cd6d0859df5aed9c9c5010aef8952fd3ee/pixel-lab/widgets/outer-product.js" onerror="document.getElementById('op').textContent='This app blocked the widget.'"></script>
```

Multiplying a column vector by a row vector in this way is called the **outer product**. The outer product of two nonzero vectors produces a **rank-one matrix**.

We can now apply our filter to any input color by multiplying it by this matrix.

### Building your own filter

We've learned how to describe an entire image filter using just six numbers. Three determine what we measure. The other three determine how we express that measurement in color.

Let's give ourselves the ability to edit all six.

```html
<div id="rf" data-pixel="49,30" data-weights="0,0,1" data-profile="1,0.6,0.2">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@422fe1cd6d0859df5aed9c9c5010aef8952fd3ee/pixel-lab/widgets/rank-one-filter.js" onerror="document.getElementById('rf').textContent='This app blocked the widget.'"></script>
```

**Try it yourself.** Create a filter that emphasizes the orange deposits surrounding the spring. Then change the color profile while keeping those same details prominent.

Tutor note — Pause here. Offer Continue to the limitations and Try another filter. Wait for an attempt or Continue before showing the closing passage. Do not give away the solution. Red [1, 0, 0] gives 255 for deposits and 0 for water. For the optional exploration, ask how to separate deposits from pale ground when both contain a lot of red. Red − blue [1, 0, −1] gives 240 for deposits and 80 for pale ground [250, 195, 170]. Accept other solutions. The picker edits the profile and the matrix disclosure follows both vectors. If relevant, explain that the matrix describes the operation before display clipping and rounding. Each displayed channel is rounded and clipped to 0–255. A zero vector gives a zero matrix of rank 0.

### The limitations of a rank-one filter

You may have noticed something about the filters we've created so far. Regardless of how we choose our six numbers, we're limited to shades of a single color.

```html
<div id="ps">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@422fe1cd6d0859df5aed9c9c5010aef8952fd3ee/pixel-lab/widgets/profile-scales.js" onerror="document.getElementById('ps').textContent='This app blocked the widget.'"></script>
```

This limitation follows directly from how our filter works. Every input color is reduced to a single measurement, which scales a single color profile.

In the next lesson, we'll see how introducing one additional operation allows us to expand the range of colors our filters can produce.

Tutor note — This is the end of Lesson 3. Offer Continue to Lesson 4 and Explore another color profile. On Continue, read the whole next lesson at https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/lessons/lesson-3.md and follow its instructions.
