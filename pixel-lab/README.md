# Pixel Lab

Learn linear algebra by programming image filters. Start with a single color in Arches and work up to adjusting Yellowstone's blue water while keeping the orange rim.

## Start in chat

Paste this into a new chat that can open links.

```text
Teach me linear algebra through Pixel Lab. Read https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/Chat.txt and follow it in this chat.

Fetch and display the opening image inline using your image tools:
https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/Figures/Start.png
Always include a clickable link to each figure. If you can't display it, use the guide's labeled comparison. Ask the first question and wait.
```

If the chat can't open GitHub, paste the contents of [Chat.txt](https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/Chat.txt) instead. The guide includes the examples in text in case illustrations don't load.

![One marked pixel before and after filtering](Figures/Start.png)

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
