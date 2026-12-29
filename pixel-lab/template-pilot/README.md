# Pixel Lab — guided lab / RGB template pilot

An isolated prototype for testing reusable, adaptable visuals. The existing Pixel Lab chat lesson has not been changed.

- **[TEST.md](TEST.md)**: paste its URL into a new LLM chat to start the one-template pilot.
- **[LESSON-0.md](LESSON-0.md)**: draft curriculum for the eventual complete Lesson 0. Only the RGB template is implemented in this pilot; other referenced templates are planned.
- **[RGB visual template](templates/rgb-color-vector/README.md)**: contract, parameters, renderer, generated examples and static fallback.

## Suggested test
Start a fresh conversation using the prompt in the project's test instructions. Ask for a custom RGB value that isn't a preset, then ask for gray. Confirm the swatch matches the vector, visual layout remains consistent, and controls are functional if the host supports interactivity. This is a portability test, not an assumption that all chat products render HTML.

The renderer is dependency-free. To generate a new example, change the JSON parameters and run render.cjs in Node.js. See the template README.
