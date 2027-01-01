# Pixel Lab

Learn linear algebra by programming image filters. Start with a single color in Arches and work up to adjusting Yellowstone's blue water while keeping the orange rim.

## Start in chat

Paste this into a new chat that can open links and show interactive widgets.

```text
Teach me Lesson 1 of Pixel Lab interactively using https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/lessons/lesson-1.md

Read the whole file first, then follow its curriculum and tutoring instructions. Show the course map once at the start of each lesson, not between units, using the map widget from the file with only the current unit changed. Present the authored teaching prose word for word on the default path, and render each widget inline as we reach it. Answer my questions and guide optional explorations naturally.

Guide me through one unit at a time, allowing me to experiment, ask questions, and continue at my own pace. End each unit with clickable buttons for Continue and one optional thing to explore.

Begin with the course map, then 1.1.
```

To start at a later lesson, change the lesson number, the link and the starting unit. Each filename matches its lesson number:

- Lesson 1 · [lesson-1.md](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/lessons/lesson-1.md)
- Lesson 2 · [lesson-2.md](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/lessons/lesson-2.md)
- Lesson 3 · [lesson-3.md](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/lessons/lesson-3.md)
- Lesson 4 · [lesson-4.md](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/lessons/lesson-4.md)

If the chat can't open GitHub, paste the contents of the lesson file instead.

![One marked pixel before and after filtering](Figures/Start.png)

## Review lesson prose in a fresh chat

For editing the lessons rather than taking them, paste this into a fresh chat. Change the lesson URL and starting unit as needed.

```text
We're revising the teaching prose for Pixel Lab, an interactive linear algebra course.

Read Lesson 1 from:
https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/lessons/lesson-1.md

Review one unit at a time. Render the revised unit as a learner would experience it: the course map at the start of a lesson only, teaching prose, original inline widgets, and working Continue and optional exploration buttons. Keep the map's current unit correct.

Writing style:
- Concise, flowing, textbook-like prose.
- Let each idea naturally motivate the next. Connect the mathematics to a concrete capability in the image editor.
- Avoid generic openings, redundant observations, unnecessary rhetorical questions, and forced transitions.
- Let the visuals carry some of the explanation.

Workflow:
- Preserve the existing curriculum, examples, exact widget snippets, and interactivity.
- Show only the current unit. Iterate with me until I approve the prose, then move on.
- Keep track of approved wording verbatim. Do not commit drafts.
- Once we have approved the whole lesson, commit only the approved prose to main.
- Limit repository inspection to the relevant lesson and necessary files. Do not re-fetch unchanged material unnecessarily.

Begin by rendering Unit 1.1 for review.
```

## Where the lesson goes

The tutor uses your predictions to decide where to begin. You can ask for an explanation, propose your own filter or ask to see where you are on the map.

![The illustrated route from measuring a color to editing a matrix](Figures/Map1.png)

[Full lesson guide](Chat.txt) · [Visual index](FIGURES.md) · [Reusable tutoring prompt](../TEACHING.md)

## Optional offline editor

Download [index.html](index.html) with GitHub’s **Download raw file** button and open it in a browser. Use **Copy my state** to share a pixel and its settings in chat. The editor has its own [experiment guide](Tutor.txt).

| Experiment | Try this | Figures |
| --- | --- | --- |
| 01 · Measure | Switch from red to blue. Which channel keeps the edge visible? | [Red](Figures/01-edge.png) · [Blue](Figures/01-edge-blue.png) |
| 02 · Grayscale | Choose a pixel and trace its blue value into a shade of gray. | [Measurement grid](Figures/02-gray.png) |
| 03 · Scale | Keep the measurement fixed and change the color profile. | [Gray](Figures/03-gray.png) · [Marigold](Figures/03-scale.png) |
| 04 · Combine | Increase blue while keeping orange fixed. | [Color grid](Figures/04-grid.png) |
| 05 · Add | Compare two independent filters with two that share a measurement or profile. | [Two directions](Figures/05-add.png) · [Shared measurement](Figures/05-shared.png) · [Shared profile](Figures/05-profile.png) |

## The idea behind the editor

A measurement vector **r** turns an RGB vector **x** into a number. That number scales a color profile **c**.

$$y=(r^T x)c$$

With both vectors nonzero, this defines a rank-one map. Add another filter to get

$$y=(r_1^T x)c_1+(r_2^T x)c_2=(c_1r_1^T+c_2r_2^T)x.$$

The number of layers and the rank can differ. Select **Same measurement** in experiment 05 and expand **Read the matrix** to see why.

[Originals](Originals/) contains the nine 96 × 54 park images. The editor embeds copies of them and the tutor guide so a single HTML file is enough. The **Save figure** button exports a PNG of the current experiment.
