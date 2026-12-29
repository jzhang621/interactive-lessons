# RGB color vector — template v0.1

**Intent:** Help the learner understand RGB colors as ordered three-entry column vectors by observing and changing the relation between a color and its numerical representation.

## Fixed design

- A large solid swatch occupies the main left area; a conventionally bracketed RGB column vector is aligned alongside it.
- R, G, B labels explicitly identify the three channels in order.
- Keep the swatch visually dominant. Preserve the relative placement, scale and typography of the supplied reference.
- A row of labeled color presets appears below. Keep Gray readily accessible when the learner is comparing neutral colors.
- No heading, explanatory caption, calculation, quiz, or additional panel belongs inside this template.
- In interactive mode, the swatch is an actual native color picker (all 256³ RGB colors are available); the vector entries are editable and the presets clickable. They must all reflect the same state.
- In a static view, do not add a fake pencil, input field or other control that cannot be used.

## Files

- [reference.png](reference.png): approved interactive appearance.
- [reference-static.png](reference-static.png): orange example without interactive controls.
- [example-gray.png](example-gray.png): static example of an adapted color. [SVG source](example-gray.svg).
- [parameters.json](parameters.json): default input.
- [render.cjs](render.cjs): dependency-free renderer for SVG or standalone HTML.
- [interactive.html](interactive.html): generated default standalone interactive.
- [reference.svg](reference.svg): generated default static SVG.
- [verify.cjs](verify.cjs): regression checks for numeric accuracy and SVG structure.

## Parameters

Use the JSON object in parameters.json as the starting point. The supported fields are:
- `rgb`: exactly 3 integers from 0 through 255, in red/green/blue order.
- `presets`: ordered array of 0–6 records, each with a label of 1–16 characters and its own RGB triplet. Defaults include black, gray, white, orange, sepia and teal. Include the presets that support the current observation.
- `editable`: boolean, defaults to true. Applies to HTML only. If false, controls are omitted, not disabled decorative inputs. SVG output is always static.

Do not change layout in response to a new color or preset. Prefer changing parameters over rewriting the renderer. Do not apply weights, color profiles or other transformations at this stage.

## Rendering

If the agent has Node.js and a way to download/read repository files, save render.cjs and parameters.json locally. Change only the parameter data, then run:

```sh
node render.cjs svg parameters.json figure.svg
node render.cjs html parameters.json figure.html
```

These commands require no package installation. The HTML contains its own CSS, vector drawing and interaction code. The SVG contains no script or external assets.

To adapt an illustration, create another JSON file with a different rgb or presets, then run the same renderer. For example, `{"rgb":[35,172,214]}` uses the default presets. Both output modes preserve the same fixed drawing design.

## Delivery in chat (capability-aware)

1. If the platform offers a genuine interactive HTML/artifact capability, use the generated HTML or reproduce the exact layout and behavior in the platform's supported visualization format. Do not assume a plain HTML attachment or an HTML code block is an interactive inline widget.
2. If interactivity is unavailable, display the generated SVG or convert it to PNG using a supported local renderer and then display the actual file. The user can give you new RGB values in chat; regenerate from the same template.
3. If code execution is unavailable, use the supplied PNG when it matches the requested RGB. For an adapted color, use the platform's native drawing capability if available; otherwise provide a small labeled swatch (if supported) and the exact column vector. A mismatched reference image must not be presented as the new color.
4. If image display is unavailable, give the direct reference link (only when relevant) and the exact RGB vector. Don't claim inline rendering succeeded; carry on teaching.

The renderer is portable source code rather than a universal chat embedding API. The host determines which files or interactive artifacts can actually appear inline.

## Suggested use in a lesson

Introduce RGB and its 0–255 channel values, followed by the illustration. Let the learner manipulate the color by selecting a preset, editing an entry, or choosing another color. Invite a specific observation when useful, for instance comparing the equal entries of Black, Gray and White. Respond to curiosity before advancing. Do not insist on a question each turn.
