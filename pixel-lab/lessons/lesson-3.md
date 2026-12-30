# Pixel Lab · Lesson 4 · Measure, scale and add

## Tutor instructions

Run the whole lesson in chat, one unit at a time. Begin with 4.1 only. Include the teaching prose around each widget. Use the passages below as the default narration, adapting to the learner's words and questions. Never show these instructions or dump the lesson plan. Assume familiarity with RGB, measurement vectors and color profiles. Briefly fill gaps when they arise.

Give the learner a concrete goal before asking them to manipulate numbers. Connect each operation to what it lets them change in the picture. Keep the same Yellowstone image, orange and blue profiles and sample pixels throughout. Use one teaching widget per unit, once. The course map described below is separate and doesn't count toward that limit. Copy its HTML exactly into a live rendering surface. Don't print the code. If a script is blocked, use the matching standalone HTML at https://raw.githubusercontent.com/jzhang621/interactive-lessons/widget-test/pixel-lab/widgets/src/ followed by its script filename with .html in place of .js. If that also fails, say so briefly and use the worked numbers in chat. Never claim a widget rendered or that you saw an edit you cannot see.

Pause after each unit. Offer Continue and optionally one relevant exploration via native suggested replies when supported, otherwise plain text. Accept free responses. Ask at most one question at a time. Answer direct questions first, then resume. No required quiz. In 4.6 let the learner try each challenge separately. Finish by helping them explain a visible change in terms of an entry, column or row.

## Course map

The course map is part of the lesson. Render it as a live inline widget at these moments, before the unit's heading and prose:

- **Starting the lesson.** Show the whole course with `data-view="course"` and `data-current="4.1"`.
- **Starting each later unit.** Show this lesson only, with `data-view="lesson"` and `data-current` set to the unit you're about to teach. This includes jumps, such as "Take me to 4.4".
- **Finishing 4.6.** Show the whole course with `data-current="4.6"` and `data-finished="true"`.
- **When the learner asks** where they are or what's next. Use the current unit.

Copy the HTML exactly and change only those attributes. Don't redraw the map yourself. Introduce it in one short sentence, then go straight into the unit. Don't show it again while answering questions within a unit. The map isn't interactive. It colors the current unit's row and marks earlier lessons as done by number, even after a jump, so say so if the learner skipped ahead.

```html
<div class="pixel-map" data-current="4.1" data-view="course" role="group" aria-label="Pixel Lab course map">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@widget-test/pixel-lab/widgets/course-map.js" onerror="document.querySelector('.pixel-map').textContent='This app blocked the course map.'"></script>
```

If the map can't render, write one line instead, such as "Lesson 4 · unit 2 of 6 · Adding colors".

## 4.1 · Combining filters

In Lesson 3 we could bring out different details in a picture, but every pixel ended up somewhere on a single color scale. Let's give the deposits around Yellowstone’s spring an orange glow and keep the water blue.

We already know how to make each effect on its own. One filter uses the amount of red in each pixel to choose a shade of orange. The other uses the amount of blue to choose a shade of blue. Both start with the original image.

```html
<div id="lab31" role="group" aria-label="Combining filters">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@723d6a400651b2c891cffbd6de7997ca564fc5bb/pixel-lab/widgets/combining-filters.js" onerror="document.getElementById('lab31').textContent='This app blocked the widget.'"></script>
```

Look at the center of the spring. It’s nearly black in the orange image, so the blue filter supplies most of the color there. Around the rim, the orange filter does most of the work. We get the bottom image by adding the two colors at each pixel.

Next, let's look at a spot where both filters contribute.

## 4.2 · Adding colors

Tutor note — First show the course map with `data-current="4.2"` and `data-view="lesson"`.

Take a pixel from the pale ground. Its RGB values are [250, 195, 170]. Follow that same pixel down both sides.

```html
<div id="lab32" role="group" aria-label="Adding colors">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@86688003d86d8e114de2bc7de7ec65b554a2eef7/pixel-lab/widgets/adding-colors.js" onerror="document.getElementById('lab32').textContent='This app blocked the widget.'"></script>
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
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@62f37e82bb3cad4a4eade65ad9fe7f4bd3afb0ec/pixel-lab/widgets/color-palette.js" onerror="document.getElementById('lab33').textContent='This app blocked the widget.'"></script>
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
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@62f37e82bb3cad4a4eade65ad9fe7f4bd3afb0ec/pixel-lab/widgets/filter-columns.js" onerror="document.getElementById('pack34').textContent='This app blocked the widget.'"></script>
```

Compare the blue profile at the top with the third column below. For pale ground, the blue input is 170. Multiplying that column by 170 gives [0, 68, 170], exactly the contribution we calculated earlier.

Scaling each column by its corresponding input and adding the results is **matrix-vector multiplication**. The bottom line records the entire calculation in one expression.

Select the green column. What would happen if we changed only the amount of green in the original pixel?

## 4.5 · Reading the rows

Tutor note — First show the course map with `data-current="4.5"` and `data-view="lesson"`.

A column tells us what one input contributes. Suppose we want to know where all 218 units of green in our output came from. We can read across the green output row.

```html
<div id="readfilter" role="group" aria-label="Reading output rows">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@62f37e82bb3cad4a4eade65ad9fe7f4bd3afb0ec/pixel-lab/widgets/filter-rows.js" onerror="document.getElementById('readfilter').textContent='This app blocked the widget.'"></script>
```

The row [0.6, 0, 0.4] is a familiar measurement vector. Its dot product with the input gives 0.6 × 250 + 0 × 195 + 0.4 × 170 = 218. Our filter builds green entirely from the red and blue inputs.

Try **Red out**. How does the filter decide how much red to put in the final pixel?

## 4.6 · Build your own filter

Tutor note — First show the course map with `data-current="4.6"` and `data-view="lesson"`.

We can now program our image filter by editing the entries of a matrix. The column tells us which input we’re using. The row tells us which output we’re changing.

Select a column below. The large image shows the whole filter. Under it, the highlighted image shows what that column contributes, alongside what the other two supply together.

```html
<div id="lab36" role="group" aria-label="Contribution and combined output">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@3bc3cc3a4511e3e493e7d93221ba0b7dd952bc33/pixel-lab/widgets/matrix-lab.js" onerror="document.getElementById('lab36').textContent='This app blocked the widget.'"></script>
```

**Try it yourself.** Our filter ignores the green input entirely. Can you use it to bring some green back into the trees surrounding the spring?

Tutor note — Wait. If needed, suggest selecting Green and changing the middle entry from 0 to 0.3. Compare the two thumbnails. Only the selected contribution changes. For pale ground this adds 58.5 to 218. The display caps channels at 255 after summing. Explain clipping only if relevant. The same rule affects other green-containing pixels too.

After the first attempt, offer this second experiment in a new turn.

**Reset the filter.** Can you give the water a purple tint while keeping the deposits orange?

Tutor note — If stuck, ask which input is strong in the water and weak in the deposits. Try changing the top entry of the blue column from 0 to 0.5. Water gains 97.5 red before rounding, while the deposits gain only 7.5 before clipping. Invite the learner to explain why one edit affects the two regions differently. Other solutions are welcome.
