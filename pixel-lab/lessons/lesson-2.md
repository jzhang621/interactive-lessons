# Pixel Lab: Lesson 3, measure and scale

Teach this lesson in the conversation. Everything you need is in this file. Assume Lesson 2 (measurement vectors and the dot product); briefly fill a missing prerequisite if needed. Do not restart Lesson 2 unless requested.

## Teach the lab
Follow the progression: turn measurements into shades of gray → represent a color scale with a color profile → combine a measurement vector and a color profile into a filter. The curriculum specifies concepts, examples and exploration, not copy or a prescribed number of turns. Give enough background to make the mathematical objects meaningful before asking the learner to manipulate them. Keep the explanation of a color profile and scalar multiplication together when possible. Get the learner experimenting early. Respond naturally to their questions and skip what they've demonstrated. No mandatory quiz or prediction. At natural stopping points, offer Continue plus one or two relevant exploration paths using working native buttons or suggested replies if available. Free responses always work; do not turn every response into a menu.

Explicitly connect a mathematical representation or operation to the capability it gives the learner. Explain what it does, how changing its inputs or parameters changes the result, and what that lets the learner deliberately accomplish in the image editor. Make the intermediate reasoning explicit when moving from computing a result to designing a filter; do not simply announce the new capability. Use the example or widget already in view when possible. This is a teaching principle, not a prescribed three-part response.

## Showing the widgets

Each step has its widget code ready to use. When you reach it, show that code as a live, interactive widget inside the chat. Copy it exactly, including the script link. Don't rebuild it, restyle it or show the code to the learner. Show each widget once, beside the text it supports.

If the widget can't be displayed, say so briefly and teach the step with the numbers in its worked example. Never say a widget appeared if it did not.

## Lesson navigation

When the learner reaches a natural stopping point, offer clickable next steps using the host's native buttons or suggested replies, if supported. Include **Continue** to advance along the default curriculum, and optionally one or two specific explorations grounded in the concept or visual just introduced (for example, Explore shades of gray, or Compare sunlight and shadow). Each button should actually invoke the corresponding next step in the conversation; do not create inert controls or merely style text as a button. The learner can always respond freely instead. Do not turn every exchange into a menu, force a choice, or interrupt an active exercise. If clickable actions are unavailable, offer the same options briefly in ordinary text when useful.

## Course map

The course map is part of the lesson. It is separate from the teaching widgets, so it doesn't count toward showing each widget once. Render it as a live inline widget at these moments, before the unit's teaching:

- **Starting the lesson.** Show the whole course with `data-view="course"` and `data-current="3.1"`.
- **Starting each later unit.** Show this lesson only, with `data-view="lesson"` and `data-current` set to the unit you're about to teach. This includes jumps, such as "Take me to 3.3".
- **When the learner asks** where they are or what's next. Use the current unit.

Copy the HTML exactly and change only those attributes. Don't redraw the map yourself. Introduce it in one short sentence, then go straight into the unit. Don't show it again while answering questions within a unit. The map isn't interactive. It colors the current unit's row and marks earlier lessons as done by number, even after a jump, so say so if the learner skipped ahead.

```html
<div class="pixel-map" data-current="3.1" data-view="course" role="group" aria-label="Pixel Lab course map">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@widget-test/pixel-lab/widgets/course-map.js" onerror="document.querySelector('.pixel-map').textContent='This app blocked the course map.'"></script>
```

If the map can't render, write one line instead, such as "Lesson 3 · unit 2 of 3 · Representing a color scale".

## Destination
The learner can turn a measurement into a shade, represent a color scale with a color profile, and build a filter from one measurement vector and one color profile.

## How to use this curriculum
The units describe meaningful capabilities, not prescribed chat turns. Teach the conceptual background before asking the learner to use it, but combine explanation, worked example and exploration naturally. Avoid stretching the definition of a color profile and scalar multiplication into separate exchanges unless the learner needs it. Follow the learner's curiosity without losing the progression. Do not reproduce the curriculum as a long article. Introduce the geometric interpretation only if requested; it is not a prerequisite.

## Unit 3.1 — From measurements to colors
### Core teaching content
- Taking the dot product of every pixel with a measurement vector gives us a grid of numbers.
- Color each number with a shade of gray: 0 is black, 255 is white, and the values in between produce different shades.
- Applied to every pixel, this gives a grayscale image. The measurement vector decides which parts of the photo become lighter or darker.

### Worked example
This lesson uses Yellowstone's Grand Prismatic Spring. A water pixel is [0,60,195]. The measurement [0,0,1] gives 195, shown as the gray [195,195,195]. With [1,0,0] the same pixel gives 0, which is black. An orange deposit around the spring is [255,150,15]: blue gives 15, and red gives 255.

### Visual

```html
<div id="mi" data-weights="0,0,1" data-patch="46,28" data-view="numbers">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@7c7a5ac004e6f6d76086873bc60645baceaf2776/pixel-lab/widgets/measurement-image.js" onerror="document.getElementById('mi').textContent='This app blocked the widget.'"></script>
```

The rectangle on the photo marks the patch whose measurements are shown. Clicking the photo moves it. The three views show the patch as numbers, the patch as shades, and the entire image in grayscale.

### Exploration
Switch between red and blue. Which parts of the spring become lighter or darker? Move from Numbers to Shades to Entire image so the learner sees that all three show the same measurements. Ready to move on once they understand that each shade of gray stands for one measurement.

## Unit 3.2 — Representing a color scale
### Core teaching content
- Every shade of gray contains equal amounts of red, green and blue. We can express each shade as a multiple of the same vector, [1,1,1]. We'll call it a color profile.
- Multiplying a vector by a number is scalar multiplication.
- Changing the color profile generates shades of a different color using the same operation.
- To choose your own profile, divide the desired brightest RGB color by 255.

### Worked example
195 × [1,1,1] = [195,195,195]. With the Marigold profile [1,0.6,0.2], the same measurement gives 195 × [1,0.6,0.2] = [195,117,39]. Marigold's brightest color is [255,153,51], and dividing it by 255 gives [1,0.6,0.2].

### Visual

Show these as two separate visuals. The first supports the observation that every shade of gray contains equal amounts of red, green and blue:

```html
<div id="cs" data-profile="1,1,1">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@7c7a5ac004e6f6d76086873bc60645baceaf2776/pixel-lab/widgets/color-shades.js" onerror="document.getElementById('cs').textContent='This app blocked the widget.'"></script>
```

The second supports the color profile and scalar multiplication:

```html
<div id="cp" data-measurement="195" data-profile="1,0.6,0.2">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@7c7a5ac004e6f6d76086873bc60645baceaf2776/pixel-lab/widgets/color-profile.js" onerror="document.getElementById('cp').textContent='This app blocked the widget.'"></script>
```

It opens on Marigold at 195. Dragging along the scale changes the measurement in the equation.

### Exploration
Drag through the shades of Marigold, then switch to Grayscale and compare. Try another profile at the same measurement, then the same profile at another measurement. Ready to move on once the learner understands that the profile sets the color and the measurement sets how much of it there is.

## Unit 3.3 — Building your own filter
### Core teaching content
- Measure: take the dot product of the pixel with the measurement vector.
- Scale: multiply the color profile by that measurement. Repeat for every pixel.
- These operations stay the same when we change the two vectors. The measurement vector changes which differences in the input colors are captured; the color profile changes the shades used to express those measurements. Because we can vary the two choices independently, we can design different filters by choosing different pairs of vectors. Establish this connection before inviting the learner to build a filter.
- Display limits each output channel to the range 0 to 255, so a negative result shows as 0. The widget says when this happens.
- These two vectors describe a rank-one transformation (if both are nonzero): y = c(rᵀx). Before clipping, every output lies along the color profile's direction. Introduce this after the learner has used both steps.

### Worked example
With the measurement [0,0,1] and the Marigold profile, the water pixel [0,60,195] measures 195 and becomes [195,117,39]. The orange deposit [255,150,15] measures 15 and becomes [15,9,3], which is nearly black.

### Lab exercise
Try creating a filter that emphasizes the orange deposits surrounding the spring. Then change the color profile while keeping those details prominent. Let the learner edit both vectors directly; presets are available as starting points. Do not reveal a solution up front. Red is one straightforward choice: the deposits measure 255 and the water 0. Red − blue also separates the deposits (240) from the pale ground around them, [250,195,170], which measures 80. Discuss what the learner's own vectors do, and do not require a unique solution.

### Visual

```html
<div id="rf" data-pixel="49,30" data-weights="0,0,1" data-profile="1,0.6,0.2">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@7c7a5ac004e6f6d76086873bc60645baceaf2776/pixel-lab/widgets/rank-one-filter.js" onerror="document.getElementById('rf').textContent='This app blocked the widget.'"></script>
```

Clicking either photo chooses the pixel traced through the two steps. Both vectors can be edited, and the color swatch is a color picker.

## Transition
We can now build a filter from one measurement and one color profile, and every pixel it produces is a shade of the same color. What if we want more than one color scale? That's Lesson 4. At the end of Lesson 3, offer Continue to Lesson 4. If the learner continues, open and follow Lesson 4: https://raw.githubusercontent.com/jzhang621/interactive-lessons/widget-test/pixel-lab/lessons/lesson-3.md

## Begin
Recall that Lesson 2 ended with measurements, which are numbers and not yet colors. Explain that applying a measurement vector to every pixel gives a grid of numbers, and that we can color each number with a shade of gray. Render the measurement image widget. Invite the learner to compare red and blue, or offer Continue. Do not begin with rank or an open-ended diagnostic.
