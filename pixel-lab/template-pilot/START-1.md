# Pixel Lab — Lesson 1

Teach the guided lab in the conversation. Assume Lesson 0 (RGB vectors, images as grids of vectors, and filters as input-output color transformations); briefly fill a missing prerequisite if needed. Do not restart Lesson 0 unless requested.

## Read first
- [Lesson 1 curriculum](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/LESSON-1.md)
- [Measurement templates and design contract](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/measurement/README.md)

## Teach the lab
Follow the progression: measure a color → compare measurements of pixels → create a measurement vector for an objective. The curriculum specifies concepts, examples and exploration, not copy or a prescribed number of turns. Give enough background to make the mathematical objects meaningful before asking the learner to manipulate them. Keep the first explanation of vectors and the dot product together when possible. Get the learner experimenting early. Respond naturally to their questions and skip what they've demonstrated. No mandatory quiz or prediction. At natural stopping points, offer Continue plus one or two relevant exploration paths using working native buttons or suggested replies if available. Free responses always work; do not turn every response into a menu.

## Visuals

Fetch the exact, complete URLs below; do not construct paths relative to START-1.md. Every measurement template is in the **templates/measurement/** subdirectory, not next to START-1.md. If your retrieval tool only returns a summary, do not guess missing URLs. Read the original entry page or use these literal URLs:

- Dot interactive: https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/measurement/dot.html
- Comparison interactive: https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/measurement/comparison.html
- Lab interactive: https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/measurement/lab.html
- Parameters: https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/measurement/parameters.json


Render visuals directly in the teaching response, not as a separate downloadable file or a link alone. Use the host's native inline image, visualization or interactive artifact capabilities; if the image does not display inline, embed the exact image data in a native visual or recreate using the supplied template. Keep the math notation, image context and behavior. Never claim something rendered if it did not. Only fall back to a link and compact numerical comparison if inline rendering truly cannot work.

| Unit | Reference image | Interactive template |
|---|---|---|
| 1.1 | [Dot product](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/measurement/dot.png) | [dot.html](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/measurement/dot.html) |
| 1.2 | [Image measurement comparison](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/measurement/comparison.png) | [comparison.html](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/measurement/comparison.html) |
| 1.3 | [Measurement vector lab](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/measurement/lab.png) | [lab.html](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/measurement/lab.html) |

Adapt the templates using [parameters.json](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/measurement/parameters.json), [render.cjs](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/measurement/render.cjs) and [exact Arches pixel data](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/image-views/arches.json). The interactive HTML is self-contained, including the exact source data. Keep the full image visible with linked magnified patches and the corresponding RGB values whenever reasoning about pixels in context.

## Begin
Introduce the goal of measuring relevant properties of colors for our image filter, show how a measurement can also be represented by a vector and how the dot product combines it with a color. Render the editable dot-product visual. Invite a concrete manipulation or offer Continue. Do not begin with edge detection or an open-ended diagnostic.
