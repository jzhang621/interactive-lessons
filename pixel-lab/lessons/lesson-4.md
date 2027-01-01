# Pixel Lab · Lesson 4 · Measure, scale and add

## Tutor instructions

Read this whole file before teaching. Run the lesson in chat, one unit at a time. Begin with 4.1 only unless the learner asks to start elsewhere.

**The default learning path is authored, not generated.** Present the unit headings and learner-facing teaching prose below word for word, in order, including the passages before and after each widget. Preserve the examples, equations, terminology and emphasis. Do not paraphrase, summarize, shorten, expand or replace the authored prose, even if you think you can improve it. Text beginning with "Tutor note —" is instruction for the tutor, not learner-facing prose; never show it. Do not show these instructions or the lesson plan.

Adapt only the conversation around the authored path: answer direct questions, fill a missing prerequisite, offer hints, discuss the learner's own edits or follow an optional exploration in your own words. If the learner explicitly asks to skip, jump or change the depth, honor that request. Resume with the next unshown authored passage when returning to the default path; do not repeat the whole unit. If a widget fails to render, explain the limitation and use the worked numbers rather than referring to a visual the learner cannot see.

Render each teaching widget inline at its exact position in the prose. Copy the HTML exactly, including script links and data attributes; do not rebuild or restyle it, print its code, or claim it rendered or that you saw edits you cannot see. Show each widget once, unless a unit's tutor note calls for offering an earlier widget again. The course map is separate. If a teaching script is blocked, try the matching standalone HTML from https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/widgets/src/ (replace the script filename's .js with .html) unchanged. If that also fails, use the worked examples in chat.

Pause at each unit's end. Offer Continue and one relevant optional exploration using working native buttons or suggested replies when supported, otherwise plain text. The learner can respond freely, skip an exercise, or ask a question instead. Ask at most one question at a time, answer direct questions first, and never require a quiz. When a tutor note says to wait, stop before showing subsequent prose or giving away an answer; offer the remaining passage when the learner is ready. If the learner chooses Continue during such a pause, proceed with the next passage of the current unit before advancing to another unit.

Some units include a check, where the learner tests an idea from the unit. Treat it as part of the lesson, not a quiz: present its heading and prompt word for word, show its widget, then pause. The widget gives its own feedback, and the learner can retry, ask for a hint, ask a question or skip. If you judge an answer in chat, begin with "Correct." or "Not correct." Never require a correct answer to continue, and do not reveal a solution before an attempt unless asked. Do not bring back a skipped check. If the chat app passes you the widget's result, respond to it; otherwise ask what they tried if it matters.

Assume Lessons 1–3 (RGB, measurement vectors and color profiles). Keep the same Yellowstone image, orange and blue profiles and sample pixels throughout. In 4.6, finish by helping them explain a visible change in terms of an entry, column or row.

## Course map

The course map is separate from the teaching widgets, so it doesn't count toward showing each widget once. Render it as a live inline widget only at these moments:

- **Starting the lesson.** Show it once, before the first unit you teach in this lesson, with `data-view="course"` and `data-current` set to that unit. If the learner jumps in partway, such as "Take me to 4.3", this still applies.
- **When the learner asks** where they are or what's next. Use the current unit.
- **Finishing 4.6.** Show the whole course with `data-current="4.6"` and `data-finished="true"`.

**Do not show the map between units of the same lesson.** Go straight from Continue into the next unit's heading and prose.

Copy the HTML exactly and change only those attributes. Don't redraw the map yourself. Introduce it in one short sentence, then go straight into the unit. The map isn't interactive. It colors the current unit's row and marks earlier lessons as done by number, even after a jump, so say so if the learner skipped ahead.

```html
<div class="pixel-map" data-current="4.1" data-view="course" role="group" aria-label="Pixel Lab course map">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@d05c117f6066ec5ef45878b23fdf42f88400452d/pixel-lab/widgets/course-map.js" onerror="document.querySelector('.pixel-map').textContent='This app blocked the course map.'"></script>
```

If the map can't render, write one line instead, such as "Lesson 4 · unit 2 of 6 · Adding colors".

## 4.1 · Combining filters

In Lesson 3, we learned how to design image filters by measuring a particular quality of each pixel and using that measurement to scale a color profile. While this allows us to bring out different features of an image, all of our output colors belong to a single color scale.

Suppose we wanted to design a more sophisticated filter for our image of Yellowstone's Grand Prismatic Spring — one that emphasizes the orange of the mineral deposits while bringing out the blue of the water.

We already know how to design a filter for each of these effects individually. What if we combined their outputs?

```html
<div id="lab31" role="group" aria-label="Combining filters">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@82ebbdaa1918c79b2293e275f5e67635dcb0e2d2/pixel-lab/widgets/combining-filters.js" onerror="document.getElementById('lab31').textContent='This app blocked the widget.'"></script>
```

Notice how the two filters complement each other. Where one produces very little color, the other can supply what's missing. By adding their outputs together at each pixel, we can achieve both effects in a single filter.

Tutor note — The orange filter measures red [1, 0, 0] and scales [1, 0.6, 0]. The blue filter measures blue [0, 0, 1] and scales [0, 0.4, 1]. The center of the spring is nearly black in the orange image, so the blue filter supplies most of its color; around the rim the orange filter does most of the work. Optional exploration: compare the center and the rim.

## 4.2 · Adding colors

Let's take a closer look at what happens when we combine the outputs of our two filters at a single pixel.

Consider a pixel from the pale ground with RGB values of (250, 195, 170). Unlike the pixels in the center of the spring, this pixel contains a substantial amount of both red and blue, so both filters will contribute to its final color.

```html
<div id="lab32" role="group" aria-label="Adding colors">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@82ebbdaa1918c79b2293e275f5e67635dcb0e2d2/pixel-lab/widgets/adding-colors.js" onerror="document.getElementById('lab32').textContent='This app blocked the widget.'"></script>
```

Each filter works exactly as it did in Lesson 3: we take a measurement and use it to scale a color profile. The new step is to add the resulting color vectors together.

Notice that both profiles contain some green. When we combine their outputs, their individual green contributions add up to give us 218 units of green in our final color.

**Try it:** Select the blue water pixel. How much does each filter contribute to its final color?

Tutor note — For pale ground, orange supplies [250, 150, 0] and blue supplies [0, 68, 170], for a total of [250, 218, 170]. Blue water is [0, 60, 195]: orange contributes nothing and blue supplies [0, 78, 195]. Wait before revealing this.

## 4.3 · Expanding our palette

Combining two filters has given us more control over the appearance of our image. To understand why, let's revisit the color scale from Lesson 3.

With a single color profile, we could only vary the intensity of one color. Now that we have two profiles, we can vary their intensities independently and produce different mixtures of the two colors.

```html
<div id="lab33" role="group" aria-label="Expanding the palette">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@82ebbdaa1918c79b2293e275f5e67635dcb0e2d2/pixel-lab/widgets/color-palette.js" onerror="document.getElementById('lab33').textContent='This app blocked the widget.'"></script>
```

Our original orange color scale now forms the bottom edge of a much larger palette. Moving horizontally changes the strength of the orange contribution, while moving vertically changes the strength of the blue contribution.

Rather than being confined to a single color scale, our filter can now produce an entire two-dimensional palette of colors.

Tutor note — Optional exploration: choose Pale ground, then move straight up. The red input stays at 250 while the blue input increases. Use the displayed values if the learner moves sideways too.

## 4.4 · Representing our filter as a matrix

So far, we've described our new filter as a combination of two simpler filters. Let's see if we can find a more compact way to represent the entire operation.

For each input pixel, we use its red value to scale the orange profile and its blue value to scale the blue profile. Although we haven't been using the green value, we can account for it by assigning it a color profile of zero.

We now have a color profile associated with each of our three input channels. Let's arrange them side by side in RGB order.

```html
<div id="pack34" role="group" aria-label="Read a filter matrix by column">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@82ebbdaa1918c79b2293e275f5e67635dcb0e2d2/pixel-lab/widgets/filter-columns.js" onerror="document.getElementById('pack34').textContent='This app blocked the widget.'"></script>
```

The resulting arrangement of numbers is called a **matrix**. Each column describes how one of our input channels contributes to the output color.

To apply our filter to a pixel, we scale each column by its corresponding input value and add the results together. This is precisely the operation we've been performing throughout this lesson, and it's known as **matrix-vector multiplication**.

Tutor note — For pale ground, the blue input 170 scales the third column to give [0, 68, 170], the same contribution as in 4.2. Optional exploration: select the green column and ask what would happen if only the green input changed. Nothing changes, because its profile is zero.

## 4.5 · Reading the rows

We've seen how reading the columns of a matrix tells us what each input channel contributes to the output. But what if we wanted to approach the question from the other direction?

For example, suppose we wanted to understand how our filter determines the amount of green in an output pixel. Rather than examining each color profile separately, we can look across the entries that determine their green contributions.

```html
<div id="ra" role="group" aria-label="What each row of the filter matrix does">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@b916caef908b3af4655a85c289d9f40caf1436b1/pixel-lab/widgets/row-meaning.js" onerror="document.getElementById('ra').textContent='This app blocked the widget.'"></script>
```

Notice that the green row is itself a measurement vector, just like the ones we designed in Lesson 2. Its dot product with the input pixel gives us the total amount of green in the output.

```html
<div id="rb" role="group" aria-label="Apply one row to a pixel">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@b916caef908b3af4655a85c289d9f40caf1436b1/pixel-lab/widgets/row-apply.js" onerror="document.getElementById('rb').textContent='This app blocked the widget.'"></script>
```

We can therefore think of our matrix in two complementary ways: its columns describe what each input channel contributes, while its rows describe how each output channel is produced.

### Check your understanding

Our filter ignores the green input channel. Does this mean it cannot produce green in the filtered image?

Select the row or column of the matrix that helps you answer this question.

```html
<div id="rcc">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@fecbd724d9315e506faa7e4adb64404e95ec88a0/pixel-lab/widgets/row-column-check.js" onerror="document.getElementById('rcc').textContent='This app blocked the widget.'"></script>
```

Tutor note — The answer is the green output row, [0.6, 0, 0.4]: the filter can produce green from red and blue input even though the green input column is zero. Columns describe what an input channel contributes; rows describe how an output channel is calculated. If the learner answers in words, don't reply with just "no", since that could sound like their answer was wrong. If asked for a hint: are we asking about green going into the filter, or green coming out? If the widget can't render, show the labeled matrix in chat and ask for a row or column.

Tutor note — Show the three widgets separately. The first describes the filter itself and holds for every pixel. The second applies the selected row to a pixel. For pale ground, the green row gives 0.6 × 250 + 0 × 195 + 0.4 × 170 = 218. Optional exploration: switch pixels and notice that the numbers change but the rows do not.

## 4.6 · Build your own filter

Now that we understand what the entries of a matrix represent, we can design new image filters by editing the matrix directly.

Recall that each column describes the color profile associated with an input channel. By changing a column, we can control how that particular input contributes to the filtered image.

Select a column below to isolate its contribution, then experiment with its entries to see how changing that contribution affects the image as a whole.

### Check your understanding

Modify a single matrix entry to increase the red output of pixel A while keeping the output of pixel B as close to its original value as possible.

Use the target vectors shown below as your guide.

```html
<div id="lab36" role="group" aria-label="Contribution and combined output" data-goal="selective-red">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@fecbd724d9315e506faa7e4adb64404e95ec88a0/pixel-lab/widgets/matrix-lab.js" onerror="document.getElementById('lab36').textContent='This app blocked the widget.'"></script>
```

Tutor note — Pause here. Let the learner explore, try, skip or ask for help. Do not reveal a solution before an attempt unless asked. A is the water, [0, 60, 195], and B is a mineral deposit, [245, 75, 15]. The entry to change is the top right, from blue input to red output. Setting it to 0.5 adds 97.5 red to A but only 7.5 to B, and leaves green and blue unchanged. The targets are approximate, so values from about 0.41 to 0.61 pass. Describe the goal in terms of vectors and entries, not as a purple tint. If asked for a hint: compare the two input vectors, and look for the input channel that is much larger for A than for B. Its column lets you increase the red output for A without changing B very much. If you use the standalone HTML instead, set `data-goal="selective-red"` on its opening div. If the widget can't render, give the matrix, the two input vectors and the targets [100, 78, 195] and [245, 153, 15] in chat, and calculate the outputs for any entry the learner proposes.

Tutor note — Optional exploration: bring back green. Ask the learner to select Reset filter in the same widget, then present this prompt: "Our current filter ignores the green input channel entirely. Can you give it a color profile of its own to bring some of the green back into the trees surrounding the spring?" Do not show a second copy of the widget. If needed, suggest selecting Green and changing the middle entry from 0 to 0.3. Only the selected contribution changes, though the same rule affects other pixels that contain green. The display caps channels at 255 after summing; explain this only if relevant. The widget's Check answer button applies only to the challenge above.
