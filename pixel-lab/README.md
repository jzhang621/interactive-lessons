# Pixel Lab

Learn linear algebra by programming color filters. Start with the edge of a sandstone arch and finish by taking a matrix apart into simpler filters.

![Two neighboring Arches pixels have identical red values](Figures/01-edge.png)

## Start with an AI tutor

Download [index.html](index.html) using GitHub’s **Download raw file** button and open it in a browser. The editor works offline and has no dependencies. Select **Tutor prompt** and paste the full guide into a new chat. Use **Copy my state** to share a particular pixel, your settings and the result. Nothing is sent automatically.

If your chat has access to this repository, you can send this instead.

> Use the tutor guide in [Tutor.txt](https://github.com/jzhang621/interactive-lessons/blob/main/pixel-lab/Tutor.txt) and the PNGs in Figures to teach me linear algebra through Pixel Lab. Begin with the disappearing edge in Arches. Show me one visual experiment at a time. Let me test a hunch or ask for an explanation whenever I want.

Private repositories require an authorized connection. For chats without repository access, paste the prompt and attach a figure from the list below.

## Explore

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
