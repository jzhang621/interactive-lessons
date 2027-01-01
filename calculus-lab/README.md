# Calculus Lab

Learn the calculus behind training machine learning models by predicting food delivery times. Start with fitting a constant, then fit a line by adjusting two parameters together.

The dataset is intentionally small and synthetic. The same six deliveries, loss function, and visual encodings persist across both lessons.

## Start in chat

Paste the following into a new chat that can open links and render interactive widgets.

```text
Teach me Lesson 1 of Calculus Lab interactively using https://raw.githubusercontent.com/jzhang621/interactive-lessons/calculus-lab/calculus-lab/lessons/lesson-1.md

Read the whole file first, then follow its curriculum and tutoring instructions. Show the course map once at the start of each lesson, not between units. Present the authored teaching prose word for word on the default path, and render each original widget inline at its designated position. Answer my questions and guide optional explorations naturally.

Guide me through one unit at a time, allowing me to experiment, ask questions, and continue at my own pace. Pause at each Check Your Understanding exercise and offer working Continue and optional exploration buttons.

Begin with the course map, then 1.1.
```

To begin Lesson 2, use [lesson-2.md](lessons/lesson-2.md) and its [raw URL](https://raw.githubusercontent.com/jzhang621/interactive-lessons/calculus-lab/calculus-lab/lessons/lesson-2.md). Start at 2.1. If a chat cannot open GitHub, paste the lesson file instead.

## The curriculum

| Lesson | What you'll learn |
|---|---|
| [1 · Fitting a constant](lessons/lesson-1.md) | Predictions, mean squared error, the loss curve, derivatives, gradient descent, learning rate |
| [2 · Fitting a line](lessons/lesson-2.md) | Two parameters, loss surfaces, partial derivatives, the gradient as a vector of local sensitivities, directional slopes, multidimensional gradient descent |
| 3 · Fitting a curve | Planned: nonlinear models and the chain rule |
| 4 · Building more expressive models | Planned: function composition and backpropagation |

The default teaching path is authored rather than generated. The tutor adapts the conversation around that path, not the lesson itself. Checks test reasoning, not tedious arithmetic. The lesson incorporates the optional foundational questions about how a loss is constructed and how its derivative is computed.

## Learn without a chat model

Download [index.html](index.html) using GitHub's **Download raw file** button, then open it in a browser. It contains the complete authored lessons, the concept map, all inline interactions and feedback, and Back/Continue navigation. No build, package installation, API key or network connection is required after download.

The three-dimensional surface can be dragged to rotate the view; its parameter sliders control the model separately.

## Source and maintenance

- [lessons/](lessons/) — canonical authored prose, exact widget snippets, tutor notes, and checkpoints.
- [widgets/calculus.js](widgets/calculus.js) — reusable, dependency-free widget code. The lesson snippets pin the implementation to a commit.
- [widgets/standalone.html](widgets/standalone.html) — self-contained fallback for chats that block external scripts. Change the single mount element's widget ID, or append a widget name such as `#surface` when opening it locally.
- [build.py](build.py) — rebuilds the browser course and standalone widget fallback from the authored lesson files and shared runtime. Run `python3 build.py` in this directory after editing prose or widgets.

The browser fallback uses inline HTML, CSS and JavaScript. A chat model's own native renderer may vary; widgets are provided as original code rather than as prose reconstruction instructions. Lessons 3–4 are roadmap items, not available lessons.
