# Pixel Lab — guided lab / Lesson 0 pilot

An isolated prototype for testing reusable, adaptable visuals across the complete Lesson 0. The existing Pixel Lab chat lesson has not been changed.

- **[START.md](START.md)**: entry point for the full guided Lesson 0 in a fresh chat.
- **[TEST.md](TEST.md)**: paste its URL into a new LLM chat to start the one-template pilot.
- **[LESSON-0.md](LESSON-0.md)**: curriculum for the complete Lesson 0.
- **[RGB visual template](templates/rgb-color-vector/README.md)**: contract, parameters, renderer, generated examples and static fallback.
- **[Image views templates](templates/image-views/README.md)**: pixel inspection, comparison and filter transformation.

## Suggested test
Start a fresh conversation using the prompt in the project's test instructions. Ask for a custom RGB value that isn't a preset, then ask for gray. Confirm the swatch matches the vector, visual layout remains consistent, and controls are functional if the host supports interactivity. This is a portability test, not an assumption that all chat products render HTML.

The renderer is dependency-free. To generate a new example, change the JSON parameters and run render.cjs in Node.js. See the template README.

## Lesson 1 — Measuring colors

- [START-1.md](START-1.md): launch Lesson 1 directly in a fresh chat.
- [LESSON-1.md](LESSON-1.md): curriculum.
- [Measurement templates](templates/measurement/README.md): editable weighted dot product, image comparison, and lab.
