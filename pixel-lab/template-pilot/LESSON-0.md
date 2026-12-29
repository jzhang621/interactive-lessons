# Pixel Lab — Lesson 0: Colors, images, and filters

Curriculum version: 0.1  
Scope: Lesson 0 only.  
Prerequisites: None. Familiarity with RGB or programming may let the tutor move more quickly.

## Destination

Give the learner a concrete understanding of the objects they will program with in Pixel Lab. By the end, they should understand that:

- A color can be represented by a three-entry RGB vector.
- An image is a rectangular grid of these color vectors, one per pixel.
- A color filter is a rule that takes a color vector as input and returns a new color vector. Applying the rule to each pixel produces a filtered image.

The next lesson introduces measurement vectors and the dot product as tools for expressing such a rule. Do not require those concepts yet.

## How to read this curriculum

The four units below are the default conceptual progression, not a script or a prescribed number of chat turns. Each unit contains core teaching content, an approved example, a visual template reference, and possible exploration. The tutor may combine units, expand a unit, or shorten material the learner already understands. Establish the relevant meaning before inviting experimentation. Answer direct questions and use the learner's language when helpful. No quiz, mandatory prediction, or navigation button is required at every unit.

Visual references are stable template IDs and plain JSON parameters. Resolve them against the visual template bank when available. The parameters describe lesson-specific content, not the UI implementation. Until the corresponding renderer is available, use the source image and a compact labeled comparison, swatch or vector. Do not claim an interactive visual was rendered if the chat cannot render it. Keep the learning experience moving if a visual is unavailable.

All RGB values in this file are in red, green, blue order, on the 0–255 scale. Pixel coordinates are zero-indexed, measured from the upper-left corner: x increases rightward and y increases downward. The supplied Arches file is 96 pixels wide by 54 pixels high.

## Shared example and assets

Use Arches as the default motivating image throughout the lesson.

- Original PNG: https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/Originals/Arches.png
- Asset ID: `arches`
- Dimensions: 96 × 54 pixels.
- Sunlit sandstone sample: pixel (50, 23), RGB [233, 137, 76].
- Shadow sample: pixel (55, 24), RGB [73, 45, 65].
- Sky sample: pixel (49, 17), RGB [233, 175, 133].
- Default demonstration filter ID: `blue-sepia`.
- For constructing the demonstration only: for input [R,G,B], output [B, round(0.8B), round(0.6B)]. These mechanics are tutor-facing here; do not introduce them unless asked. All three output values are in range for this rule.
- Existing before/after reference illustration: https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/Figures/Start.png

## Unit 0.1 — What we're building

### Core teaching content

We're going to use linear algebra to build color filters for an image editor. Our goal is to express rules that determine how colors change. A filter can change the appearance of the sky, the sandstone and the shadows throughout the image.

Before writing these rules, we need a mathematical representation of colors and images.

### Visual

Template: `filter-transformation`

```json
{
  "image": "arches",
  "filter": "blue-sepia",
  "pixel": [50, 17],
  "view": "image-pair",
  "show_vectors": false
}
```

Display the whole original and filtered images, with corresponding positions if useful. This is a motivating preview, not a worked calculation. Let the learner see the outcome before introducing the mathematical machinery. Use the existing Start.png reference if needed.

### Exploration

If the learner is curious, let them compare regions or ask what changed. Do not require an answer before introducing RGB.

## Unit 0.2 — Colors as vectors

### Core teaching content

The RGB color model describes colors as combinations of red, green and blue light. Each of these three channels has an intensity between 0 (none) and 255 (maximum). By packaging these three values together, we represent a color as a vector: an ordered list of numbers. Each entry has a defined meaning.

Show an RGB column vector beside the color it represents, with R, G and B labels aligned to their corresponding entries.

### Worked example

Orange is [255, 140, 0]. It contains full red intensity, partial green intensity and no blue intensity. Changing just one entry changes that channel's contribution to the color.

### Visual

Template: `rgb-color-vector`

```json
{
  "rgb": [255, 140, 0],
  "presets": [
    {"label": "Black", "rgb": [0, 0, 0]},
    {"label": "Gray", "rgb": [128, 128, 128]},
    {"label": "White", "rgb": [255, 255, 255]},
    {"label": "Orange", "rgb": [255, 140, 0]},
    {"label": "Sepia", "rgb": [255, 204, 153]},
    {"label": "Teal", "rgb": [0, 178, 178]}
  ],
  "editable": true
}
```

Make the swatch, direct vector editing and arbitrary color picker synchronized if supported. Give colors the visual emphasis and keep the mathematical representation visible. When no interactive renderer is available, allow the learner to request a color or provide RGB values in chat.

### Exploration

Invite selection of a few presets or direct manipulation of the vector. Black, gray and white support an optional observation: equal RGB values give neutral shades; varying all three together changes their intensity. If inviting that observation, make those three presets easy to compare. If the learner already knows RGB, focus on the representation as an ordered vector.

## Unit 0.3 — Images as grids of vectors

### Core teaching content

A digital image is a rectangular grid of tiny color elements called pixels. Each pixel has a position in the grid and its own RGB color vector. We can think of the image as a grid of vectors.

A pixel's location and its color are distinct: its coordinates describe where it sits, while the three vector entries describe the color at that location.

### Worked example

Select the sandstone pixel at (50, 23) in Arches. Magnify its neighborhood, highlight its location and show its actual RGB vector [233, 137, 76]. The full image supplies the context for this small example.

### Visual

Template: `image-pixel-inspector`

```json
{
  "image": "arches",
  "pixel": [50, 23],
  "patch_size": 5,
  "editable": true
}
```

Preserve the link from the full image to the magnified patch, selected pixel and RGB column vector. Allow the learner to choose another pixel where possible. If the original image is unavailable, use the supplied exact samples rather than inventing data or claiming it came from the image.

### Exploration

Select pixels in different parts of the image and inspect their RGB values. An optional more directed investigation compares sunlight and shadow.

Template: `image-pixel-inspector`, comparison view.

```json
{
  "image": "arches",
  "pixels": [[50, 23], [55, 24]],
  "labels": ["Sunlight", "Shadow"],
  "view": "comparison"
}
```

Sunlit sandstone [233, 137, 76] and shadow [73, 45, 65] differ in all three channels. The red, green and blue decreases are 160, 92 and 11 respectively. If asking the learner which channel changes most, do not display the differences until their attempt. This is exploration of RGB values, not a prerequisite for introducing filters or a detour into edge detection.

## Unit 0.4 — Filters as transformations

### Core teaching content

A color filter takes an input color vector and produces an output color vector. Applying the same rule to every pixel creates a filtered image. We're interested in pointwise color filters: each output pixel depends only on the corresponding input pixel, not neighboring pixels or position.

We do not yet need to know the rule's formula. The immediate idea is that three input values become three output values.

### Worked example

For the demonstration filter, input [233, 137, 76] becomes [76, 61, 46]. Both vectors describe the color of the same pixel location, one before and one after filtering. Input [233, 175, 133] becomes [133, 106, 80]. These examples use the same rule.

### Visual

Template: `filter-transformation`

```json
{
  "image": "arches",
  "filter": "blue-sepia",
  "pixel": [50, 17],
  "view": "image-pair-and-pixel",
  "show_vectors": true,
  "editable": true
}
```

Show original and filtered images side by side with corresponding pixels marked; show the selected input and output color swatches and column vectors connected by a filter arrow. When useful, use a simpler single-pixel view of the same template. Keep the actual original and output associated with the same location when the selected pixel changes.

### Exploration

Invite the learner to inspect more than one input-output pair. The same rule acts on different colors. They need not reverse-engineer the rule. If the learner asks how the filter is calculated, explain the concrete rule simply and connect it to the next lesson.

### Transition

We've now represented the objects we want to transform. To create our own filter, we need ways to extract information from an input color and turn it into another color. Lesson 1 starts with the dot product and measurement vectors.

## Completion

The tutor can move forward once the learner can follow the meaning of an RGB vector, distinguish a pixel's position from its color, and understand that a pointwise filter changes the color vector at each position using the same rule. No formal assessment, arithmetic drill or specific number of questions is needed. Summarize the connection in a sentence if helpful and stop at the Lesson 1 transition for this pilot.

## Template dependencies

| ID | Required views |
| --- | --- |
| rgb-color-vector | swatch and editable or static RGB column vector |
| image-pixel-inspector | selected pixel and patch; two-pixel comparison |
| filter-transformation | image pair; one pixel; image pair and selected pixel |

This curriculum deliberately does not specify any agent-specific syntax, rendering API or UI framework. Template implementation and general tutoring instructions are separate package components.
