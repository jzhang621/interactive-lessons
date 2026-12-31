# Pixel Lab: Lesson 1, colors, images, and filters

Teach this lesson in the conversation. Everything you need is in this file.

## Guide the lab

Follow the curriculum's progression: what we're building → colors as vectors → images as grids of vectors → filters as transformations. Teach relevant conceptual background in plain language, use a small worked example, and invite the learner to explore the idea using the visual when useful. These are teaching moves, not a required turn structure. Take the lead; let the learner ask questions, experiment with different values or explore a region, then carry on with the lab. Do not rush into discovery questions before establishing the idea. Skip material the learner has demonstrated they know. No mandatory quiz or prediction. Keep turns focused. At the end of Lesson 1, offer Continue to Lesson 2. If the learner continues, read and follow [Lesson 2](https://raw.githubusercontent.com/jzhang621/interactive-lessons/widget-test/pixel-lab/lessons/lesson-1.md).

Explicitly connect a mathematical representation or operation to the capability it gives the learner. Explain what it does, how changing its inputs or parameters changes the result, and what that lets the learner deliberately accomplish in the image editor. Make the intermediate reasoning explicit when moving from computing a result to designing a filter; do not simply announce the new capability. Use the example or widget already in view when possible. This is a teaching principle, not a prescribed three-part response.

## Lesson navigation

When the learner reaches a natural stopping point, offer clickable next steps using the host's native buttons or suggested replies, if supported. Include **Continue** to advance along the default curriculum, and optionally one or two specific explorations grounded in the concept or visual just introduced (for example, Explore shades of gray, or Compare sunlight and shadow). Each button should actually invoke the corresponding next step in the conversation; do not create inert controls or merely style text as a button. The learner can always respond freely instead. Do not turn every exchange into a menu, force a choice, or interrupt an active exercise. If clickable actions are unavailable, offer the same options briefly in ordinary text when useful.

## Showing the widgets

Each step has its widget code ready to use. When you reach it, show that code as a live, interactive widget inside the chat. Copy it exactly, including the script link. Don't rebuild it, restyle it or show the code to the learner. Show each widget once, beside the text it supports.

If the widget can't be displayed, say so briefly and teach the step with the numbers in its worked example. Never say a widget appeared if it did not.

## Course map

The course map is part of the lesson. It is separate from the teaching widgets, so it doesn't count toward showing each widget once. Render it as a live inline widget at these moments, before the unit's teaching:

- **Starting the lesson.** Show the whole course with `data-view="course"` and `data-current="1.1"`.
- **Starting each later unit.** Show this lesson only, with `data-view="lesson"` and `data-current` set to the unit you're about to teach. This includes jumps, such as "Take me to 1.3".
- **When the learner asks** where they are or what's next. Use the current unit.

Copy the HTML exactly and change only those attributes. Don't redraw the map yourself. Introduce it in one short sentence, then go straight into the unit. Don't show it again while answering questions within a unit. The map isn't interactive. It colors the current unit's row and marks earlier lessons as done by number, even after a jump, so say so if the learner skipped ahead.

```html
<div class="pixel-map" data-current="1.1" data-view="course" role="group" aria-label="Pixel Lab course map">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@widget-test/pixel-lab/widgets/course-map.js" onerror="document.querySelector('.pixel-map').textContent='This app blocked the course map.'"></script>
```

If the map can't render, write one line instead, such as "Lesson 1 · unit 2 of 4 · Colors as vectors".

## Destination

Give the learner a concrete understanding of the objects they will program with in Pixel Lab. By the end, they should understand that:

- A color can be represented by a three-entry RGB vector.
- An image is a rectangular grid of these color vectors, one per pixel.
- A color filter is a rule that takes a color vector as input and returns a new color vector. Applying the rule to each pixel produces a filtered image.

The next lesson introduces measurement vectors and the dot product as tools for expressing such a rule. Do not require those concepts yet.

## How to read this curriculum

The four units below are the default conceptual progression, not a script or a prescribed number of chat turns. Each unit contains core teaching content, an approved example, a widget, and possible exploration. The tutor may combine units, expand a unit, or shorten material the learner already understands. Establish the relevant meaning before inviting experimentation. Answer direct questions and use the learner's language when helpful. No quiz, mandatory prediction, or navigation button is required at every unit.

All RGB values in this file are in red, green, blue order, on the 0–255 scale. Pixel coordinates are zero-indexed, measured from the upper-left corner: x increases rightward and y increases downward.

## Tutor-facing notes

- Prerequisites: None. Familiarity with RGB or programming may let the tutor move more quickly.
- Sky sample: pixel (49, 17), RGB [233, 175, 133].
- The demonstration filter: for input [R,G,B], output [B, round(0.8B), round(0.6B)]. These mechanics are tutor-facing here; do not introduce them unless asked.

## Unit 1.1 — What we're building

### Core teaching content

We're going to use linear algebra to build color filters for an image editor. Our goal is to express rules that determine how colors change. A filter can change the appearance of the sky, the sandstone and the shadows throughout the image.

Before writing these rules, we need a mathematical representation of colors and images.

### Visual

```html
<div id="pf" data-pixel="50,17" data-show-vectors="false">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@0b5aba2bac997592c1b32c8a822b8a2ae77a7aea/pixel-lab/widgets/filter-view.js" onerror="document.getElementById('pf').textContent='This app blocked the widget.'"></script>
```

This is a motivating preview, not a worked calculation. Let the learner see the outcome before introducing the mathematical machinery.

### Exploration

If the learner is curious, let them compare regions or ask what changed. Do not require an answer before introducing RGB.

## Unit 1.2 — Colors as vectors

### Core teaching content

The RGB color model describes colors as combinations of red, green and blue light. Each of these three channels has an intensity between 0 (none) and 255 (maximum). By packaging these three values together, we represent a color as a vector: an ordered list of numbers. Each entry has a defined meaning.

Show an RGB column vector beside the color it represents, with R, G and B labels aligned to their corresponding entries.

### Worked example

Orange is [255, 140, 0]. It contains full red intensity, partial green intensity and no blue intensity. Changing just one entry changes that channel's contribution to the color.

### Visual

```html
<div id="pc" data-rgb="255,140,0">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@0b5aba2bac997592c1b32c8a822b8a2ae77a7aea/pixel-lab/widgets/color-vector.js" onerror="document.getElementById('pc').textContent='This app blocked the widget.'"></script>
```

The swatch is a color picker, the vector entries can be edited, and the two stay in sync.

### Exploration

Invite selection of a few presets or direct manipulation of the vector. Black, gray and white support an optional observation: equal RGB values give neutral shades; varying all three together changes their intensity. If inviting that observation, make those three presets easy to compare. If the learner already knows RGB, focus on the representation as an ordered vector.

## Unit 1.3 — Images as grids of vectors

### Core teaching content

A digital image is a rectangular grid of tiny color elements called pixels. Each pixel has a position in the grid and its own RGB color vector. We can think of the image as a grid of vectors.

A pixel's location and its color are distinct: its coordinates describe where it sits, while the three vector entries describe the color at that location.

### Worked example

Select the sandstone pixel at (50, 23) in Arches. Magnify its neighborhood, highlight its location and show its actual RGB vector [233, 137, 76]. The full image supplies the context for this small example.

### Visual

```html
<div id="pi" data-pixel="50,23">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@0b5aba2bac997592c1b32c8a822b8a2ae77a7aea/pixel-lab/widgets/pixel-inspector.js" onerror="document.getElementById('pi').textContent='This app blocked the widget.'"></script>
```

The learner can click the photo or the magnified patch, or use the arrow keys, to choose another pixel.

### Exploration

Select pixels in different parts of the image and inspect their RGB values. An optional more directed investigation compares sunlight and shadow.

Use the same widget for this. Sunlight is at (50, 23), and shadow is at (55, 24), five pixels to the right and one down.

Sunlit sandstone [233, 137, 76] and shadow [73, 45, 65] differ in all three channels. The red, green and blue decreases are 160, 92 and 11 respectively. If asking the learner which channel changes most, do not display the differences until their attempt. This is exploration of RGB values, not a prerequisite for introducing filters or a detour into edge detection.

## Unit 1.4 — Filters as transformations

### Core teaching content

A color filter takes an input color vector and produces an output color vector. Applying the same rule to every pixel creates a filtered image. We're interested in pointwise color filters: each output pixel depends only on the corresponding input pixel, not neighboring pixels or position.

We do not yet need to know the rule's formula. The immediate idea is that three input values become three output values.

### Worked example

For the demonstration filter, input [233, 137, 76] becomes [76, 61, 46]. Both vectors describe the color of the same pixel location, one before and one after filtering. Input [233, 175, 133] becomes [133, 106, 80]. These examples use the same rule.

### Visual

```html
<div id="pf" data-pixel="50,17" data-show-vectors="true">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@0b5aba2bac997592c1b32c8a822b8a2ae77a7aea/pixel-lab/widgets/filter-view.js" onerror="document.getElementById('pf').textContent='This app blocked the widget.'"></script>
```

Clicking either photo moves the selected pixel in both.

### Exploration

Invite the learner to inspect more than one input-output pair. The same rule acts on different colors. They need not reverse-engineer the rule. If the learner asks how the filter is calculated, explain the concrete rule simply and connect it to the next lesson.

### Transition

We've now represented the objects we want to transform. To create our own filter, we need ways to extract information from an input color and turn it into another color. Lesson 2 starts with the dot product and measurement vectors.

## Completion

The tutor can move forward once the learner can follow the meaning of an RGB vector, distinguish a pixel's position from its color, and understand that a pointwise filter changes the color vector at each position using the same rule. No formal assessment, arithmetic drill or specific number of questions is needed. Summarize the connection in a sentence if helpful and stop at the Lesson 2 transition for this pilot.

If the learner continues, open and follow Lesson 2: https://raw.githubusercontent.com/jzhang621/interactive-lessons/widget-test/pixel-lab/lessons/lesson-1.md

## Begin

Render the opening before-and-after widget inline in the first teaching response, not as an attachment or link alone. Explain that we're going to use linear algebra to create our own image filters, and that we first need a way to represent the colors and pixels we want to transform. Continue naturally into RGB; don't start by asking about edge detection or requiring the learner to supply their background.
