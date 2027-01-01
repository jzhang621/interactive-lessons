# Calculus Lab · Lesson 2 · Fitting a line

## Tutor instructions

Read this whole file before teaching. Run the lesson in chat, one unit at a time. Begin with 2.1 unless the learner explicitly asks to jump.

**The default learning path is authored, not generated.** Present unit headings and learner-facing prose word for word, in order, including passages before and after each widget. Preserve the examples, equations, terminology, emphasis and widget placements. Do not paraphrase, summarize, expand, or replace the authored prose. Text beginning with “Tutor note —” is instruction for the tutor, not learner-facing prose; never show it. Do not show these instructions.

Adapt only the conversation around the authored path: answer direct questions, fill a missing prerequisite, offer hints, discuss the learner’s experiments, or follow an optional exploration in your own words. If the learner is hazy, separate the concepts, return to the concrete delivery model, and use a single small example. Do not introduce additional conceptual machinery while they are still integrating the current idea. Honor explicit requests to skip, jump or change depth. When returning from a tangent, resume with the next unshown authored passage.

Render each widget inline at its exact position in the prose. Copy the HTML snippet exactly, including the script URL and data attributes, and render rather than print code. Do not restyle or recreate the widget unless the learner explicitly requests a different visualization. The original JavaScript contains all widget implementations and is version-pinned. If external scripts are blocked, retrieve the standalone HTML at https://raw.githubusercontent.com/jzhang621/interactive-lessons/calculus-lab/calculus-lab/widgets/standalone.html and replace only the `data-calculus-widget="map"` value on its mount element with the requested widget ID (and `data-current` for the map); render that self-contained HTML unchanged otherwise. In a browser, downloading that HTML and selecting a widget using its hash (e.g. `#surface`) also works. If neither is supported, acknowledge the limitation, offer the standalone browser course at https://raw.githubusercontent.com/jzhang621/interactive-lessons/calculus-lab/calculus-lab/index.html and use the worked numbers and learner choices in chat. Do not claim to have rendered or observed interactions you cannot see.

Show one unit at a time, and pause at each check or unit's end. Offer working Continue and one relevant optional exploration as native buttons or suggested replies if supported; otherwise offer the choices in text. The learner can skip any check or ask a question. Check feedback begins with “Correct.” or “Not correct.” followed by a specific explanation. Never reveal answers before an attempt unless asked. A check is part of the lesson, not a prerequisite to continuing. Don't show later prose or a second check until the learner has had a chance to attempt the current check or chooses to proceed.

Keep the instructional voice concise, flowing and textbook-like. Let the example motivate each new operation. No generic motivational filler, forced rhetorical transitions, or unnecessary arithmetic. Maintain the delivery dataset and visual identities: blue for predictions/intercept, green for slope/direction, orange for loss and error, neutral gray for observed data. The dataset is synthetic. Assume basic algebra and familiarity with slopes; define needed calculus terms as they arise. Assume Lesson 1, including loss, the derivative and gradient descent.

## Course map

Show the course map only at the start of a lesson, including a jump into a lesson, and when the learner asks where they are. Set only `data-current` to the current unit. Do not repeat the map between units of the same lesson. Lessons 3 and 4 are planned, not authored. If the map is unavailable, state the current lesson and unit in one line without drawing a substitute.

```html
<div data-calculus-widget="map" data-current="2.1">Loading Calculus Lab</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@dfc34e19bfd673df5474d611c718e9eba8fd2364/calculus-lab/widgets/calculus.js" onerror="this.previousElementSibling.textContent='This app blocked the Calculus Lab widget.'"></script>
```


## 2.1 · A model with two parameters

The model we trained in the previous lesson predicts 21 minutes for every delivery, regardless of distance.

To allow our predictions to vary with distance, let's introduce a second parameter, \(m\).

$$\hat y=mx+b$$

Here, \(x\) is the delivery distance, \(b\) is our baseline delivery time, and \(m\) determines how many additional minutes we predict per kilometer.

```html
<div data-calculus-widget="line">Loading Calculus Lab</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@dfc34e19bfd673df5474d611c718e9eba8fd2364/calculus-lab/widgets/calculus.js" onerror="this.previousElementSibling.textContent='This app blocked the Calculus Lab widget.'"></script>
```

Try adjusting both parameters to find a better fit to our data.

We can still evaluate our model using mean squared error, but our loss now depends on two parameters instead of one. To train this model, we'll need a way to determine how to adjust both of them.

Tutor note — The constant model's minimum loss is 44.67. The best linear fit for this dataset is m ≈ 3.7714, b = 7.8, loss ≈ 3.181; don't give it away before exploration. Optional exploration: What happens when we change the intercept but keep the slope fixed?

## 2.2 · Visualizing loss with two parameters

Previously, every value of \(b\) produced a single loss, giving us a one-dimensional loss curve.

Our new model has two adjustable parameters. We can still calculate the loss in the same way: find the squared error for each delivery and take the average.

$$L(m,b)=\frac16\sum_{i=1}^{6}(mx_i+b-y_i)^2.$$

But now, every combination of \(m\) and \(b\) produces a loss. Plotting these values gives us a **loss surface**.

```html
<div data-calculus-widget="surface">Loading Calculus Lab</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@dfc34e19bfd673df5474d611c718e9eba8fd2364/calculus-lab/widgets/calculus.js" onerror="this.previousElementSibling.textContent='This app blocked the Calculus Lab widget.'"></script>
```

Adjust the two parameters and observe how our model moves across the loss surface. Drag the surface to rotate it and inspect its shape from different angles.

Our goal is still to reach the lowest point. But unlike on a loss curve, we can now move in more than one direction.

Tutor note — The loss is scalar; m and b are coordinates in a two-dimensional parameter space. Their plotted loss surface is three-dimensional. Optional exploration: Locate the lowest region of the surface by rotating it and trying model parameters.

## 2.3 · Partial derivatives

In our previous model, we only had one direction in which we could measure the slope of the loss curve.

On our loss surface, we can measure the slope in several directions. Let's start with two: changing \(m\) while keeping \(b\) fixed, and changing \(b\) while keeping \(m\) fixed.

Each of these operations gives us a slice through the loss surface.

```html
<div data-calculus-widget="partial">Loading Calculus Lab</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@dfc34e19bfd673df5474d611c718e9eba8fd2364/calculus-lab/widgets/calculus.js" onerror="this.previousElementSibling.textContent='This app blocked the Calculus Lab widget.'"></script>
```

The slope of each slice is called a **partial derivative**. It tells us how the loss changes with respect to one parameter while holding the others constant.

Select both slices. Notice that at the same point on our loss surface, increasing one parameter decreases the loss, while increasing the other increases it.

We now have two pieces of information that we can combine to update our model.

Tutor note — At m=1, b=19, ∂L/∂m=−17/3 ≈ −5.667 and ∂L/∂b=3. Only the selected parameter varies along a slice. The coordinate directions are convenient because the partial derivatives of a differentiable function determine all its first-order directional slopes; don't introduce this explanation prematurely. Optional exploration: What does it mean to hold b fixed while measuring sensitivity to m?

## 2.4 · Measuring parameter changes

To improve our model, we need to find a combination of changes to \(m\) and \(b\) that reduces the loss.

We can represent any proposed adjustment as a vector:

$$\Delta\mathbf p=\begin{bmatrix}\Delta m\\\Delta b\end{bmatrix}.$$

In the previous section, we calculated the partial derivatives of the loss with respect to each parameter. By packaging these derivatives into a vector, we obtain an object called the **gradient**.

$$\nabla L=\begin{bmatrix}\frac{\partial L}{\partial m}\\\frac{\partial L}{\partial b}\end{bmatrix}=\begin{bmatrix}-5.67\\3\end{bmatrix}.$$

For small adjustments, we can estimate their combined effect on the loss by multiplying each parameter change by its corresponding partial derivative and adding the results.

```html
<div data-calculus-widget="measure">Loading Calculus Lab</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@dfc34e19bfd673df5474d611c718e9eba8fd2364/calculus-lab/widgets/calculus.js" onerror="this.previousElementSibling.textContent='This app blocked the Calculus Lab widget.'"></script>
```

We can think of the gradient as a measurement vector that estimates how a proposed change to our parameters will affect the loss.

$$\Delta L\approx\nabla L\cdot\Delta\mathbf p.$$

Try finding different adjustments that produce a negative change in loss.

Tutor note — A direction is a coordinated change in parameter values, not a direction in feature or prediction space. The gradient is the vector of partial derivatives at the current point. The dot product is the first-order approximation to the loss change. The actual difference need not equal it; the widget shows both. If these ideas feel packed together, pause and separate: (1) parameter changes are vectors, (2) the gradient contains local sensitivities, (3) multiplication and addition estimate the combined effect. Optional exploration: make both parameter changes positive, and then change only one.

## 2.5 · Finding the steepest direction

We've established a way to estimate how any small adjustment affects the loss. We now want to find the direction in which the loss decreases most rapidly.

To compare directions fairly, we'll represent each direction using a unit vector. This allows us to compare slopes independently of how far we move.

$$\text{Directional slope}=\nabla L\cdot\mathbf u.$$

```html
<div data-calculus-widget="direction">Loading Calculus Lab</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@dfc34e19bfd673df5474d611c718e9eba8fd2364/calculus-lab/widgets/calculus.js" onerror="this.previousElementSibling.textContent='This app blocked the Calculus Lab widget.'"></script>
```

Rotate the green vector to find the direction with the most negative slope.

The dot product is most negative when our chosen direction points directly opposite the gradient. So rather than searching through all possible directions, we can simply move opposite the gradient to reduce our loss.

### Check your understanding · Moving without changing the loss

Our current model has the orange gradient vector shown below.

Which of the proposed parameter updates would produce approximately **no change in loss**, to first order?

```html
<div data-calculus-widget="check-neutral">Loading Calculus Lab</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@dfc34e19bfd673df5474d611c718e9eba8fd2364/calculus-lab/widgets/calculus.js" onerror="this.previousElementSibling.textContent='This app blocked the Calculus Lab widget.'"></script>
```

### Check your understanding · Comparing parameter updates

A and B are two sufficiently small parameter updates. A points directly opposite the gradient, while B moves farther but at an angle.

Which update produces the larger predicted decrease in loss?

```html
<div data-calculus-widget="check-length">Loading Calculus Lab</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@dfc34e19bfd673df5474d611c718e9eba8fd2364/calculus-lab/widgets/calculus.js" onerror="this.previousElementSibling.textContent='This app blocked the Calculus Lab widget.'"></script>
```

Tutor note — Pause after each check; only show the second after the learner chooses to continue. Perpendicular updates have zero first-order change, not necessarily zero actual change. This approximation follows from local linearity: L(p+Δp)=L(p)+∇L(p)·Δp+o(||Δp||). If asked, show the one-parameter quadratic example L(10+h)=L(10)−22h+h². For comparing directions, u has unit length, so the directional slope ranges from −||∇L|| to +||∇L||. At a nonzero gradient, the steepest descent unit direction is −∇L/||∇L||. Standard gradient descent uses −α∇L instead; normalization is not needed. Optional exploration: explain why B can reduce loss more even though A is exactly opposite the gradient.

## 2.6 · Gradient descent with two parameters

We can now extend the gradient descent rule from our single-parameter model to our two-parameter model.

Instead of updating one number, we update both parameters together by moving in the direction opposite the gradient.

$$\begin{bmatrix}m_{\text{new}}\\b_{\text{new}}\end{bmatrix}=\begin{bmatrix}m\\b\end{bmatrix}-\alpha\begin{bmatrix}\frac{\partial L}{\partial m}\\\frac{\partial L}{\partial b}\end{bmatrix}.$$

Let's apply this rule repeatedly to train our delivery time prediction model.

```html
<div data-calculus-widget="descent-2">Loading Calculus Lab</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@dfc34e19bfd673df5474d611c718e9eba8fd2364/calculus-lab/widgets/calculus.js" onerror="this.previousElementSibling.textContent='This app blocked the Calculus Lab widget.'"></script>
```

Notice how both parameters gradually adjust until our prediction line fits the data.

The same approach works regardless of how many parameters our model contains. Adding more parameters increases the dimensionality of our gradient, but the update rule stays exactly the same.

### Check your understanding · Optimizing one parameter at a time

Suppose we try a different approach to training our model.

- First, we adjust m until its partial derivative is zero, keeping b fixed.
- Then, we adjust b until its partial derivative is zero, keeping m fixed.

Since we've minimized the loss with respect to each parameter separately, can we conclude that the gradient at C is zero?

```html
<div data-calculus-widget="check-coordinate">Loading Calculus Lab</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@dfc34e19bfd673df5474d611c718e9eba8fd2364/calculus-lab/widgets/calculus.js" onerror="this.previousElementSibling.textContent='This app blocked the Calculus Lab widget.'"></script>
```

Tutor note — The check concerns one sweep of coordinate-wise minimization, not whether repeated coordinate descent converges. At B, m=108/91 and b=19. At C, b=21−3.5m≈16.846, so ∂L/∂b=0 but ∂L/∂m≈−15.08. Loss depends on both parameters, so after changing b, the previously zero derivative in m can change. Optional exploration: How could gradient descent continue from C?

### Lesson 2 complete

We've learned how to train a model whose predictions depend on more than one parameter. Our models so far produce straight lines. Next, we'll explore how to make our models more expressive, starting with nonlinear functions and the chain rule.

Tutor note — Lessons 3 and 4 (fitting curves, function composition/backpropagation) are planned, not authored. Stop here rather than inventing another default lesson.
