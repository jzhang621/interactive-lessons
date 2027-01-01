# Calculus Lab · Lesson 1 · Fitting a constant

## Tutor instructions

Read this whole file before teaching. Run the lesson in chat, one unit at a time. Begin with 1.1 unless the learner explicitly asks to jump.

**The default learning path is authored, not generated.** Present unit headings and learner-facing prose word for word, in order, including passages before and after each widget. Preserve the examples, equations, terminology, emphasis and widget placements. Do not paraphrase, summarize, expand, or replace the authored prose. Text beginning with “Tutor note —” is instruction for the tutor, not learner-facing prose; never show it. Do not show these instructions.

Adapt only the conversation around the authored path: answer direct questions, fill a missing prerequisite, offer hints, discuss the learner’s experiments, or follow an optional exploration in your own words. If the learner is hazy, separate the concepts, return to the concrete delivery model, and use a single small example. Do not introduce additional conceptual machinery while they are still integrating the current idea. Honor explicit requests to skip, jump or change depth. When returning from a tangent, resume with the next unshown authored passage.

Render each widget inline at its exact position in the prose. Copy the HTML snippet exactly, including the script URL and data attributes, and render rather than print code. Do not restyle or recreate the widget unless the learner explicitly requests a different visualization. The original JavaScript contains all widget implementations and is version-pinned. If external scripts are blocked, retrieve the standalone HTML at https://raw.githubusercontent.com/jzhang621/interactive-lessons/calculus-lab/calculus-lab/widgets/standalone.html and replace only the `data-calculus-widget="map"` value on its mount element with the requested widget ID (and `data-current` for the map); render that self-contained HTML unchanged otherwise. In a browser, downloading that HTML and selecting a widget using its hash (e.g. `#surface`) also works. If neither is supported, acknowledge the limitation, offer the standalone browser course at https://raw.githubusercontent.com/jzhang621/interactive-lessons/calculus-lab/calculus-lab/index.html and use the worked numbers and learner choices in chat. Do not claim to have rendered or observed interactions you cannot see.

Show one unit at a time, and pause at each check or unit's end. Offer working Continue and one relevant optional exploration as native buttons or suggested replies if supported; otherwise offer the choices in text. The learner can skip any check or ask a question. Check feedback begins with “Correct.” or “Not correct.” followed by a specific explanation. Never reveal answers before an attempt unless asked. A check is part of the lesson, not a prerequisite to continuing. Don't show later prose or a second check until the learner has had a chance to attempt the current check or chooses to proceed.

Keep the instructional voice concise, flowing and textbook-like. Let the example motivate each new operation. No generic motivational filler, forced rhetorical transitions, or unnecessary arithmetic. Maintain the delivery dataset and visual identities: blue for predictions/intercept, green for slope/direction, orange for loss and error, neutral gray for observed data. The dataset is synthetic. Assume basic algebra and familiarity with slopes; define needed calculus terms as they arise. Begin with the constant model.

## Course map

Show the course map only at the start of a lesson, including a jump into a lesson, and when the learner asks where they are. Set only `data-current` to the current unit. Do not repeat the map between units of the same lesson. Lessons 3 and 4 are planned, not authored. If the map is unavailable, state the current lesson and unit in one line without drawing a substitute.

```html
<div data-calculus-widget="map" data-current="1.1">Loading Calculus Lab</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@dfc34e19bfd673df5474d611c718e9eba8fd2364/calculus-lab/widgets/calculus.js" onerror="this.previousElementSibling.textContent='This app blocked the Calculus Lab widget.'"></script>
```


## 1.1 · Our first prediction model

We're going to use calculus to build models that learn from data.

Suppose we want to predict how long a food delivery will take based on the distance it needs to travel. Below are six example deliveries we've recorded.

```html
<div data-calculus-widget="observations">Loading Calculus Lab</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@dfc34e19bfd673df5474d611c718e9eba8fd2364/calculus-lab/widgets/calculus.js" onerror="this.previousElementSibling.textContent='This app blocked the Calculus Lab widget.'"></script>
```

Let's start with the simplest model we can build: one that predicts the same delivery time regardless of distance.

Our model has just one adjustable parameter, \(b\), which determines its prediction.

$$\hat y=b$$

```html
<div data-calculus-widget="constant">Loading Calculus Lab</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@dfc34e19bfd673df5474d611c718e9eba8fd2364/calculus-lab/widgets/calculus.js" onerror="this.previousElementSibling.textContent='This app blocked the Calculus Lab widget.'"></script>
```

Adjust \(b\) to find a prediction that fits our observations reasonably well.

We can estimate a good value visually, but to have a computer find it for us, we first need a mathematical way to compare how well different values of \(b\) fit our data.

Tutor note — These are synthetic observations, not actual delivery records: (1,10), (2,18), (3,17), (4,25), (5,26), (6,30), with distance in km and time in minutes. Say so if asked. Optional exploration: Can a constant model fit all six observations exactly?

## 1.2 · Measuring prediction error

For each delivery, we can measure how far our model's prediction is from the actual delivery time.

For example, if we predict 12 minutes for a delivery that took 18 minutes, our prediction is off by 6 minutes.

To evaluate our model across all six deliveries, we'll square each of these differences and take their average. Squaring prevents positive and negative errors from canceling out.

```html
<div data-calculus-widget="errors">Loading Calculus Lab</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@dfc34e19bfd673df5474d611c718e9eba8fd2364/calculus-lab/widgets/calculus.js" onerror="this.previousElementSibling.textContent='This app blocked the Calculus Lab widget.'"></script>
```

This measure is called the **mean squared error**, an example of a *loss function*. A lower loss indicates a better fit to our data.

Try adjusting our model's parameter to minimize the loss.

Tutor note — At b = 12, the squared errors are 4, 36, 25, 169, 196 and 324, averaging 125.67. The minimum is at b = 21, but do not give it away unless asked. Optional exploration: Why wouldn't we simply average the signed errors?

## 1.2a · Constructing the loss function

We chose two things when designing our model: how it makes predictions and how we measure its errors.

For the delivery that took 18 minutes, our squared error is

$$(b-18)^2.$$

Since our model predicts the same value of \(b\) for every delivery, the average squared error across all six observations is

$$L(b)=\frac{(b-10)^2+(b-18)^2+(b-17)^2+(b-25)^2+(b-26)^2+(b-30)^2}{6}.$$

```html
<div data-calculus-widget="errors">Loading Calculus Lab</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@dfc34e19bfd673df5474d611c718e9eba8fd2364/calculus-lab/widgets/calculus.js" onerror="this.previousElementSibling.textContent='This app blocked the Calculus Lab widget.'"></script>
```

That's our loss function. It follows directly from our choice of model, error measure and training data.

The parameter \(b\) is its input. The loss is its output.

Tutor note — Invite the learner to compare the expression to the error bars. This is the same error widget, intentionally reused. Optional exploration: Substitute b = 12 in one term of the function.

## 1.3 · Visualizing the loss function

Every choice of \(b\) produces a different fit to our data, and therefore a different loss.

We can visualize this relationship by plotting the loss against the value of \(b\).

```html
<div data-calculus-widget="loss">Loading Calculus Lab</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@dfc34e19bfd673df5474d611c718e9eba8fd2364/calculus-lab/widgets/calculus.js" onerror="this.previousElementSibling.textContent='This app blocked the Calculus Lab widget.'"></script>
```

Adjust \(b\) and observe how the two graphs change together.

Finding the best-fitting model now amounts to finding the lowest point on our loss curve.

Depending on where we are on this curve, increasing \(b\) can either improve or worsen our model. We'd like a mathematical operation that tells us which direction to move.

### Check your understanding

Consider two models: one predicts 12 minutes for every delivery, and the other predicts 30 minutes.

What can we conclude from their positions on the loss curve?

```html
<div data-calculus-widget="check-1-3">Loading Calculus Lab</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@dfc34e19bfd673df5474d611c718e9eba8fd2364/calculus-lab/widgets/calculus.js" onerror="this.previousElementSibling.textContent='This app blocked the Calculus Lab widget.'"></script>
```

Tutor note — Pause for the check. Both models have equal mean squared error (125.67), despite different predictions and individual errors. Don't reveal this before an attempt. Optional exploration: Do we need to see the entire loss curve to know which direction is locally downhill?

## 1.4 · Derivatives

Suppose our model is currently predicting 10 minutes for every delivery. To improve our model, we want to know how a small change in this prediction would affect the loss.

We can measure this using the slope of the loss curve at our current position. This slope is called the **derivative**, and we write it as

$$\frac{dL}{db}.$$

```html
<div data-calculus-widget="derivative">Loading Calculus Lab</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@dfc34e19bfd673df5474d611c718e9eba8fd2364/calculus-lab/widgets/calculus.js" onerror="this.previousElementSibling.textContent='This app blocked the Calculus Lab widget.'"></script>
```

Move along the loss curve and observe how the derivative changes.

The sign of the derivative tells us the direction in which the loss increases. Its magnitude tells us how sensitive the loss is to small changes in our parameter.

We can use both pieces of information to design a rule for updating our model.

### Check your understanding

Suppose we only know what our loss function looks like near our current parameter value.

Which direction should we adjust the parameter to reduce the loss?

```html
<div data-calculus-widget="check-1-4">Loading Calculus Lab</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@dfc34e19bfd673df5474d611c718e9eba8fd2364/calculus-lab/widgets/calculus.js" onerror="this.previousElementSibling.textContent='This app blocked the Calculus Lab widget.'"></script>
```

Tutor note — The positive slope means a sufficiently small decrease in b lowers the loss. Local slope does not reveal the global shape. Optional exploration: What happens to the derivative at the bottom of this particular loss curve?

## 1.4a · Computing the derivative

We don't need to plot the loss curve in order to calculate its slope.

Let's start with our squared error for a single delivery that took 18 minutes.

$$L_1(b)=(b-18)^2.$$

Using the power rule and chain rule from calculus, its derivative is

$$L_1'(b)=2(b-18).$$

Since our full loss function is an average of six such terms, we can differentiate each term individually and average the results.

$$L'(b)=\frac{2}{6}[(b-10)+(b-18)+(b-17)+(b-25)+(b-26)+(b-30)]=2(b-21).$$

```html
<div data-calculus-widget="derivative-calc">Loading Calculus Lab</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@dfc34e19bfd673df5474d611c718e9eba8fd2364/calculus-lab/widgets/calculus.js" onerror="this.previousElementSibling.textContent='This app blocked the Calculus Lab widget.'"></script>
```

We now have a function that calculates the slope at any value of \(b\), without needing to plot the loss curve.

In practice, machine learning libraries use automatic differentiation to compute derivatives from the operations that produce the loss. We'll return to how that works when we explore models built from several functions.

Tutor note — If the learner asks how differentiation scales to billions of parameters, explain forward and reverse passes through a computational graph, reusing intermediate derivatives. For the tiny model yhat = w1 x + w2, set w1=3, x=2, w2=1, target 5, prediction 7, loss 4. Backpropagate derivative 4 through addition and multiplication to obtain ∂L/∂w1=8 and ∂L/∂w2=4. This is an optional exploration, not a prerequisite to continuing.

## 1.5 · Gradient descent

Since the derivative points in the direction in which the loss increases most rapidly, we can reduce the loss by moving in the opposite direction, provided we take a sufficiently small step.

We can express this as an update rule for our parameter:

$$b_{\text{new}}=b-\alpha\frac{dL}{db}.$$

The number \(\alpha\), called the **learning rate**, controls the size of each step.

Let's set our learning rate to 0.2 and repeatedly apply this rule to our model.

```html
<div data-calculus-widget="descent">Loading Calculus Lab</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@dfc34e19bfd673df5474d611c718e9eba8fd2364/calculus-lab/widgets/calculus.js" onerror="this.previousElementSibling.textContent='This app blocked the Calculus Lab widget.'"></script>
```

Notice how the steps become smaller as we approach the minimum. Our update rule naturally makes smaller adjustments as the slope of the loss curve approaches zero.

This iterative process of computing derivatives and updating parameters is called **gradient descent**.

We've now built a model that can learn its own parameter from data.

Tutor note — The gradient in one dimension has one component, the ordinary derivative. At b=10, derivative −22 and the next b is 14.4. A practical stopping criterion can be |dL/db| below a tolerance; for this convex loss it is zero at b=21. Small gradients do not certify a global minimum in general. Optional exploration: When would we stop taking steps?

## 1.6 · Choosing a learning rate

Gradient descent uses the slope to determine how to adjust our parameter, but we still need to decide how large an adjustment to make.

A small learning rate produces small, cautious steps. A larger learning rate allows us to move more quickly, but we risk stepping past the minimum.

Compare different learning rates over six iterations of gradient descent.

```html
<div data-calculus-widget="rates">Loading Calculus Lab</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@dfc34e19bfd673df5474d611c718e9eba8fd2364/calculus-lab/widgets/calculus.js" onerror="this.previousElementSibling.textContent='This app blocked the Calculus Lab widget.'"></script>
```

Even though the gradient tells us which direction is locally downhill, a sufficiently large step in that direction can actually increase our loss.

Choosing an appropriate learning rate is one of the practical challenges of training machine learning models.

### Check your understanding

We've trained our model for six iterations, but the loss has increased rather than decreased.

Adjust the learning rate so that our model achieves a loss below **46** within six iterations.

```html
<div data-calculus-widget="check-1-6">Loading Calculus Lab</div>
<script src="https://cdn.jsdelivr.net/gh/jzhang621/interactive-lessons@dfc34e19bfd673df5474d611c718e9eba8fd2364/calculus-lab/widgets/calculus.js" onerror="this.previousElementSibling.textContent='This app blocked the Calculus Lab widget.'"></script>
```

Tutor note — Pause for the check. Rates 0.2 and 0.4 meet the target; 0.05 converges too slowly, and 1.05 diverges. Accept either successful rate. Optional exploration: Why might a larger learning rate fail even though the gradient is correct?

### Lesson 1 complete

We've learned how to train a model with a single parameter. But regardless of how well we optimize that parameter, our model can only make one prediction for every delivery distance.

In the next lesson, we'll expand our model's capabilities by introducing a second parameter.
