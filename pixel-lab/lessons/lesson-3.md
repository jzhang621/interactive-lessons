# Pixel Lab · Lesson 4 · Measure, scale and add

## Tutor instructions

Read this whole file before teaching. Run the lesson in chat, one unit at a time. Begin with 4.1 only unless the learner asks to start elsewhere.

**The default learning path is authored, not generated.** Present the unit headings and learner-facing teaching prose below word for word, in order, including the passages before and after each widget. Preserve the examples, equations, terminology and emphasis. Do not paraphrase, summarize, shorten, expand or replace the authored prose, even if you think you can improve it. Text beginning with "Tutor note —" is instruction for the tutor, not learner-facing prose; never show it. Do not show these instructions or the lesson plan.

Adapt only the conversation around the authored path: answer direct questions, fill a missing prerequisite, offer hints, discuss the learner's own edits or follow an optional exploration in your own words. If the learner explicitly asks to skip, jump or change the depth, honor that request. Resume with the next unshown authored passage when returning to the default path; do not repeat the whole unit. If a widget fails to render, explain the limitation and use the worked numbers rather than referring to a visual the learner cannot see.

Render each teaching widget inline at its exact position in the prose. Copy the HTML exactly, including script links and data attributes; do not rebuild or restyle it, print its code, or claim it rendered or that you saw edits you cannot see. Show each widget once, unless a unit's tutor note calls for offering an earlier widget again. The course map is separate. If a teaching script is blocked, try the matching standalone HTML from https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/widgets/src/ (replace the script filename's .js with .html) unchanged. If that also fails, use the worked examples in chat.

Pause at each unit's end. Offer Continue and one relevant optional exploration using working native buttons or suggested replies when supported, otherwise plain text. The learner can respond freely, skip an exercise, or ask a question instead. Ask at most one question at a time, answer direct questions first, and never require a quiz. When a tutor note says to wait, stop before showing subsequent prose or giving away an answer; offer the remaining passage when the learner is ready. If the learner chooses Continue during such a pause, proceed with the next passage of the current unit before advancing to another unit.

Assume Lessons 1–3 (RGB, measurement vectors and color profiles). Keep the same Yellowstone image, orange and blue profiles and sample pixels throughout. In 4.6 let the learner try each challenge separately; finish by helping them explain a visible change in terms of an entry, column or row.

## Course map

The course map is part of the lesson. Render it as a live inline widget at these moments, before the unit's heading and prose:

- **Starting the lesson.** Show the whole course with `data-view="course"` and `data-current="4.1"`.
- **Starting each later unit.** Show this lesson only, with `data-view="lesson"` and `data-current` set to the unit you're about to teach. This includes jumps, such as "Take me to 4.4".
- **Finishing 4.6.** Show the whole course with `data-current="4.6"` and `data-finished="true"`.
- **When the learner asks** where they are or what's next. Use the current unit.

Copy the HTML exactly and change only those attributes. Don't redraw the map yourself. Introduce it in one short sentence, then go straight into the unit. Don't show it again while answering questions within a unit. The map isn't interactive. It colors the current unit's row and marks earlier lessons as done by number, even after a jump, so say so if the learner skipped ahead.

```html
<div class="pixel-map" data-current="4.1" data-view="course" role="group" aria-label="Pixel Lab course map">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@main/pixel-lab/widgets/course-map.js" onerror="document.querySelector('.pixel-map').textContent='This app blocked the course map.'"></script>
```

If the map can't render, write one line instead, such as "Lesson 4 · unit 2 of 6 · Adding colors".

## 4.1 · Combining filters

In Lesson 3 we could bring out different details in a picture, but every pixel ended up somewhere on a single color scale. Let's give the deposits around Yellowstone’s spring an orange glow and keep the water blue.

We already know how to make each effect on its own. One filter uses the amount of red in each pixel to choose a shade of orange. The other uses the amount of blue to choose a shade of blue. Both start with the original image.

```html
<div id="lab31" role="group" aria-label="Combining filters">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@82ebbdaa1918c79b2293e275f5e67635dcb0e2d2/pixel-lab/widgets/combining-filters.js" onerror="document.getElementById('lab31').textContent='This app blocked the widget.'"></script>
```

Look at the center of the spring. It’s nearly black in the orange image, so the blue filter supplies most of the color there. Around the rim, the orange filter does most of the work. We get the bottom image by adding the two colors at each pixel.

Next, let's look at a spot where both filters contribute.

## 4.2 · Adding colors

Tutor note — First show the course map with `data-current="4.2"` and `data-view="lesson"`.

Take a pixel from the pale ground. Its RGB values are [250, 195, 170]. Follow that same pixel down both sides.

```html
<div id="lab32" role="group" aria-label="Adding colors">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@82ebbdaa1918c79b2293e275f5e67635dcb0e2d2/pixel-lab/widgets/adding-colors.js" onerror="document.getElementById('lab32').textContent='This app blocked the widget.'"></script>
```

The first filter extracts 250 units of red and scales the orange profile to [250, 150, 0]. The second extracts 170 units of blue and scales the blue profile to [0, 68, 170].

We add corresponding entries. Both filters supply green, so we get 150 + 68 = 218 units of green in the final color, [250, 218, 170].

Try **Blue water**. Which filter contributes the entire output there?

Tutor note — The pixel is [0, 60, 195]. Red contributes zero. Blue supplies [0, 78, 195]. Wait before revealing this.

## 4.3 · Expanding the palette

Tutor note — First show the course map with `data-current="4.3"` and `data-view="lesson"`.

Remember the color scale from Lesson 3? Moving along it changed the strength of a single profile. Now we can vary the strengths of two profiles independently.

```html
<div id="lab33" role="group" aria-label="Expanding the palette">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@82ebbdaa1918c79b2293e275f5e67635dcb0e2d2/pixel-lab/widgets/color-palette.js" onerror="document.getElementById('lab33').textContent='This app blocked the widget.'"></script>
```

The old orange scale is still there along the bottom edge. Moving right adds more orange. Moving up adds more blue. Each point in the square is a color we can produce by mixing those two contributions.

Choose **Pale ground**, then move straight up. Which contribution stays the same?

Tutor note — Red stays at 250 if moved vertically from that point. The blue input increases. Use the displayed values if the learner moves sideways too.

## 4.4 · Representing our filter

Tutor note — First show the course map with `data-current="4.4"` and `data-view="lesson"`.

We’ve been using the red and blue entries of each input pixel as scaling factors. What happens to the green entry? Our filter ignores it. We can record that decision by giving green the profile [0, 0, 0].

Now we have one profile for each input channel. Arrange those profiles side by side in RGB order and we have a **matrix**.

```html
<div id="pack34" role="group" aria-label="Read a filter matrix by column">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@82ebbdaa1918c79b2293e275f5e67635dcb0e2d2/pixel-lab/widgets/filter-columns.js" onerror="document.getElementById('pack34').textContent='This app blocked the widget.'"></script>
```

Compare the blue profile at the top with the third column below. For pale ground, the blue input is 170. Multiplying that column by 170 gives [0, 68, 170], exactly the contribution we calculated earlier.

Scaling each column by its corresponding input and adding the results is **matrix-vector multiplication**. The bottom line records the entire calculation in one expression.

Select the green column. What would happen if we changed only the amount of green in the original pixel?

## 4.5 · Reading the rows

Tutor note — First show the course map with `data-current="4.5"` and `data-view="lesson"`.

A column tells us what one input contributes. Suppose we want to know where all 218 units of green in our output came from. We can read across the green output row.

```html
<div id="readfilter" role="group" aria-label="Reading output rows">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@82ebbdaa1918c79b2293e275f5e67635dcb0e2d2/pixel-lab/widgets/filter-rows.js" onerror="document.getElementById('readfilter').textContent='This app blocked the widget.'"></script>
```

The row [0.6, 0, 0.4] is a familiar measurement vector. Its dot product with the input gives 0.6 × 250 + 0 × 195 + 0.4 × 170 = 218. Our filter builds green entirely from the red and blue inputs.

Try **Red out**. How does the filter decide how much red to put in the final pixel?

## 4.6 · Build your own filter

Tutor note — First show the course map with `data-current="4.6"` and `data-view="lesson"`.

We can now program our image filter by editing the entries of a matrix. The column tells us which input we’re using. The row tells us which output we’re changing.

Select a column below. The large image shows the whole filter. Under it, the highlighted image shows what that column contributes, alongside what the other two supply together.

```html
<div id="lab36" role="group" aria-label="Contribution and combined output">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@82ebbdaa1918c79b2293e275f5e67635dcb0e2d2/pixel-lab/widgets/matrix-lab.js" onerror="document.getElementById('lab36').textContent='This app blocked the widget.'"></script>
```

**Try it yourself.** Our filter ignores the green input entirely. Can you use it to bring some green back into the trees surrounding the spring?

Tutor note — Wait. If needed, suggest selecting Green and changing the middle entry from 0 to 0.3. Compare the two thumbnails. Only the selected contribution changes. For pale ground this adds 58.5 to 218. The display caps channels at 255 after summing. Explain clipping only if relevant. The same rule affects other green-containing pixels too.

Tutor note — After the first attempt or if the learner chooses Continue, offer this second experiment in a new turn.

**Reset the filter.** Can you give the water a purple tint while keeping the deposits orange?

Tutor note — If stuck, ask which input is strong in the water and weak in the deposits. Try changing the top entry of the blue column from 0 to 0.5. Water gains 97.5 red before rounding, while the deposits gain only 7.5 before clipping. Invite the learner to explain why one edit affects the two regions differently. Other solutions are welcome.
