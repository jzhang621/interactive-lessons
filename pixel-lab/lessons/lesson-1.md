# Pixel Lab: Lesson 2, measuring colors

Teach this lesson in the conversation. Everything you need is in this file. Assume Lesson 1 (RGB vectors, images as grids of vectors, and filters as input-output color transformations); briefly fill a missing prerequisite if needed. Do not restart Lesson 1 unless requested.

## Teach the lab
Follow the progression: measure a color → compare measurements of pixels → create a measurement vector for an objective. The curriculum specifies concepts, examples and exploration, not copy or a prescribed number of turns. Give enough background to make the mathematical objects meaningful before asking the learner to manipulate them. Keep the first explanation of vectors and the dot product together when possible. Get the learner experimenting early. Respond naturally to their questions and skip what they've demonstrated. No mandatory quiz or prediction. At natural stopping points, offer Continue plus one or two relevant exploration paths using working native buttons or suggested replies if available. Free responses always work; do not turn every response into a menu.

Explicitly connect a mathematical representation or operation to the capability it gives the learner. Explain what it does, how changing its inputs or parameters changes the result, and what that lets the learner deliberately accomplish in the image editor. Make the intermediate reasoning explicit when moving from computing a result to designing a filter; do not simply announce the new capability. Use the example or widget already in view when possible. This is a teaching principle, not a prescribed three-part response.

## Showing the widgets

Each step has its widget code ready to use. When you reach it, show that code as a live, interactive widget inside the chat. Copy it exactly, including the script link. Don't rebuild it, restyle it or show the code to the learner. Show each widget once, beside the text it supports.

If the widget can't be displayed, say so briefly and teach the step with the numbers in its worked example. Never say a widget appeared if it did not.

## Lesson navigation

When the learner reaches a natural stopping point, offer clickable next steps using the host's native buttons or suggested replies, if supported. Include **Continue** to advance along the default curriculum, and optionally one or two specific explorations grounded in the concept or visual just introduced (for example, Explore shades of gray, or Compare sunlight and shadow). Each button should actually invoke the corresponding next step in the conversation; do not create inert controls or merely style text as a button. The learner can always respond freely instead. Do not turn every exchange into a menu, force a choice, or interrupt an active exercise. If clickable actions are unavailable, offer the same options briefly in ordinary text when useful.

## Course map

The course map is part of the lesson. It is separate from the teaching widgets, so it doesn't count toward showing each widget once. Render it as a live inline widget at these moments, before the unit's teaching:

- **Starting the lesson.** Show the whole course with `data-view="course"` and `data-current="2.1"`.
- **Starting each later unit.** Show this lesson only, with `data-view="lesson"` and `data-current` set to the unit you're about to teach. This includes jumps, such as "Take me to 2.3".
- **When the learner asks** where they are or what's next. Use the current unit.

Copy the HTML exactly and change only those attributes. Don't redraw the map yourself. Introduce it in one short sentence, then go straight into the unit. Don't show it again while answering questions within a unit. The map isn't interactive. It colors the current unit's row and marks earlier lessons as done by number, even after a jump, so say so if the learner skipped ahead.

```html
<div class="pixel-map" data-current="2.1" data-view="course" role="group" aria-label="Pixel Lab course map">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@widget-test/pixel-lab/widgets/course-map.js" onerror="document.querySelector('.pixel-map').textContent='This app blocked the course map.'"></script>
```

If the map can't render, write one line instead, such as "Lesson 2 · unit 2 of 3 · Measuring an image".

## Destination
The learner can represent a measurement as a vector, compute it using a dot product, and adjust its weights to distinguish different colors or parts of an image.

## How to use this curriculum
The units describe meaningful capabilities, not prescribed chat turns. Teach the conceptual background before asking the learner to use it, but combine explanation, worked example and exploration naturally. Avoid stretching the definition of measurement vectors and dot product into separate exchanges unless the learner needs it. Follow the learner's curiosity without losing the progression. Do not reproduce the curriculum as a long article. Introduce the geometric interpretation only if requested; it is not a prerequisite.

## Unit 2.1 — Measuring a color
### Core teaching content
- Recall the sepia filter preview from Lesson 1: it turns each original pixel into a shade of the same color. To create a filter of this kind ourselves, we first need a rule for deciding how strongly each pixel will be colored. One way to do that is to calculate a single number from its input RGB values.
- That number could be the amount of red, the average intensity of all three channels, or the difference between red and blue. These are examples of quantities we might choose to use to determine an output color. We want a consistent mathematical way to specify and compute such a measurement for any input color. Lesson 3 will show how to turn the number into an output color.
- Represent that measurement using the same mathematical object: a vector of three channel weights. This shared representation lets us use the dot product to compute a meaningful quantity. Lightly connect this to programming with linear algebra; do not dwell on the theme.
- The dot product multiplies corresponding entries and adds their contributions. Here it is a weighted sum of RGB channels, producing one number.
- Zero weights ignore a channel; positive weights add its contribution; negative weights subtract it. Magnitude determines the strength of its contribution.

### Worked example
For [240,150,60], the measurement row [1,0,-1] gives 240 + 0 - 60 = 180, how much more red than blue the color contains. [1,0,0] extracts red (240); [1/3,1/3,1/3] gives average intensity (150). Use the visual to move between these examples rather than list a long series of calculations.

### Visual

```html
<div id="px" data-weights="1,0,-1" data-rgb="240,150,60">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@0b5aba2bac997592c1b32c8a822b8a2ae77a7aea/pixel-lab/widgets/dot-product.js" onerror="document.getElementById('px').textContent='This app blocked the widget.'"></script>
```

### Exploration / lab exercise
Construct a measurement vector for combined red and green while ignoring blue. Try another color or weight; allow experimentation without requiring a quiz. Ready to move on when the learner understands how weights affect the single measurement.

## Unit 2.2 — Measuring an image
### Core teaching content
- Apply the same measurement vector to different pixels of an image. Different colors can give identical or different measurements depending on the weights.
- The choice of weights determines which differences in the original colors are captured or lost. This gives us a way to choose which image details may stand out in a future filter.

### Worked example
Use Arches again. At the outer edge of the arch, two neighboring pixels have the same red value but different blue values: sky [233,175,133] and sandstone [233,137,76]. Red → 233 and 233, difference 0; blue → 133 and 76, difference 57. Within the rock, [139,64,65] and [73,45,65] have equal blue but different red. Red → difference 66; blue → difference 0. The difference is the absolute difference of their dot products, not a distance between color vectors. Use the two regions to make the effect of choosing weights concrete. Do not introduce edge-detection algorithms.

### Visual

```html
<div id="pl" data-weights="0,0,1">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@0b5aba2bac997592c1b32c8a822b8a2ae77a7aea/pixel-lab/widgets/photo-lab.js" onerror="document.getElementById('pl').textContent='This app blocked the widget.'"></script>
```

Patch 1 is the outer edge: A is sky and B is sandstone. Patch 2 is the rock detail: A is sandstone and B is shadow. Both patches use the same measurement vector.

### Exploration
Switch red and blue at the outer edge, then inspect the rock detail. Discuss what information is retained or lost if the learner is interested. Ready to move on once they understand that a measurement may distinguish some colors while treating others alike.

## Unit 2.3 — Building your own measurement vector
### Core teaching content
- Choose weights to accomplish an objective, rather than simply select a preset.
- The same vector influences every pixel; emphasizing one distinction may diminish another.

### Lab exercise
Try increasing the measurement difference at the arch's outer edge while reducing the measurement difference within the rock. Start with red. Let the learner edit the three entries directly; presets are available as starting points. Allow a custom vector and discuss what its actual measurements tell us. Do not reveal the solution up front; blue is one straightforward solution (edge 57, rock 0). For example a blend of red and blue trades off the two differences. Do not require a unique solution or a particular numerical threshold.

### Visual

Keep using the photo lab already on screen, and ask the learner to select Red to start. If it is no longer nearby, show it again:

```html
<div id="pl" data-weights="1,0,0">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@0b5aba2bac997592c1b32c8a822b8a2ae77a7aea/pixel-lab/widgets/photo-lab.js" onerror="document.getElementById('pl').textContent='This app blocked the widget.'"></script>
```

## Transition
We can now decide what information to extract from colors with a measurement vector. Our measurements are numbers, not output colors. Lesson 3 turns those numbers into shades of a chosen color to create our first complete filter. At the end of Lesson 2, offer Continue to Lesson 3. If the learner continues, open and follow Lesson 3: https://raw.githubusercontent.com/jzhang621/interactive-lessons/widget-test/pixel-lab/lessons/lesson-2.md

## Begin
Before introducing measurement vectors, bring back the goal of building a filter and recall the Lesson 1 sepia example. Explain the specific problem we are solving first: given any input pixel, decide on a number that will control its output shade. Illustrate a few meaningful choices of measurement and why we need a general representation for them. Only then show how a measurement can be represented by a vector and how the dot product combines it with a color. Keep the motivation brief; do not require a diagnostic or ask the learner to discover the goal. Render the editable dot-product widget. Invite a concrete manipulation or offer Continue. Do not begin with edge detection or an open-ended diagnostic.
