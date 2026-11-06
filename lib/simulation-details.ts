export type SimulationDetail = {
  overview: string;
  objectives: string[];
  articleSlug?: string;
  cheatsheetSlug?: string;
};

/**
 * Server-rendered explanatory copy for each simulation page.
 * Kept in a plain data module so the page shell, Markdown negotiation,
 * and the verification script all describe the same simulation.
 */
export const simulationDetails: Record<string, SimulationDetail> = {
  "gradient-descent": {
    overview:
      "Gradient descent is the workhorse optimizer behind most machine learning models. It repeatedly measures the slope of a loss function and takes a small step in the direction that reduces error. This simulation lets you watch those steps happen on a live loss surface, so you can see why a learning rate that is too small crawls, while one that is too large overshoots or diverges.",
    objectives: [
      "Relate the learning rate to the size and stability of each update.",
      "Recognize convergence, oscillation, and divergence on a loss curve.",
      "Explain how local minima and saddle points affect optimization.",
    ],
    articleSlug: "gradient-descent",
    cheatsheetSlug: "gradient-descent",
  },
  "least-squares": {
    overview:
      "Ordinary least squares chooses the line that minimizes the sum of squared vertical distances between data points and the prediction. Dragging points in this simulation shows how a single outlier can pull the best-fit line, and why squared error makes large mistakes especially expensive.",
    objectives: [
      "Connect the squared residuals to the fitted regression line.",
      "Observe how outliers change the slope and intercept.",
      "Compare the least-squares fit with a line fitted by eye.",
    ],
    articleSlug: "least-squares",
    cheatsheetSlug: "least-squares",
  },
  "linear-regression": {
    overview:
      "Linear regression models a numeric target as a weighted sum of input features. By adding, moving, and removing points, you can see how the regression line responds to the data and how the residuals reveal whether a straight line is an appropriate model.",
    objectives: [
      "Read a regression line as a prediction rule.",
      "See how sample points influence the fitted slope and intercept.",
      "Decide when a linear model is too simple for the data.",
    ],
    articleSlug: "linear-regression",
    cheatsheetSlug: "linear-regression",
  },
  "polynomial-regression": {
    overview:
      "Polynomial regression adds powers of the input feature so a linear model can fit curved relationships. This interactive plot makes the bias-variance trade-off visible: a low-degree curve underfits, a sensible degree captures the pattern, and a very high degree starts chasing noise.",
    objectives: [
      "Compare underfitting, a good fit, and overfitting on one dataset.",
      "Explain how model degree changes flexibility.",
      "Recognize when extra complexity hurts generalization.",
    ],
    articleSlug: "polynomial-regression",
    cheatsheetSlug: "polynomial-regression",
  },
  "logistic-regression": {
    overview:
      "Logistic regression turns a linear score into a probability with the sigmoid function, then classifies examples using a decision threshold. Adjusting the boundary and threshold in this simulation shows how classification errors trade off against confidence and how class overlap limits achievable accuracy.",
    objectives: [
      "Map a linear score to a probability between zero and one.",
      "See how the decision threshold changes precision and recall.",
      "Explain why overlapping classes cannot be separated perfectly.",
    ],
    articleSlug: "logistic-regression",
    cheatsheetSlug: "logistic-regression",
  },
  "logistic-function": {
    overview:
      "The logistic function, also called the sigmoid, converts any real-valued score into a number between zero and one. Its S-shaped curve is the bridge between linear regression and binary classification. In this visualizer you can change the weight and bias to see how the curve steepens, flattens, and shifts, which is exactly what a logistic model learns during training.",
    objectives: [
      "Explain the role of the weight and bias in the sigmoid formula.",
      "Predict how changing each parameter moves the curve.",
      "Connect the curve's output to class probabilities and thresholds.",
    ],
    articleSlug: "logistic-regression",
    cheatsheetSlug: "logistic-regression",
  },
  "logistic-training": {
    overview:
      "This simulation follows logistic regression through training rather than showing only the final boundary. Each update nudges the weights to reduce log loss, and the loss curve records whether learning is progressing. Watching the weights move makes the link between gradient descent, probability, and classification concrete.",
    objectives: [
      "Watch log loss fall as the model updates its weights.",
      "Relate weight changes to movement of the decision boundary.",
      "Spot when the learning rate makes training unstable.",
    ],
    articleSlug: "logistic-regression",
    cheatsheetSlug: "logistic-regression",
  },
  "kernel-trick": {
    overview:
      "The kernel trick lets a linear model behave like a nonlinear one without explicitly computing high-dimensional coordinates. This visualization shows data being lifted into a feature space where a straight boundary can separate classes that were tangled in the original space.",
    objectives: [
      "Describe why some data is not linearly separable in its original space.",
      "See how a feature transformation creates a separating plane.",
      "Connect the visual lift to kernel functions used in practice.",
    ],
    articleSlug: "kernel-trick",
    cheatsheetSlug: "kernel-trick",
  },
  "k-nearest-neighbors": {
    overview:
      "K-nearest neighbors classifies a point by looking at the labels of its closest training examples. Moving the query point, changing k, and switching distance metrics shows how local voting works and why feature scaling can completely change which neighbors are considered close.",
    objectives: [
      "Explain how the value of k smooths or sharpens a boundary.",
      "Compare distance metrics and their effect on voting.",
      "Show why unscaled features can dominate distance calculations.",
    ],
    articleSlug: "k-nearest-neighbors",
    cheatsheetSlug: "k-nearest-neighbors",
  },
  "decision-trees": {
    overview:
      "A decision tree learns a sequence of yes-or-no splits that partition data into purer groups. Growing a tree one split at a time reveals the greedy choices behind Gini impurity and entropy, and pushing depth shows how a flexible tree can memorize noise instead of learning a general rule.",
    objectives: [
      "Trace how each split changes class purity.",
      "Relate tree depth to overfitting.",
      "Explain why pruning and validation matter for trees.",
    ],
    articleSlug: "decision-trees",
    cheatsheetSlug: "decision-trees",
  },
  "naive-bayes": {
    overview:
      "Naive Bayes combines prior probabilities with evidence from individual features to produce a posterior probability. The detective metaphor is intentional: each word or clue updates the odds. Tuning priors and smoothing shows how the model behaves with strong assumptions and sparse data.",
    objectives: [
      "Update class odds as new evidence arrives.",
      "See how priors change the starting belief.",
      "Explain why smoothing prevents zero-probability predictions.",
    ],
    articleSlug: "naive-bayes",
    cheatsheetSlug: "naive-bayes",
  },
  "naive-bayes-gaussian": {
    overview:
      "Gaussian Naive Bayes models each feature as a normal distribution per class. Dragging class blobs changes the means and spreads that define those distributions, and the decision boundary shows where the posterior probabilities cross. It is a compact way to see the assumptions behind a fast probabilistic classifier.",
    objectives: [
      "Connect class means and variances to the Gaussian model.",
      "See where the two class posteriors cross.",
      "Recognize when the Gaussian assumption is a poor fit.",
    ],
    articleSlug: "naive-bayes",
    cheatsheetSlug: "naive-bayes",
  },
  "svr-visualizer": {
    overview:
      "Support vector regression fits a tube of acceptable error around the prediction and ignores points that fall inside it. The remaining support vectors define the margin. This simulation shows how epsilon, the regularization parameter, and kernel choice change the shape and smoothness of the fitted function.",
    objectives: [
      "Explain what the epsilon tube represents.",
      "Identify support vectors and their effect on the fit.",
      "Compare linear and nonlinear SVR behavior.",
    ],
    articleSlug: "svr",
    cheatsheetSlug: "svr",
  },
  "svr-kernel-lift": {
    overview:
      "This visualization lifts curved regression data into a higher-dimensional space where a flat plane can fit it. Projecting that plane back into the original space produces the nonlinear curve you see. It is the clearest way to understand why kernels let linear algorithms model curved relationships.",
    objectives: [
      "See how a feature lift linearizes a curved problem.",
      "Connect the high-dimensional plane to the original-space curve.",
      "Explain the intuition shared by kernel SVMs and SVR.",
    ],
    articleSlug: "svr",
    cheatsheetSlug: "svr",
  },
};

export function getSimulationDetail(slug: string): SimulationDetail | undefined {
  return simulationDetails[slug];
}
