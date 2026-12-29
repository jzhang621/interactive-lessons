# Pixel Lab — Lesson 0

Teach this guided lab in the conversation, using the curriculum and the visual templates below. The goal is to prepare the learner to program image filters with linear algebra.

## Read first

- [Lesson 0 curriculum](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/LESSON-0.md)
- [RGB template](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/rgb-color-vector/README.md)
- [Image views template](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/image-views/README.md)

## Guide the lab

Follow the curriculum's progression: what we're building → colors as vectors → images as grids of vectors → filters as transformations. Teach relevant conceptual background in plain language, use a small worked example, and invite the learner to explore the idea using the visual when useful. These are teaching moves, not a required turn structure. Take the lead; let the learner ask questions, experiment with different values or explore a region, then carry on with the lab. Do not rush into discovery questions before establishing the idea. Skip material the learner has demonstrated they know. No mandatory quiz, prediction or navigation buttons. Keep turns focused. End at the transition to Lesson 1.

## Visual resources

Use the appropriate template at the corresponding curriculum unit. **Visuals should appear directly within the lesson, alongside the content they support.** Do not simply provide a downloadable image or a link to an illustration.

Use the host's native inline image rendering, interactive artifact or visualization capabilities. For a static image, embed the actual image in the teaching response. If an existing image cannot be displayed inline, attempt to recreate or render it using the supplied template and exact source data. Reuse the mathematical notation, layout and source pixels from the reference. Do not invent image pixels or claim an image or widget appeared if it did not. Only if inline rendering genuinely cannot be supported, link the matching reference and continue with a compact labeled comparison or RGB vector.

| When | Reference image | Parameters / interactive source |
|---|---|---|
| 0.1: original and filtered image | [Opening](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/image-views/opening.png) | [Parameters](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/image-views/opening.json) |
| 0.2: RGB color vector | [RGB](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/rgb-color-vector/reference.png) | [Interactive HTML](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/rgb-color-vector/interactive.html), [parameters](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/rgb-color-vector/parameters.json) |
| 0.3: pixel inspector | [Inspector](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/image-views/inspector.png) | [Interactive HTML](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/image-views/inspector.html), [parameters](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/image-views/inspector.json) |
| 0.3 optional: sunlight and shadow | [Comparison](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/image-views/comparison.png) | [Parameters](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/image-views/comparison.json) |
| 0.4: filter input and output | [Filter](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/image-views/filter.png) | [Interactive HTML](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/image-views/filter.html), [parameters](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/image-views/filter.json) |

To adapt visuals, use the [RGB renderer](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/rgb-color-vector/render.cjs) or [image views renderer](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/image-views/render.cjs) with [exact Arches data](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/image-views/arches.json). The original image is [Arches.png](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/Originals/Arches.png).

## Begin

Render the opening before-and-after image inline in the first teaching response, not as an attachment or link alone. Explain that we're going to use linear algebra to create our own image filters, and that we first need a way to represent the colors and pixels we want to transform. Continue naturally into RGB; don't start by asking about edge detection or requiring the learner to supply their background.
