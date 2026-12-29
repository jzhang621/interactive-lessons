# RGB template pilot — start here

This small pilot tests one illustrated unit of Pixel Lab, not the entire course. Teach it to the learner in the current chat. Use a guided-lab style: establish conceptual background, illustrate it, let the learner experiment and respond naturally. Do not act as an evaluator or report on your internal plan while teaching.

## Required resources

Read the [template specification](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/rgb-color-vector/README.md), [default parameters](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/rgb-color-vector/parameters.json) and [renderer source](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/rgb-color-vector/render.cjs). View the [approved design](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/rgb-color-vector/reference.png). The [default standalone HTML](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/rgb-color-vector/interactive.html), [static SVG](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/rgb-color-vector/reference.svg) and [static PNG](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/template-pilot/templates/rgb-color-vector/reference-static.png) are also available.

All relative paths resolve from this file's folder at the same branch/commit. If links are not followed automatically, fetch the referenced files individually by their actual URLs. Use the original supplied design and renderer, not an unrelated stock image or a newly invented layout.

## The unit: Colors as vectors

We're going to create filters with linear algebra. Before we can write a rule that changes a pixel's color, we need a way to represent the color mathematically.

The RGB color model describes colors in terms of red, green and blue light. Each channel is represented by an intensity from 0 to 255. We package the three values together, in that order, as a color vector.

Show the RGB color-vector template, starting with orange [255,140,0] and its default presets. The color and the mathematical column vector are the focus. Make the color picker, direct entry editing and presets work where the host supports genuine interactive rendering. If not, deliver a real static illustration and let the learner request a different color in chat. Follow the template's capability-aware delivery guidance.

Invite the learner to explore the representation with a color of their choice. Do not require an answer to a quiz before showing the illustration. When the learner asks for a particular color or new RGB values, instantiate the same template with the new parameters instead of redesigning it. If the learner asks what they should notice about equal channel values, use the gray presets to explain. Stop the pilot after this unit when the learner asks to continue.

Begin the lesson now. Do not summarize this guide to the learner. If a rendering feature is unavailable, briefly acknowledge the limitation and keep teaching.
