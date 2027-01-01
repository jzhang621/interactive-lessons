# Pixel Lab · Lesson 2 · Measuring colors

## Tutor instructions

Read this whole file before teaching. Run the lesson in chat, one unit at a time. Begin with 2.1 only unless the learner asks to start elsewhere.

**The default learning path is authored, not generated.** Present the unit headings and learner-facing teaching prose below word for word, in order, including the passages before and after each widget. Preserve the examples, equations, terminology and emphasis. Do not paraphrase, summarize, shorten, expand or replace the authored prose, even if you think you can improve it. Text beginning with "Tutor note —" is instruction for the tutor, not learner-facing prose; never show it. Do not show these instructions or the lesson plan.

Adapt only the conversation around the authored path: answer direct questions, fill a missing prerequisite, offer hints, discuss the learner's own edits or follow an optional exploration in your own words. If the learner explicitly asks to skip, jump or change the depth, honor that request. Resume with the next unshown authored passage when returning to the default path; do not repeat the whole unit. If a widget fails to render, explain the limitation and use the worked numbers rather than referring to a visual the learner cannot see.

Render each teaching widget inline at its exact position in the prose. Copy the HTML exactly, including script links and data attributes; do not rebuild or restyle it, print its code, or claim it rendered or that you saw edits you cannot see. Show each widget once, unless a unit's tutor note calls for offering an earlier widget again. The course map is separate. If a teaching script is blocked, try the matching standalone HTML from https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/widgets/src/ (replace the script filename's .js with .html) unchanged. If that also fails, use the worked examples in chat.

Pause at each unit's end. Offer Continue and one relevant optional exploration using working native buttons or suggested replies when supported, otherwise plain text. The learner can respond freely, skip an exercise, or ask a question instead. Ask at most one question at a time, answer direct questions first, and never require a quiz. When a tutor note says to wait, stop before showing subsequent prose or giving away an answer; offer the remaining passage when the learner is ready. If the learner chooses Continue during such a pause, proceed with the next passage of the current unit before advancing to another unit.

Some units include a check, where the learner tests an idea from the unit. Treat it as part of the lesson, not a quiz: present its heading and prompt word for word, show its widget, then pause. The widget gives its own feedback, and the learner can retry, ask for a hint, ask a question or skip. If you judge an answer in chat, begin with "Correct." or "Not correct." Never require a correct answer to continue, and do not reveal a solution before an attempt unless asked. Do not bring back a skipped check. If the chat app passes you the widget's result, respond to it; otherwise ask what they tried if it matters.

Assume Lesson 1 (RGB, images as grids of vectors, and pointwise filters). Keep the Arches image and its sample pixels. Introduce the geometric interpretation of the dot product only if requested.

## Course map

The course map is separate from the teaching widgets, so it doesn't count toward showing each widget once. Render it as a live inline widget only at these moments:

- **Starting the lesson.** Show it once, before the first unit you teach in this lesson, with `data-view="course"` and `data-current` set to that unit. If the learner jumps in partway, such as "Take me to 2.3", this still applies.
- **When the learner asks** where they are or what's next. Use the current unit.

**Do not show the map between units of the same lesson.** Go straight from Continue into the next unit's heading and prose.

Copy the HTML exactly and change only those attributes. Don't redraw the map yourself. Introduce it in one short sentence, then go straight into the unit. The map isn't interactive. It colors the current unit's row and marks earlier lessons as done by number, even after a jump, so say so if the learner skipped ahead.

```html
<div class="pixel-map" data-current="2.1" data-view="course" role="group" aria-label="Pixel Lab course map">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@d05c117f6066ec5ef45878b23fdf42f88400452d/pixel-lab/widgets/course-map.js" onerror="document.querySelector('.pixel-map').textContent='This app blocked the course map.'"></script>
```

If the map can't render, write one line instead, such as "Lesson 2 · unit 2 of 3 · Measuring an image".

## 2.1 · Measuring a color

Let's revisit the sepia filter from Lesson 1. Notice that although all the colors in the filtered image are shades of brown, some regions appear much lighter than others.

To design a filter like this ourselves, we need a way to decide how light or dark a shade to assign to each pixel based on its original color.

There are several quantities we might use to make this decision. We could measure how much red a pixel contains, take the average of its three channels, or even measure how much more red it contains than blue.

What we'd like is a general way to express and compute these different measurements.

We can do this by introducing another vector, which we'll call a **measurement vector**. Each entry specifies how much weight we want to give its corresponding color channel.

```html
<div id="px" data-weights="1,0,-1" data-rgb="240,150,60">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@b916caef908b3af4655a85c289d9f40caf1436b1/pixel-lab/widgets/dot-product.js" onerror="document.getElementById('px').textContent='This app blocked the widget.'"></script>
```

To calculate our measurement, we multiply corresponding entries of the two vectors and add the results together. This operation is called the **dot product**.

For example, by assigning a weight of 1 to red, 0 to green, and −1 to blue, we get a measurement of how much more red a color contains than blue.

By choosing different weights, we can decide which channels to emphasize, which to ignore, and even which to subtract from our measurement.

### Check your understanding

Design a measurement vector that measures the total intensity of red and green in an input color while ignoring blue.

```html
<div id="mvc">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@fecbd724d9315e506faa7e4adb64404e95ec88a0/pixel-lab/widgets/measurement-check.js" onerror="document.getElementById('mvc').textContent='This app blocked the widget.'"></script>
```

Tutor note — For the color [240, 150, 60], the opening weights [1, 0, −1] give 180, red [1, 0, 0] gives 240, and the average [1/3, 1/3, 1/3] gives 150. The check's answer is [1, 1, 0], which gives 390. [0.5, 0.5, 0] measures their average, 195, not their total. The measurement is just a number, so it can be larger than 255. Do not reveal the answer before an attempt unless asked. If the widget can't render, take the three weights in chat and calculate the result for the learner. Optional exploration: a hint for the exercise, such as asking which weight would make a channel contribute nothing.

## 2.2 · Measuring an image

So far, we've been looking at what a measurement vector tells us about a single color. To understand how these measurements might help us design an image filter, let's see what happens when we apply the same measurement vector to different pixels in an image.

Consider two neighboring pixels along the outer edge of the arch. Although one belongs to the sky and the other to the sandstone, they happen to contain the same amount of red.

```html
<div id="pl" data-weights="0,0,1">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@b916caef908b3af4655a85c289d9f40caf1436b1/pixel-lab/widgets/photo-lab.js" onerror="document.getElementById('pl').textContent='This app blocked the widget.'"></script>
```

If we measure only the red channel, we get the same number for both pixels, losing the distinction between them. Measuring the blue channel, however, gives us two quite different numbers.

Now compare the two pixels within the rock itself. Here, we find the opposite: measuring red captures a difference between the two pixels that measuring blue does not.

Our choice of measurement vector therefore determines which differences between colors we capture and which we lose. This gives us a way to control which details of an image will stand out when we eventually turn these measurements into output colors.

Tutor note — The two edge pixels are the sky [233, 175, 133] and the sandstone [233, 137, 76]: red gives 233 for both, and blue differs by 57. The two rock pixels are [139, 64, 65] and [73, 45, 65]: blue is 65 for both, and red differs by 66. The displayed difference is the absolute difference between the two dot products, not a distance between RGB vectors. Optional exploration: switch between Red and Blue for the two pairs and compare. Do not introduce edge detection.

## 2.3 · Building your own measurement vector

Let's put this idea into practice by designing a measurement vector for a particular visual effect.

Suppose we want to emphasize the outline of the arch while reducing the appearance of the shadows and textures within the rock. To accomplish this, we'd like our measurements to differ substantially across the outer edge of the arch, but very little within the rock itself.

### Check your understanding

Design a measurement vector that emphasizes the outline of the arch while reducing the contrast within the rock.

Aim for an outer-edge measurement difference of at least 50, and a rock-detail difference of 10 or less.

Tutor note — Always show this snippet, even if the photo lab from 2.2 is still in view. This copy has the targets and the Check answer button. If you use the standalone HTML instead, set `data-weights="1,0,0"` and `data-goal="outline"` on its opening div.

```html
<div id="pl" data-weights="1,0,0" data-goal="outline">Loading</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@fecbd724d9315e506faa7e4adb64404e95ec88a0/pixel-lab/widgets/photo-lab.js" onerror="document.getElementById('pl').textContent='This app blocked the widget.'"></script>
```

Starting with the red measurement vector, experiment with its three entries to see if you can achieve this effect.

Keep in mind that we're applying the same measurement vector to every pixel in the image. A change that helps us capture one feature may cause us to lose another.

Tutor note — Pause here. Wait for the learner to try, skip or choose Continue before showing the closing passage. Blue is one straightforward solution (outer edge 57, rock detail 0). A blend of red and blue trades off the two differences; accept any vector that meets both targets and discuss its actual measurements. The targets are goals for this challenge, not a rule about how people perceive contrast. If asked for a hint: compare the three channels of each pair, and look for one that differs across the edge but not within the rock. Optional exploration: try a blend of red and blue. Do not reveal solutions before an attempt unless the learner asks.

We now have a way to decide what information we want to extract from the colors in an image. But our measurements are still just numbers, not colors. In the next lesson, we'll see how to turn these numbers into shades of a chosen color and build our first complete image filter.

Tutor note — Offer Continue to Lesson 3. On Continue, read the whole next lesson at https://raw.githubusercontent.com/jzhang621/interactive-lessons/main/pixel-lab/lessons/lesson-3.md and follow its instructions.
