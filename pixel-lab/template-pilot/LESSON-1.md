# Pixel Lab — Lesson 1: Measuring colors
Scope: measurement vectors and dot product in the context of image filtering. Prerequisites: RGB color vectors and pointwise filters (Lesson 0).

## Destination
The learner can represent a measurement as a vector, compute it using a dot product, and adjust its weights to distinguish different colors or parts of an image.

## How to use this curriculum
The units describe meaningful capabilities, not prescribed chat turns. Teach the conceptual background before asking the learner to use it, but combine explanation, worked example and exploration naturally. Avoid stretching the definition of measurement vectors and dot product into separate exchanges unless the learner needs it. Use the approved visual template with the given parameters as a starting point, not a fixed screenshot. Follow the learner's curiosity without losing the progression. Do not reproduce the curriculum as a long article. Introduce the geometric interpretation only if requested; it is not a prerequisite.

## Unit 1.1 — Measuring a color
### Core teaching content
- We already represent colors as RGB vectors. To make a filter, we need a way to specify which properties of input colors will influence the output.
- Represent that measurement using the same mathematical object: a vector of three channel weights. This shared representation lets us use the dot product to compute a meaningful quantity. Lightly connect this to programming with linear algebra; do not dwell on the theme.
- The dot product multiplies corresponding entries and adds their contributions. Here it is a weighted sum of RGB channels, producing one number.
- Zero weights ignore a channel; positive weights add its contribution; negative weights subtract it. Magnitude determines the strength of its contribution.

### Worked example
For [240,150,60], the measurement row [1,0,-1] gives 240 + 0 - 60 = 180, how much more red than blue the color contains. [1,0,0] extracts red (240); [1/3,1/3,1/3] gives average intensity (150). Use the visual to move between these examples rather than list a long series of calculations.

### Visual
Template: measurement / dot.
```json
{"view":"dot","rgb":[240,150,60],"weights":[1,0,-1],"editable":true}
```
Show the measurement vector as an editable row, the RGB color as a column and swatch, three weighted contributions, and their sum. Include preset weights and arbitrary input colors. Keep the actual notation visible.

### Exploration / lab exercise
Construct a measurement vector for combined red and green while ignoring blue. Try another color or weight; allow experimentation without requiring a quiz. Ready to move on when the learner understands how weights affect the single measurement.

## Unit 1.2 — Measuring an image
### Core teaching content
- Apply the same measurement vector to different pixels of an image. Different colors can give identical or different measurements depending on the weights.
- The choice of weights determines which differences in the original colors are captured or lost. This gives us a way to choose which image details may stand out in a future filter.

### Worked example
Use Arches again. At the outer edge of the arch, two neighboring pixels have the same red value but different blue values: sky [233,175,133] and sandstone [233,137,76]. Red → 233 and 233, difference 0; blue → 133 and 76, difference 57. Within the rock, [139,64,65] and [73,45,65] have equal blue but different red. Red → difference 66; blue → difference 0. The difference is the absolute difference of their dot products, not a distance between color vectors. Use the two regions to make the effect of choosing weights concrete. Do not introduce edge-detection algorithms.

### Visual
Template: measurement / comparison.
```json
{"view":"comparison","image":"arches","region":"edge","weights":[0,0,1],"editable":true}
```
Always retain the full original image alongside its linked magnified patch. Mark A and B in the patch and connect them to both their actual RGB column vectors and measured values. Let the learner switch region and measurement preset. Both sampled pixels use the same measurement vector. Show their numerical difference.

### Exploration
Switch red and blue at the outer edge, then inspect the rock detail. Discuss what information is retained or lost if the learner is interested. Ready to move on once they understand that a measurement may distinguish some colors while treating others alike.

## Unit 1.3 — Building your own measurement vector
### Core teaching content
- Choose weights to accomplish an objective, rather than simply select a preset.
- The same vector influences every pixel; emphasizing one distinction may diminish another.

### Lab exercise
Try increasing the measurement difference at the arch's outer edge while reducing the measurement difference within the rock. Start with red. Let the learner edit the three entries directly; presets are available as starting points. Allow a custom vector and discuss what its actual measurements tell us. Do not reveal the solution up front; blue is one straightforward solution (edge 57, rock 0). For example a blend of red and blue trades off the two differences. Do not require a unique solution or a particular numerical threshold.

### Visual
Template: measurement / lab.
```json
{"view":"lab","image":"arches","weights":[1,0,0],"editable":true}
```
Bring back the full image and both linked patches from Unit 1.2. Mark each pair and show its RGB vectors, numerical measurements and absolute difference, with both differences updating together as the learner edits the measurement vector. Keep each weight between −1 and 1 in this playground. Preserve signed results as numbers; do not clip or visualize them as grayscale yet. When possible provide a functional button to discuss the current vector in chat.

## Transition
We can now decide what information to extract from colors with a measurement vector. Our measurements are numbers, not output colors. Lesson 2 turns those numbers into shades of a chosen color to create our first complete filter. Stop at this transition unless the learner asks for more.
