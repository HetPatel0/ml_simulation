export type CheatsheetParam = {
  name: string;
  type: string;
  default: string;
  description: string;
  impact?: string;
};

export type CheatsheetVariant = {
  name: string;
  api: string;
  bestFor: string;
  note?: string;
};

export type CheatsheetCompare = {
  versus: string;
  difference: string;
};

export type CheatsheetSource = {
  label: string;
  url: string;
};

export type Cheatsheet = {
  slug: string;
  title: string;
  description: string;
  badge: string;
  image: string;
  hero: string;
  /** Tailwind aspect class matching the hero image ratio (default aspect-video). */
  heroAspect?: string;
  category: "regression" | "classification" | "beginner" | "advanced";
  params: CheatsheetParam[];
  snippet: { title: string; language: string; code: string };
  simSlug?: string;
  articleSlug?: string;
  tips: string[];
  variants: CheatsheetVariant[];
  vsOthers: CheatsheetCompare[];
  pitfalls: string[];
  sources: CheatsheetSource[];
};

export const cheatsheets: Record<string, Cheatsheet> = {
  "linear-regression": {
    slug: "linear-regression",
    title: "Linear Regression Cheatsheet",
    description: "sklearn LinearRegression params, assumptions, and copy-paste snippets.",
    badge: "Regression",
    image: "/images/cheatsheet/thumbnail/linear-regression.webp",
    hero: "/images/cheatsheet/articles/linear-regression.webp",
    heroAspect: "aspect-[3/2]",
    category: "regression",
    articleSlug: "linear-regression",
    simSlug: "linear-regression",
    params: [
      { name: "fit_intercept", type: "bool", default: "True", description: "Whether to calculate the intercept for the model.", impact: "Set False only if data is already centered." },
      { name: "copy_X", type: "bool", default: "True", description: "Whether X is copied or overwritten.", impact: "False saves memory on large arrays." },
      { name: "n_jobs", type: "int | None", default: "None", description: "Cores used for computation.", impact: "Use -1 for all cores on large problems." },
      { name: "positive", type: "bool", default: "False", description: "Force coefficients to be positive.", impact: "Useful when domain knowledge says effects are non-negative." },
    ],
    snippet: {
      title: "LinearRegression quickstart",
      language: "python",
      code: `from sklearn.linear_model import LinearRegression\nfrom sklearn.model_selection import train_test_split\n\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)\nmodel = LinearRegression()\nmodel.fit(X_train, y_train)\nprint("R²:", model.score(X_test, y_test))`,
    },
    tips: ["Scale features when comparing coefficients.", "Check residual plots before trusting R².", "Outliers pull the line, so try the Least Squares sim."],
    variants: [
      { name: "Plain OLS", api: "sklearn.linear_model.LinearRegression", bestFor: "Few features, low noise, need interpretable coefficients", note: "Closed-form least squares — no regularization, uses scipy/DGGLSD via BLAS" },
      { name: "Ridge (L2)", api: "sklearn.linear_model.Ridge", bestFor: "Many correlated features; defaults on almost any tabular problem", note: "Shrinks coefficients toward 0, never exactly 0; usually beats OLS on test data" },
      { name: "Lasso (L1)", api: "sklearn.linear_model.Lasso", bestFor: "Feature selection — drives *some* coefficients to exactly 0", note: "Unstable when features are correlated; consider LassoLars for high-dim data" },
      { name: "ElasticNet", api: "sklearn.linear_model.ElasticNet", bestFor: "Correlated features + you still want sparsity", note: "Mixes L1 and L2 via l1_ratio; random_state needed when selection='random'" },
      { name: "Bayesian Ridge", api: "sklearn.linear_model.BayesianRidge", bestFor: "Small datasets, want uncertainty-aware coefficients", note: "Tunes regularization automatically; no alpha-grid search needed" },
      { name: "Robust regression", api: "sklearn.linear_model.{HuberRegressor, RANSACRegressor, TheilSenRegressor}", bestFor: "Data with outliers", note: "Huber down-weights outliers; RANSAC refits until consensus; Theil-Sen for median-slope of pairs" },
    ],
    vsOthers: [
      { versus: "Ridge / Lasso", difference: "Plain OLS has no penalty — it fits the training data exactly in the least-squares sense. Ridge/Lasso trade unbiasedness for variance reduction, almost always better out-of-sample when n is small or p is large." },
      { versus: "KNN Regressor", difference: "OLS fits a *global* equation; KNN predicts the local average of neighbors. OLS is fast at predict and extrapolates; KNN needs scaling and can't extrapolate past the data range." },
      { versus: "SVR", difference: "SVR ignores errors inside an epsilon-tube and uses kernels for nonlinearity; OLS counts every squared error and is linear in features (combine with PolynomialFeatures for curves)." },
    ],
    pitfalls: [
      "Non-centered features make the intercept huge and meaningless — scale or mean-center for interpretation.",
      "Ignoring assumption checks: linearity, homoscedasticity, normal residuals, no collinearity. The RMSE/OLS score can still look fine.",
      "VIF > 10 signals multicollinearity: coefficients flip sign depending on data; use Ridge or drop features.",
      "Using R² alone: a low R² doesn't mean bad fit if noise is high; a high R² on train can just be overfit.",
    ],
    sources: [
      { label: "sklearn LinearRegression API", url: "https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LinearRegression.html" },
      { label: "sklearn Linear Models guide", url: "https://scikit-learn.org/stable/modules/linear_model.html" },
      { label: "StatQuest: Linear Regression", url: "https://www.youtube.com/watch?v=nk2CQITm_PQ&list=PLblh5JKOoLUICTaGLRoHQDuF_7q2GfuJF" },
    ],
  },
  "gradient-descent": {
    slug: "gradient-descent",
    title: "Gradient Descent Cheatsheet",
    description: "Learning rate, batch size, momentum, and convergence diagnostics.",
    badge: "Optimization",
    image: "/images/cheatsheet/thumbnail/gradient-descent.webp",
    hero: "/images/cheatsheet/articles/gradient-descent.webp",
    heroAspect: "aspect-[3/2]",
    category: "regression",
    articleSlug: "gradient-descent",
    simSlug: "gradient-descent",
    params: [
      { name: "learning_rate", type: "float", default: "0.01", description: "Step size along negative gradient.", impact: "Too high diverges, too low crawls." },
      { name: "batch_size", type: "int", default: "32", description: "Samples per gradient estimate.", impact: "Small = noisy/fast, large = stable/slow." },
      { name: "momentum", type: "float", default: "0.0", description: "Fraction of prior update carried forward.", impact: "0.9 smooths ravines." },
      { name: "max_iter", type: "int", default: "1000", description: "Max optimization steps.", impact: "Pair with tol for early stopping." },
    ],
    snippet: {
      title: "SGDRegressor quickstart",
      language: "python",
      code: `from sklearn.linear_model import SGDRegressor\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\n\nmodel = make_pipeline(StandardScaler(), SGDRegressor(max_iter=1000, tol=1e-3, penalty=None, learning_rate="constant", eta0=0.01))\nmodel.fit(X_train, y_train)`,
    },
    tips: ["Always scale before SGD.", "Plot loss vs step: flat means LR too small.", "Try the Gradient Descent sim with LR 0.001 vs 0.3."],
    variants: [
      { name: "Batch GD", api: "gradient over full training set each step", bestFor: "Small datasets, smooth convex landscapes", note: "Stable, exact gradient, but slow and memory-hungry on big data" },
      { name: "Stochastic GD", api: "sklearn.linear_model.SGDRegressor / SGDClassifier", bestFor: "Large streaming datasets, online learning", note: "Noisy steps escape shallow local minima; needs learning-rate schedule" },
      { name: "Mini-batch GD", api: "batch sizes 32-512 (default in DL frameworks)", bestFor: "The workhorse for deep learning — best speed/stability trade-off", note: "Not natively in sklearn; sklearn's SGD is per-sample" },
      { name: "SGDClassifier with log_loss", api: "sklearn.linear_model.SGDClassifier(loss='log_loss')", bestFor: "Logistic regression on millions of rows", note: "Equivalent to LogisticRegression but trickier to converge; use average=True to stabilize" },
      { name: "Adam / RMSProp / AdaGrad", api: "torch.optim.Adam (not sklearn)", bestFor: "Neural networks and sparse gradients", note: "Per-coordinate adaptive learning rates; AdamW adds decoupled weight decay" },
    ],
    vsOthers: [
      { versus: "Direct solvers (OLS/LogisticRegression lbfgs)", difference: "Linear/Logistic problems have closed-form or quasi-Newton solutions that are faster and more accurate for n < ~100k. SGD wins when data doesn't fit memory or arrives as a stream." },
      { versus: "Newton-family", difference: "Newton uses curvature for big steps but is expensive; momentum-only GD approximates it cheaply. Memory: O(1 SGD) vs O(n² Newton)." },
      { versus: "SGD with AdaGrad", difference: "Plain SGD uses one global LR; AdaGrad keeps per-feature learning rates — better when features have very different scales." },
    ],
    pitfalls: [
      "Not scaling features: SGD zigzags along the steepest-feature axis and takes forever to converge.",
      "Too-large LR: loss goes to NaN/∞. Too small: 'ConvergenceWarning' and looks converged when it isn't.",
      "Feeding unscaled data straight into SGD when features have different value ranges.",
      "Forgetting tol: sklearn stops when improvement < tol, max_iter may never be the binding constraint.",
    ],
    sources: [
      { label: "sklearn SGD User Guide", url: "https://scikit-learn.org/stable/modules/sgd.html" },
      { label: "SGDRegressor API", url: "https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.SGDRegressor.html" },
      { label: "Stanford CS229 lecture notes on GD", url: "https://cs229.stanford.edu/notes/classnotes.pdf" },
    ],
  },
  "logistic-regression": {
    slug: "logistic-regression",
    title: "Logistic Regression Cheatsheet",
    description: "C, penalty, solver, and threshold tuning for binary classification.",
    badge: "Classification",
    image: "/images/cheatsheet/thumbnail/logistic-regression.webp",
    hero: "/images/cheatsheet/articles/logistic-regression.webp",
    heroAspect: "aspect-[3/2]",
    category: "classification",
    articleSlug: "logistic-regression",
    simSlug: "logistic-regression",
    params: [
      { name: "C", type: "float", default: "1.0", description: "Inverse regularization strength.", impact: "Small C = stronger regularization." },
      { name: "penalty", type: "{l1,l2,elasticnet,None}", default: "l2", description: "Norm used for regularization.", impact: "l1 sparsifies, l2 shrinks." },
      { name: "solver", type: "str", default: "lbfgs", description: "Optimization algorithm.", impact: "liblinear for small data + l1, saga for elasticnet." },
      { name: "max_iter", type: "int", default: "100", description: "Max solver iterations.", impact: "Raise to 1000 if ConvergenceWarning." },
    ],
    snippet: {
      title: "LogisticRegression quickstart",
      language: "python",
      code: `from sklearn.linear_model import LogisticRegression\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\n\nclf = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))\nclf.fit(X_train, y_train)\nprint("acc:", clf.score(X_test, y_test))`,
    },
    tips: ["Scale features for faster convergence.", "Tune threshold, not just C, for imbalanced data.", "Check calibration before trusting probabilities."],
    variants: [
      { name: "Binary logistic", api: "sklearn.linear_model.LogisticRegression", bestFor: "Two-class problems with a clean probability output", note: "Outputs P(y=1) via the sigmoid — threshold at 0.5 by default, move it to trade precision/recall" },
      { name: "Multinomial (softmax) LR", api: "LogisticRegression(multi_class='multinomial') (default for lbfgs)", bestFor: "3+ mutually exclusive classes", note: "Fits a softmax; 'ovr' fits one binary classifier per class instead" },
      { name: "SGDClassifier (log_loss)", api: "sklearn.linear_model.SGDClassifier(loss='log_loss')", bestFor: "Very large or streaming datasets", note: "Same model class, trained incrementally — needs more tuning to converge" },
      { name: "With nonlinearity", api: "PolynomialFeatures + LogisticRegression", bestFor: "Non-linear decision boundaries you still want as a linear classifier", note: "Polynomial features transform the space, sigmoid stays linear in that space" },
      { name: "Ordinal / multi-label", api: "OrdinalRegression lib (mord) / OneVsRestClassifier", bestFor: "Ordered labels (low<med<high) or overlapping labels", note: "sklearn doesn't do ordinal natively; use MultiOutputClassifier for multi-label" },
    ],
    vsOthers: [
      { versus: "Decision Tree", difference: "Logistic draws ONE hyperplane boundary — no interactions or thresholds discovered automatically. Trees carve axis-aligned regions and need no scaling; logistic needs scaling and feature engineering but gives smooth probabilities." },
      { versus: "SVC", difference: "LinearSVC is nearly the same decision function, tuned with hinge loss instead of log-loss. Logistic gives calibrated probabilities out of the box; SVC needs CalibratedClassifierCV." },
      { versus: "Naive Bayes", difference: "NB assumes features are independent given class; logistic learns coefficient weights per feature. NB is faster and great on tiny/text data, logistic usually wins more data." },
      { versus: "Ridge/L2-ish framing", difference: "penalty='l2' isn't an option you pick for accuracy — it's what stops coefficients exploding on separable data. l1 gives sparse selection." },
    ],
    pitfalls: [
      "Default lbfgs only supports l2/None — try saga for l1/elasticnet penalties.",
      "Threshold of 0.5 is arbitrary: on imbalanced data, precision-recall curves or threshold moving should follow.",
      "Perfect separation: with C too small and unregularized data, coefficients can blow up — raise max_iter, check ConvergenceWarning.",
      "Multi_class='auto' default changed across sklearn versions — pin your sklearn version in requirements and read the migration notes.",
    ],
    sources: [
      { label: "sklearn LogisticRegression API", url: "https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LogisticRegression.html" },
      { label: "sklearn Linear Models guide (all solvers compared)", url: "https://scikit-learn.org/stable/modules/linear_model.html#logistic-regression" },
      { label: "sklearn Calibration guide", url: "https://scikit-learn.org/stable/modules/calibration.html" },
    ],
  },
  "polynomial-regression": {
    slug: "polynomial-regression",
    title: "Polynomial Regression Cheatsheet",
    description: "Degree, interaction terms, and overfitting guards.",
    badge: "Regression",
    image: "/images/cheatsheet/thumbnail/polynomial-regression.webp",
    hero: "/images/cheatsheet/articles/polynomial-regression.webp",
    heroAspect: "aspect-[3/2]",
    category: "regression",
    articleSlug: "polynomial-regression",
    simSlug: "polynomial-regression",
    params: [
      { name: "degree", type: "int", default: "2", description: "Max polynomial degree.", impact: "Each +1 adds wiggle and overfit risk." },
      { name: "include_bias", type: "bool", default: "True", description: "Include bias column.", impact: "False only if downstream model adds intercept." },
      { name: "interaction_only", type: "bool", default: "False", description: "Only interaction features, no powers.", impact: "True cuts feature explosion." },
    ],
    snippet: {
      title: "PolynomialFeatures quickstart",
      language: "python",
      code: `from sklearn.preprocessing import PolynomialFeatures, StandardScaler\nfrom sklearn.linear_model import Ridge\nfrom sklearn.pipeline import make_pipeline\n\nmodel = make_pipeline(PolynomialFeatures(degree=3, include_bias=False), StandardScaler(), Ridge(alpha=1.0))\nmodel.fit(X_train, y_train)`,
    },
    tips: ["Always pair with Ridge/Lasso.", "Validate degree on held-out data.", "degree>4 rarely generalizes."],
    variants: [
      { name: "Polynomial features", api: "sklearn.preprocessing.PolynomialFeatures", bestFor: "Curved relationships around a few numeric features", note: "Number of features explodes: k features → C(k+d, d) columns; degree 3 on 6 params ≈ 84 cols" },
      { name: "Interaction-only", api: "PolynomialFeatures(interaction_only=True)", bestFor: "Features that matter together (x1 * x2), not squared on their own", note: "Halves the column count vs raw degree-2 expansion" },
      { name: "Spline basis", api: "sklearn.preprocessing.SplineTransformer", bestFor: "Smooth, local curvature without the wild edges of polynomials", note: "Better extrapolation behavior than raw PolynomialFeatures; supports n_knots tuning" },
      { name: "Ordinal encoding", api: "sklearn.preprocessing.{KBinsDiscretizer.OrdinalEncoder}", bestFor: "Categorical features before poly expansion", note: "Must come before PolynomialFeatures in the pipeline" },
    ],
    vsOthers: [
      { versus: "SVR (rbf kernel)", difference: "Polynomial regression makes the nonlinearity *explicit* — you can see x² terms. Kernel SVR keeps it implicit; slower to train on large data but no feature explosion." },
      { versus: "GAM (Generalized Additive Model)", difference: "Plain poly lets every pair of features interact; a GAM fits each feature independently — usually better generalization but less expressive for interactions." },
      { versus: "High-degree polynomials alone", difference: "degree≫5 on noisy data gives extreme variance. Pair it with Ridge(alpha) to keep the wiggle where the data supports it." },
    ],
    pitfalls: [
      "Adding PolynomialFeatures **before** StandardScaler creates numerically huge columns — always scale, then expand.",
      "Fit PolynomialFeatures on both train and dev set independently — must use the same transformer fit on train (pipeline handles this for you).",
      "With Ridge and degree-3 on 6 features, total columns ≈ 84 — visualize with column names to spot surprising columns.",
    ],
    sources: [
      { label: "sklearn PolynomialFeatures API", url: "https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.PolynomialFeatures.html" },
      { label: "sklearn SplineTransformer for polynomial-like basis", url: "https://scikit-learn.org/stable/modules/preprocessing.html#spline-transformer" },
      { label: "Ridge regression User Guide", url: "https://scikit-learn.org/stable/modules/linear_model.html#ridge-regression" },
    ],
  },
  "svr": {
    slug: "svr",
    title: "SVR Cheatsheet",
    description: "epsilon, C, kernel, and gamma for Support Vector Regression.",
    badge: "Advanced",
    image: "/images/cheatsheet/thumbnail/svr.webp",
    hero: "/images/cheatsheet/articles/svr.webp",
    heroAspect: "aspect-[1200/514]",
    category: "advanced",
    articleSlug: "svr",
    simSlug: "svr-visualizer",
    params: [
      { name: "epsilon", type: "float", default: "0.1", description: "Half-width of no-penalty tube.", impact: "Larger epsilon = fewer support vectors, flatter fit." },
      { name: "C", type: "float", default: "1.0", description: "Penalty for violations outside tube.", impact: "High C overfits, low C underfits." },
      { name: "kernel", type: "str", default: "rbf", description: "Kernel mapping.", impact: "rbf for curves, linear for straight trends." },
      { name: "gamma", type: "{scale,auto} | float", default: "scale", description: "Influence radius of one sample.", impact: "High gamma = spiky fit." },
    ],
    snippet: {
      title: "SVR quickstart",
      language: "python",
      code: `from sklearn.svm import SVR\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\n\nmodel = make_pipeline(StandardScaler(), SVR(kernel="rbf", C=10.0, epsilon=0.1))\nmodel.fit(X_train, y_train)`,
    },
    tips: ["Scale is mandatory for SVR.", "Tune epsilon before C.", "Try SVR Kernel Lift sim to see rbf effect."],
    variants: [
      { name: "linear kernel", api: `SVR(kernel="linear") or sklearn.svm.LinearSVR`, bestFor: "Many samples (n>10k) or few features", note: "LinearSVR scales linearly in n; full SVR quadratic — O(n²)-O(n³)" },
      { name: "RBF kernel", api: "SVR(kernel=\"rbf\")", bestFor: "Smooth curve-fitting (default)", note: "gamma = influence radius: gamma='scale' (=1/(n_features * X.var())) is the safe default" },
      { name: "Polynomial kernel", api: "SVR(kernel=\"poly\", degree=3)", bestFor: "Polynomial structure without expanding features manually", note: "coef0 matters: with degree>1 it lets polynomial survive independent of the linear part" },
      { name: "NuSVR", api: "sklearn.svm.NuSVR", bestFor: "When you want to control the fraction of *support vectors* (nu) instead of epsilon", note: "nu ∈ (0,1] replaces the epsilon knob; sklearn docs list the exact conversion formula" },
      { name: "One-Class SVM", api: "sklearn.svm.OneClassSVM", bestFor: "Outlier/novelty detection, not regression", note: "Different task — flag it clearly or you'll misuse SVR for anomaly detection" },
    ],
    vsOthers: [
      { versus: "Ridge/Lasso", difference: "SVR ignores errors inside the epsilon tube; OLS family penalizes *every* residual squared. SVR thus produces a flat, sparse fit — handy when small errors are acceptable noise, bad when you need to match every point." },
      { versus: "Polynomial Regression", difference: "Same kind of nonlinearity, different math — poly features are explicit; kernel tricks are implicit. SVR handles higher-dim nonlinear fits without feature explosion; polynomial regression is more interpretable." },
      { versus: "Random Forest Regressor", difference: "RF needs no scaling and captures discontinuous steps; SVR is smooth but needs scaling and is fragile to outliers. If data is big (n>50k), RF or gradient boosting usually wins on speed." },
      { versus: "SVC", difference: "Same math, different loss: SVR's epsilon-tube vs SVC's margin/hinge for classification." },
    ],
    pitfalls: [
      "Forgetting StandardScaler — the distance-based kernel is meaningless with unscaled features.",
      "Setting epsilon=0 turns SVR into something closer to plain ridge-like loss with all points as support vectors.",
      "Forgetting that svc-like OneClassSVM is a different task — don't reach for SVR when you want anomaly detection.",
      "Forgetting LinearSVR vs SVR(kernel='linear') — LinearSVR scales to large n and supports L1/L2 regularization.",
    ],
    sources: [
      { label: "sklearn SVM User Guide (all kernels, epsilon-tube math)", url: "https://scikit-learn.org/stable/modules/svm.html" },
      { label: "SVR API", url: "https://scikit-learn.org/stable/modules/generated/sklearn.svm.SVR.html" },
      { label: "NuSVR API (nu vs epsilon conversion)", url: "https://scikit-learn.org/stable/modules/generated/sklearn.svm.NuSVR.html" },
    ],
  },
  "decision-trees": {
    slug: "decision-trees",
    title: "Decision Trees Cheatsheet",
    description: "max_depth, impurity, pruning knobs that stop overfitting.",
    badge: "Classification",
    image: "/images/cheatsheet/thumbnail/decision-trees.webp",
    hero: "/images/cheatsheet/articles/decision-trees.webp",
    heroAspect: "aspect-[3/2]",
    category: "classification",
    articleSlug: "decision-trees",
    simSlug: "decision-trees",
    params: [
      { name: "max_depth", type: "int | None", default: "None", description: "Max tree depth.", impact: "First knob to limit overfit: try 3-8." },
      { name: "criterion", type: "{gini,entropy,log_loss}", default: "gini", description: "Split impurity measure.", impact: "Rarely matters; gini is fastest." },
      { name: "min_samples_split", type: "int | float", default: "2", description: "Min samples to split a node.", impact: "Raise to 10-20 to smooth." },
      { name: "ccp_alpha", type: "float", default: "0.0", description: "Minimal cost-complexity pruning.", impact: "Small positive values prune noise." },
    ],
    snippet: {
      title: "DecisionTree quickstart",
      language: "python",
      code: `from sklearn.tree import DecisionTreeClassifier\n\nclf = DecisionTreeClassifier(max_depth=5, min_samples_split=10, ccp_alpha=0.001, random_state=42)\nclf.fit(X_train, y_train)`,
    },
    tips: ["Depth unlimited memorizes noise.", "Export with plot_tree to debug splits.", "Trees love unscaled categorical-ish splits."],
    variants: [
      { name: "DecisionTreeClassifier", api: "sklearn.tree.DecisionTreeClassifier", bestFor: "Categorical targets with tabular features", note: "CART algorithm; greedy top-down split by Gini/entropy" },
      { name: "DecisionTreeRegressor", api: "sklearn.tree.DecisionTreeRegressor", bestFor: "Numeric targets, captures non-linear thresholds naturally", note: "Split criterion: Friedman MSE, squared error, or MAE; predicts the mean (or median w/ MAE) of leaves" },
      { name: "ExtraTrees (Extremely Randomized)", api: "sklearn.ensemble.ExtraTreesClassifier", bestFor: "Lower variance trees via random split thresholds", note: "Uses random thresholds rather than best-threshold search → faster and more variance reduction" },
      { name: "Hundreds of trees", api: "sklearn.ensemble.RandomForestClassifier", bestFor: "Bagging many shallow trees — usually better accuracy than a single tree", note: "First knob to try after a single tree underperforms" },
      { name: "Pre-pruned vs post-pruned", api: "max_depth / min_samples_leaf vs ccp_alpha", bestFor: "Stopping overfit BEFORE vs AFTER growing a full tree", note: "ccp_alpha uses cost-complexity pruning — sklearn docs show pruning path API" },
    ],
    vsOthers: [
      { versus: "Linear / Logistic Regression", difference: "Trees need no scale, discover interaction thresholds automatically, and are non-parametric. Linear models need scaling + feature engineering but extrapolate; trees can only predict within leaf-mean ranges — they cannot extrapolate to unseen feature values." },
      { versus: "Random Forest / Gradient Boosting", difference: "A single tree is high-variance and unstable. Ensembles average/boost many trees → less variance, more accuracy, but lose the easy-to-plot interpretability." },
      { versus: "KNN", difference: "Both non-parametric and axis-aligned-ish, but trees generalize with hard rules; KNN stores training data and answers queries at predict-time. Trees are far faster at inference." },
      { versus: "Naive Bayes", difference: "NB assumes feature independence (wrong often); trees learn feature interactions directly — nearly always more accurate on tabular data." },
    ],
    pitfalls: [
      "Unpruned tree memorizes: 100% train accuracy is normal *and* useless — always prune (max_depth, ccp_alpha) before evaluating.",
      "Trees can't extrapolate past the max/min of training data — beware of regressions on ranges outside training.",
      "Duplicate features with identical values across features (common with one-hot heavy data) can dominate splits and overfit.",
      "Numerically-tuned trees on tiny data don't converge — cross-validate and average across sklearn's random_state.",
      "Note: impurity criterion gini vs entropy changes splits by <1% in practice — don't over-tune it.",
    ],
    sources: [
      { label: "sklearn Decision Trees User Guide", url: "https://scikit-learn.org/stable/modules/tree.html" },
      { label: "DecisionTreeClassifier API", url: "https://scikit-learn.org/stable/modules/generated/sklearn.tree.DecisionTreeClassifier.html" },
      { label: "Cost-complexity pruning example (sklearn docs)", url: "https://scikit-learn.org/stable/auto_examples/tree/plot_cost_complexity_pruning.html" },
    ],
  },
  "k-nearest-neighbors": {
    slug: "k-nearest-neighbors",
    title: "KNN Cheatsheet",
    description: "k, weights, metric, and scaling checklist.",
    badge: "Classification",
    image: "/images/cheatsheet/thumbnail/k-nearest-neighbors.webp",
    hero: "/images/cheatsheet/articles/k-nearest-neighbors.webp",
    heroAspect: "aspect-[3/2]",
    category: "classification",
    articleSlug: "k-nearest-neighbors",
    simSlug: "k-nearest-neighbors",
    params: [
      { name: "n_neighbors", type: "int", default: "5", description: "Number of voters.", impact: "Odd k avoids ties; small k noisy, large k smooth." },
      { name: "weights", type: "{uniform,distance}", default: "uniform", description: "Vote weighting.", impact: "distance helps dense clusters." },
      { name: "metric", type: "str", default: "minkowski", description: "Distance function.", impact: "euclidean for dense numeric, cosine for text." },
      { name: "p", type: "int", default: "2", description: "Minkowski power.", impact: "1=manhattan, 2=euclidean." },
    ],
    snippet: {
      title: "KNN quickstart",
      language: "python",
      code: `from sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\n\nclf = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=7, weights="distance"))\nclf.fit(X_train, y_train)`,
    },
    tips: ["Scale or distances lie.", "Cross-validate k on odd grid 1..21.", "KNN is slow at predict on big data."],
    variants: [
      { name: "KNeighborsClassifier", api: "sklearn.neighbors.KNeighborsClassifier", bestFor: "Small-to-medium tabular data with numeric features", note: "algorithm='auto' picks between brute, kd_tree, ball_tree based on data shape" },
      { name: "KNeighborsRegressor", api: "sklearn.neighbors.KNeighborsRegressor", bestFor: "Regression by local averaging of k nearest targets", note: "weights='distance' reduces the step-like output a bit; still piecewise by nature" },
      { name: "RadiusNeighbors", api: "sklearn.neighbors.RadiusNeighborsClassifier", bestFor: "Non-uniform class density; breaks the fixed-k assumption", note: "Can fail (raise) when a query point has 0 neighbors in radius 'r' — handle with outlier_label" },
      { name: "NearestCentroid", api: "sklearn.neighbors.NearestCentroid", bestFor: "Very high-dimensional sparse data (text with TF-IDF)", note: "Class-membership = nearest class centroid; shrink_threshold helps when features are few" },
      { name: "KNNImputer", api: "sklearn.impute.KNNImputer", bestFor: "Missing-value imputation using nearest-complete rows", note: "Bonus use of the same neighbor machinery" },
    ],
    vsOthers: [
      { versus: "Logistic / Linear models", difference: "KNN is lazy: no training, predicting is expensive (O(n) per query). Linear models train once and predict in O(d). Rule of thumb: if predict latency matters or n is large, prefer a linear model." },
      { versus: "Decision Tree", difference: "Both non-parametric, but trees give interpretable rules and fast predict; KNN often better with dense smooth decision boundaries but slower and less explainable." },
      { versus: "SVM (RBF)", difference: "Both use distance-like structure: SVM kernelizes and compresses (support vectors) while KNN keeps all data. SVM gives smooth boundaries; KNN boundaries are jagged, sensitive to k." },
      { versus: "Naive Bayes", difference: "KNN uses spatial distance; NB uses per-feature likelihoods and is much faster. For text, NB usually wins; for low-dim dense features KNN is competitive." },
    ],
    pitfalls: [
      "Curse of dimensionality: with 100+ features, distances concentrate — do PCA / feature selection first.",
      "Skewed k: class imbalance means majority-class neighbors dominate votes — consider weights='distance' or rebalancing.",
      "KNeighborsRegressor on extrapolation: output is bounded by the min/max y of neighbors — can never predict beyond the training range.",
      "for algorithm='auto' on low-dimensional data, brute force may be chosen instead of kd_tree — sklearn docs detail the switch.",
      "Memory footprint grows linearly with n (all of train stays in RAM).",
    ],
    sources: [
      { label: "sklearn Nearest Neighbors User Guide", url: "https://scikit-learn.org/stable/modules/neighbors.html" },
      { label: "KNeighborsClassifier API", url: "https://scikit-learn.org/stable/modules/generated/sklearn.neighbors.KNeighborsClassifier.html" },
      { label: "sklearn Unsupervised Neighbors (KD/Ball tree details)", url: "https://scikit-learn.org/stable/modules/neighbors.html#unsupervised-neighbors" },
    ],
  },
  "naive-bayes": {
    slug: "naive-bayes",
    title: "Naive Bayes Cheatsheet",
    description: "alpha smoothing, priors, and text pipeline.",
    badge: "Classification",
    image: "/images/cheatsheet/thumbnail/naive-bayes.webp",
    hero: "/images/cheatsheet/articles/naive-bayes.webp",
    heroAspect: "aspect-[3/2]",
    category: "classification",
    articleSlug: "naive-bayes",
    simSlug: "naive-bayes",
    params: [
      { name: "alpha", type: "float", default: "1.0", description: "Additive smoothing.", impact: "Lower (0.1) when vocab large, raise when sparse." },
      { name: "fit_prior", type: "bool", default: "True", description: "Learn class priors from data.", impact: "False + class_prior for balanced assumption." },
      { name: "binarize", type: "float | None", default: "0.0", description: "Bernoulli threshold.", impact: "Use for presence/absence text features." },
    ],
    snippet: {
      title: "Naive Bayes text quickstart",
      language: "python",
      code: `from sklearn.naive_bayes import MultinomialNB\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.pipeline import make_pipeline\n\nclf = make_pipeline(TfidfVectorizer(), MultinomialNB(alpha=0.5))\nclf.fit(texts_train, y_train)`,
    },
    tips: ["TF-IDF + MultinomialNB is a strong baseline.", "Calibrate outputs if you need true probabilities.", "GaussianNB for continuous blobs (see sim)."],
    variants: [
      { name: "GaussianNB", api: "sklearn.naive_bayes.GaussianNB", bestFor: "Continuous numeric features, mixture-of-Gaussians shapes", note: "var_smoothing default 1e-9 prevents zero-variance blowups; try 1e-8–1e-7 as a tuning knob" },
      { name: "MultinomialNB", api: "sklearn.naive_bayes.MultinomialNB", bestFor: "Count-based (text) features — TF-IDF, word counts", note: "Requires non-negative integer-like features; alpha is Laplace smoothing" },
      { name: "BernoulliNB", api: "sklearn.naive_bayes.BernoulliNB", bestFor: "Binary (yes/no) features: word *presence*, not count", note: "binarize threshold converts counts to 0/1 for you" },
      { name: "ComplementNB", api: "sklearn.naive_bayes.ComplementNB", bestFor: "Imbalanced text classification — beats plain MultinomialNB", note: "Uses feature weights from the *complement* class; recommended by Rennie et al." },
      { name: "CategoricalNB", api: "sklearn.naive_bayes.CategoricalNB", bestFor: "Properly categorical features (integer-encoded)", note: "Expects category indices 0..n_categories-1; use OrdinalEncoder to fit" },
    ],
    vsOthers: [
      { versus: "Logistic Regression", difference: "NB learns class-conditional feature distributions, assuming independence. Logistic learns per-feature weights without that assumption. Logistic usually wins with lots of data; NB is cheaper, works great on tiny/text corpora and provides a class-level P(y) without fitting most parameters." },
      { versus: "Decision Tree", difference: "Trees handle feature interactions; NB *can't* (that's the 'naive' part). Trees usually win on tabular data with interactions; NB is very fast for text and one-hot blocked features." },
      { versus: "KNN", difference: "NB is far faster at predict and handles high-dimensional sparse features naturally (text) where KNN distances become meaningless." },
      { versus: "SVM (linear)", difference: "Linear SVM and MultinomialNB are both top text baselines. SVM usually edges out NB with more data; NB needs no tuning and trains in one pass." },
    ],
    pitfalls: [
      "Features with negative values (e.g. PCA output, standard scaled data) break MultinomialNB silently — sklearn raises a ValueError; switch to GaussianNB instead.",
      "Naive independence assumption: correlated features double-count evidence; no fix inside NB — the wrong probabilities are only useful for ranking.",
      "class_prior vs fit_prior: with fit_prior=True, NB learns imbalanced priors that can *surprise* you on resampled training data.",
      "NB probabilities are badly calibrated for ranking *against* thresholds — run CalibratedClassifierCV if you need readouts in %.",
    ],
    sources: [
      { label: "sklearn Naive Bayes User Guide", url: "https://scikit-learn.org/stable/modules/naive_bayes.html" },
      { label: "MultinomialNB API", url: "https://scikit-learn.org/stable/modules/generated/sklearn.naive_bayes.MultinomialNB.html" },
      { label: "Text classification with NB (sklearn example)", url: "https://scikit-learn.org/stable/tutorial/text_analytics/working_with_text_data.html" },
    ],
  },
  "pipeline": {
    slug: "pipeline",
    title: "Pipeline Cheatsheet",
    description: "sklearn Pipeline chaining, leakage-proof fitting, and how to ship the same object to production.",
    badge: "Workflow",
    image: "/images/cheatsheet/articles/pipeline.webp",
    hero: "/images/cheatsheet/articles/pipeline.webp",
    heroAspect: "aspect-[1200/671]",
    category: "advanced",
    articleSlug: "pipeline",
    params: [
      { name: "steps", type: "list[tuple]", default: "required", description: "Ordered (name, estimator) pairs; last step is the model.", impact: "Order matters: scalers/encoders must come before the estimator." },
      { name: "memory", type: "str | None", default: "None", description: "Directory to cache transformer outputs.", impact: "Speeds repeated GridSearchCV fits across slow transformers." },
      { name: "verbose", type: "bool", default: "False", description: "Print per-step timing during fit.", impact: "True shows which step is the bottleneck." },
    ],
    snippet: {
      title: "Production-ready pipeline",
      language: "python",
      code: `from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline
import joblib

preprocess = ColumnTransformer([
    ("num", StandardScaler(), ["age", "income"]),
    ("cat", OneHotEncoder(handle_unknown="ignore"), ["region"]),
])

pipe = Pipeline([
    ("preprocess", preprocess),
    ("model", LogisticRegression(max_iter=1000)),
]).fit(X_train, y_train)

joblib.dump(pipe, "model.joblib")  # one artifact: preprocessing + model

# later, in serving:
pipe = joblib.load("model.joblib")
pipe.predict(X_new)                # no manual preprocessing here`,
    },
    tips: ["Cross-validate the whole pipeline, never the bare model.", "Tune inner steps with stepname__param strings.", "Name your steps — debugging and claims depends on it.", "One joblib dump ships preprocessing + model together."],
    variants: [
      { name: "Pipeline", api: "sklearn.pipeline.Pipeline", bestFor: "Chaining any ordered fit/transform sequence ending in an estimator", note: "pipe.fit() calls fit_transform on all but the last step, fit on the last" },
      { name: "make_pipeline", api: "sklearn.pipeline.make_pipeline", bestFor: "Quick scripts — auto-names steps from class names", note: "Step names become lowercase class names; use named Pipeline when you grid-search" },
      { name: "ColumnTransformer", api: "sklearn.compose.ColumnTransformer", bestFor: "Different transforms for numeric vs categorical columns", note: "Nest it as the first Pipeline step; handle_unknown='ignore' keeps prod safe on new categories" },
      { name: "TransformedTargetRegressor", api: "sklearn.compose.TransformedTargetRegressor", bestFor: "Also transforming y (log target) without leaking into eval", note: "Wraps the estimator + its y-transformer into one object" },
      { name: "Persistence", api: "joblib.dump / joblib.load", bestFor: "Shipping the exact fit/transform chain to serving", note: "Pin sklearn version: unpickling across major versions can break" },
    ],
    vsOthers: [
      { versus: "Manual fit/transform calls", difference: "Hand-chaining scaler.fit + transform + model.fit lets you accidentally fit transformers on the test set. Pipeline saves the fitted state inside one object and re-applies only transform() at predict — leakage becomes hard by construction." },
      { versus: "FeatureUnion", difference: "Pipeline is sequential (each step consumes the previous output); FeatureUnion runs transformers in parallel and concatenates their outputs. Use Pipeline for order, FeatureUnion inside a step to merge parallel branches." },
      { versus: "Notebook preprocessing", difference: "Copy-pasted preprocessing code between notebook and serving code drifts silently. The pipeline is the single source of truth — dump and load it instead of re-implementing steps." },
    ],
    pitfalls: [
      "Fitting transformers on the full dataset before splitting — test-set statistics leak into training. Fit the whole pipeline inside cross_val_score or after the split.",
      "Wrong step types: only the LAST step may be an estimator. sklearn validates this at fit time with a ValueError.",
      "Grid-searching with the wrong name: params use 'stepname__param' syntax — 'clf__C' not 'C'. Mechanics fail via fit-error or get_params lookup.",
      "Unpickling across sklearn major versions: a joblib dump is not forward compatible — pin versions in requirements and retrain if the toolchain changes.",
    ],
    sources: [
      { label: "sklearn Pipeline API", url: "https://scikit-learn.org/stable/modules/generated/sklearn.pipeline.Pipeline.html" },
      { label: "sklearn Compose guide (ColumnTransformer)", url: "https://scikit-learn.org/stable/modules/compose.html" },
      { label: "sklearn Model Persistence guide", url: "https://scikit-learn.org/stable/model_persistence.html" },
    ],
  },
  "least-squares": {
    slug: "least-squares",
    title: "Least Squares Cheatsheet",
    description: "Normal equations, QR/SVD solvers, residual checks, and outlier-safe alternatives.",
    badge: "Regression",
    image: "/images/regression/least-squares.webp",
    hero: "/images/regression/least-squares.webp",
    heroAspect: "aspect-[2816/1536]",
    category: "regression",
    articleSlug: "least-squares",
    simSlug: "least-squares",
    params: [
      { name: "fit_intercept", type: "bool", default: "True", description: "Include a constant bias term b in y = mx + b.", impact: "Keep True unless inputs and target are already centered." },
      { name: "positive", type: "bool", default: "False", description: "Constrain fitted weights to non-negative values (NNLS).", impact: "Useful for physical quantities like prices or concentrations." },
      { name: "rcond", type: "float | None", default: "None", description: "Cutoff ratio for small singular values in np.linalg.lstsq.", impact: "Stabilizes rank-deficient design matrices during SVD." },
      { name: "loss", type: "{linear,soft_l1,huber,cauchy}", default: "linear", description: "Loss shaping in scipy.optimize.least_squares for nonlinear problems.", impact: "Use soft_l1 or huber to dampen outlier pull." },
    ],
    snippet: {
      title: "Ordinary least squares with NumPy & sklearn",
      language: "python",
      code: `import numpy as np
from sklearn.linear_model import LinearRegression

X = np.array([[1], [2], [3], [4], [5]])
y = np.array([2.1, 4.0, 5.8, 8.1, 9.9])

# Numerically stable SVD-based solver (preferred over inv(X.T @ X))
model = LinearRegression(fit_intercept=True).fit(X, y)
print(f"y = {model.coef_[0]:.3f}x + {model.intercept_:.3f}")

# Direct NumPy SVD least squares
X_design = np.column_stack([np.ones(len(X)), X])
beta, residuals, rank, s = np.linalg.lstsq(X_design, y, rcond=None)`,
    },
    tips: [
      "Use QR or SVD solvers (LinearRegression / np.linalg.lstsq) instead of inverting X^T X directly.",
      "Inspect residuals against predictions — curved residuals mean linear least squares is missing a bend.",
      "A single far-away outlier has quadratic leverage; test HuberRegressor if outliers are expected.",
    ],
    variants: [
      { name: "Ordinary Least Squares (OLS)", api: "sklearn.linear_model.LinearRegression", bestFor: "Clean linear relationships with low collinearity", note: "Solved via LAPACK/SVD; exact closed-form minimum of SSE" },
      { name: "NumPy SVD solver", api: "numpy.linalg.lstsq", bestFor: "Inspecting rank, singular values, and sum of squared residuals directly", note: "Safely handles singular or near-singular X without explicit inversion" },
      { name: "Non-negative Least Squares", api: "LinearRegression(positive=True) / scipy.optimize.nnls", bestFor: "Mixture, signal, or budget weights that cannot be negative", note: "Uses scipy.optimize.nnls under the hood" },
      { name: "Nonlinear Least Squares", api: "scipy.optimize.least_squares", bestFor: "Fitting curves like exponentials or Gaussians with custom residuals", note: "Supports bounds and robust loss functions (huber, soft_l1)" },
      { name: "Huber / RANSAC", api: "sklearn.linear_model.{HuberRegressor, RANSACRegressor}", bestFor: "Datasets with heavy-tailed noise or corrupted measurements", note: "Huber switches from squared to linear penalty past epsilon" },
    ],
    vsOthers: [
      { versus: "Gradient Descent", difference: "OLS computes the exact minimum in one matrix factorization; gradient descent iterates step by step and wins when data is too wide or huge to fit a factorization in memory." },
      { versus: "Ridge / Lasso", difference: "OLS minimizes pure squared error with zero penalty. Ridge/Lasso add shrinkage to stabilize correlated features and cut test variance." },
      { versus: "Absolute Error (LAD / Quantile)", difference: "Squaring errors gives a smooth closed form and penalizes big misses quadratically; absolute error (L1) resists outliers better but needs iterative optimization." },
    ],
    pitfalls: [
      "Computing np.linalg.inv(X.T @ X) @ X.T @ y in production — ill-conditioned features blow up rounding error; use SVD or QR.",
      "Letting one outlier dictate the slope — squaring residuals multiplies a 10x error into a 100x penalty.",
      "Correlated features make X^T X nearly singular so coefficients swing wildly; switch to Ridge.",
      "Comparing raw unstandardized coefficients across features with different units (e.g. sqft vs bedrooms).",
    ],
    sources: [
      { label: "sklearn LinearRegression API", url: "https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LinearRegression.html" },
      { label: "NumPy linalg.lstsq reference", url: "https://numpy.org/doc/stable/reference/generated/numpy.linalg.lstsq.html" },
      { label: "SciPy optimize.least_squares guide", url: "https://docs.scipy.org/doc/scipy/reference/generated/scipy.optimize.least_squares.html" },
    ],
  },
  "kernel-trick": {
    slug: "kernel-trick",
    title: "Kernel Methods Cheatsheet",
    description: "RBF, polynomial, and linear kernels, gamma tuning, and scaling rules for SVMs.",
    badge: "Advanced",
    image: "/images/other/kernel-trick.webp",
    hero: "/article/other/kernel-trick.webp",
    heroAspect: "aspect-[2752/1536]",
    category: "advanced",
    articleSlug: "kernel-trick",
    simSlug: "kernel-trick",
    params: [
      { name: "kernel", type: "{linear,poly,rbf,sigmoid,precomputed}", default: "rbf", description: "Similarity function computing dot products in lifted space.", impact: "Start with rbf for curves; use linear if features are already high-dimensional (text)." },
      { name: "gamma", type: "{scale,auto} | float", default: "scale", description: "Reach of each point for rbf, poly, and sigmoid kernels.", impact: "High gamma hugs points tightly and overfits; low gamma smooths the boundary." },
      { name: "C", type: "float", default: "1.0", description: "Penalty on margin violations.", impact: "High C chases every training point; low C prefers a wider, smoother margin." },
      { name: "degree", type: "int", default: "3", description: "Polynomial kernel degree when kernel='poly'.", impact: "Higher degrees model sharper curves with higher overfit risk." },
      { name: "coef0", type: "float", default: "0.0", description: "Independent offset term in poly and sigmoid kernels.", impact: "Balances higher-order vs lower-order polynomial terms." },
    ],
    snippet: {
      title: "Kernel SVC with scaling & grid search",
      language: "python",
      code: `from sklearn.model_selection import GridSearchCV
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC

pipe = Pipeline([
    ("scaler", StandardScaler()),
    ("svc", SVC(kernel="rbf")),
])

grid = GridSearchCV(
    pipe,
    param_grid={"svc__C": [0.1, 1, 10, 100], "svc__gamma": ["scale", 0.1, 1]},
    cv=5,
)
grid.fit(X_train, y_train)
print("Best params:", grid.best_params_, "CV score:", round(grid.best_score_, 3))`,
    },
    tips: [
      "Always place StandardScaler before an RBF or polynomial kernel so distances are fair across features.",
      "Tune C and gamma together on a log grid (e.g. 0.01, 0.1, 1, 10, 100).",
      "Try LinearSVC or SGDClassifier first when n > 50,000 or on sparse TF-IDF text.",
    ],
    variants: [
      { name: "RBF (Gaussian) SVC", api: "sklearn.svm.SVC(kernel='rbf')", bestFor: "General nonlinear boundaries on small-to-medium tabular data", note: "Implicitly maps to infinite dimensions; gamma='scale' adapts to feature variance" },
      { name: "Polynomial SVC", api: "sklearn.svm.SVC(kernel='poly', degree=3)", bestFor: "Known polynomial interactions without blowing up memory", note: "Tune coef0 alongside degree when degree > 1" },
      { name: "Linear SVC", api: "sklearn.svm.LinearSVC / SVC(kernel='linear')", bestFor: "High-dimensional sparse data (text) or large n", note: "LinearSVC scales O(n) via liblinear instead of O(n²)-O(n³)" },
      { name: "Kernel Ridge / Kernel PCA", api: "sklearn.kernel_ridge.KernelRidge / decomposition.KernelPCA", bestFor: "Kernelized ridge regression or nonlinear dimensionality reduction", note: "Dense Gram matrix of size n x n — watch RAM above ~20k rows" },
      { name: "Kernel Approximations", api: "sklearn.kernel_approximation.RBFSampler / Nystroem", bestFor: "Approximate RBF speedups on large datasets paired with SGD/LinearSVC", note: "Maps data explicitly into randomized features in O(n) time" },
    ],
    vsOthers: [
      { versus: "Explicit PolynomialFeatures", difference: "PolynomialFeatures materializes every expanded column in RAM; the kernel trick evaluates dot products directly, even for infinite-dimensional RBF." },
      { versus: "Tree Ensembles (RF / GBDT)", difference: "Kernel SVMs draw smooth continuous boundaries and require feature scaling; trees draw axis-aligned splits, handle unscaled mixed tables, and scale better to huge row counts." },
      { versus: "KNN", difference: "Both rely on point-to-point similarity, but SVC compresses the boundary to support vectors only while KNN keeps the entire training set at predict time." },
    ],
    pitfalls: [
      "Skipping StandardScaler — one large-magnitude feature dominates ||x1 - x2||² and flattens the kernel.",
      "Pushing gamma too high: training accuracy hits 100% while every point becomes its own tiny island on test data.",
      "Running kernel SVC on 100k+ rows without subsampling or switching to LinearSVC / RBFSampler (O(n²)-O(n³) fit time).",
      "Assuming SVC.predict_proba is fast or calibrated by default — probability=True runs internal 5-fold cross-validation.",
    ],
    sources: [
      { label: "sklearn SVM User Guide", url: "https://scikit-learn.org/stable/modules/svm.html" },
      { label: "sklearn RBF SVM Parameters example", url: "https://scikit-learn.org/stable/auto_examples/svm/plot_rbf_parameters.html" },
      { label: "sklearn Kernel Approximation guide", url: "https://scikit-learn.org/stable/modules/kernel_approximation.html" },
    ],
  },
  "what-is-ml": {
    slug: "what-is-ml",
    title: "ML Tasks & Tools Cheatsheet",
    description: "Regression vs classification vs deep learning, task-to-estimator mapping, and starter snippets.",
    badge: "Beginner",
    image: "/article/beginner/what-is-ml-hero.webp",
    hero: "/article/beginner/what-is-ml-hero.webp",
    heroAspect: "aspect-[2/1]",
    category: "beginner",
    articleSlug: "what-is-ml",
    simSlug: "linear-regression",
    params: [
      { name: "target (y)", type: "continuous | discrete", default: "required", description: "Shape of the answer you want to predict.", impact: "Numbers point to regression; categories point to classification." },
      { name: "loss / criterion", type: "MSE | log_loss", default: "task-dependent", description: "How training measures wrongness on each prediction.", impact: "MSE penalizes numeric distance; log loss penalizes confident wrong probabilities." },
      { name: "threshold", type: "float", default: "0.5", description: "Probability cutoff turning P(y=1|x) into a class label.", impact: "Lower to catch more positives (recall); raise to reduce false alarms (precision)." },
      { name: "lr", type: "float", default: "0.01", description: "Optimizer step size in PyTorch / SGD loops.", impact: "Too large diverges; too small stalls training." },
    ],
    snippet: {
      title: "Same table, regression vs classification",
      language: "python",
      code: `from sklearn.linear_model import LinearRegression, LogisticRegression
from sklearn.model_selection import train_test_split

# [hours_studied, sleep_hours]
X = [[1, 8], [2, 7], [3, 7], [4, 6], [5, 6], [6, 5], [7, 5], [8, 4]]
scores = [42, 48, 56, 63, 71, 78, 86, 91]  # number -> regression
passed = [0, 0, 0, 1, 1, 1, 1, 1]           # category -> classification

score_model = LinearRegression().fit(X, scores)
pass_model = LogisticRegression().fit(X, passed)

print("Predicted score:", round(score_model.predict([[5, 6]])[0], 1))
print("Pass probability:", round(pass_model.predict_proba([[5, 6]])[0, 1], 2))`,
    },
    tips: [
      "Judge a model by the target it predicts, not its name — LogisticRegression is a classifier.",
      "Always build a trivial baseline (DummyRegressor / DummyClassifier) before trying complex models.",
      "Start tabular problems with pandas + scikit-learn; reach for PyTorch when inputs are images, audio, text, or need custom layers.",
    ],
    variants: [
      { name: "Regression", api: "LinearRegression / Ridge / HistGradientBoostingRegressor", bestFor: "Predicting numbers (price, temperature, demand, score)", note: "Evaluate with MAE, RMSE, or R² on held-out rows" },
      { name: "Classification", api: "LogisticRegression / RandomForestClassifier", bestFor: "Predicting discrete labels (pass/fail, spam/ham, class)", note: "Outputs probabilities via predict_proba; tune threshold to match error cost" },
      { name: "Unsupervised / Clustering", api: "KMeans / DBSCAN / PCA", bestFor: "Finding groups or compressing features when no y labels exist", note: "No ground-truth target column; validate with domain checks and silhouette/elbow" },
      { name: "Deep Learning", api: "torch.nn.Module + DataLoader + AdamW", bestFor: "Unstructured data (images, audio, text) or custom architectures", note: "You write the forward pass, loss, zero_grad(), backward(), and step()" },
    ],
    vsOthers: [
      { versus: "Classical ML vs Deep Learning", difference: "Regression and classification describe the job; deep learning describes neural-network machinery that can do either job. On small/medium clean tables, tree ensembles and linear models usually beat neural nets on speed and accuracy." },
      { versus: "pandas vs scikit-learn", difference: "pandas inspects and cleans tables in memory; scikit-learn fits estimators, pipelines, and metrics. Keep data cleaning reproducible inside a Pipeline where possible." },
      { versus: "FastAPI vs PyTorch", difference: "PyTorch trains and runs neural models; FastAPI exposes an HTTP endpoint so other apps can call your already-trained model." },
    ],
    pitfalls: [
      "Treating Logistic Regression as regression because of the word in its name.",
      "Reaching for PyTorch on a 500-row CSV before testing Linear/LogisticRegression or HistGradientBoosting.",
      "Reporting training error instead of held-out validation error.",
      "Using raw accuracy on imbalanced classes (e.g. 99% accuracy by always predicting 'not fraud').",
    ],
    sources: [
      { label: "sklearn Choosing the right estimator", url: "https://scikit-learn.org/stable/machine_learning_map.html" },
      { label: "sklearn Supervised Learning guide", url: "https://scikit-learn.org/stable/supervised_learning.html" },
      { label: "PyTorch Quickstart tutorial", url: "https://pytorch.org/tutorials/beginner/basics/quickstart_tutorial.html" },
    ],
  },
  "first-project": {
    slug: "first-project",
    title: "First ML API Project Cheatsheet",
    description: "venv setup, pandas cleaning, train_test_split, joblib/pickle saving, and FastAPI serving.",
    badge: "Beginner",
    image: "/article/beginner/first-project-hero.webp",
    hero: "/article/beginner/first-project-hero.webp",
    heroAspect: "aspect-video",
    category: "beginner",
    articleSlug: "first-project",
    simSlug: "linear-regression",
    params: [
      { name: "test_size", type: "float | int", default: "0.2", description: "Fraction (or count) of rows held out in train_test_split.", impact: "Too small gives noisy evaluation; 0.2 is a common starter split." },
      { name: "random_state", type: "int | None", default: "None", description: "Seed controlling the random train/test shuffle.", impact: "Pin an integer (e.g. 42) so experiments stay reproducible." },
      { name: "fit_intercept", type: "bool", default: "True", description: "Whether LinearRegression learns a baseline offset.", impact: "Leave True unless data is centered or domain requires passing through zero." },
      { name: "errors", type: "{raise,coerce}", default: "raise", description: "How pd.to_numeric handles malformed strings in numeric columns.", impact: "Use errors='coerce' to turn bad text into NaN before dropna/imputing." },
    ],
    snippet: {
      title: "Train, save with joblib, and serve via FastAPI",
      language: "python",
      code: `# train.py
import joblib, pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split

df = pd.read_csv("clean_data.csv")
X_train, X_test, y_train, y_test = train_test_split(
    df[["sleep_hours"]], df["coffees"], test_size=0.2, random_state=42
)
model = LinearRegression().fit(X_train, y_train)
joblib.dump(model, "model.joblib")

# app.py (run: uvicorn app:app --reload)
from fastapi import FastAPI
app = FastAPI()
served_model = joblib.load("model.joblib")

@app.get("/predict")
def predict(sleep_hours: float):
    row = pd.DataFrame({"sleep_hours": [sleep_hours]})
    return {"predicted_coffees": round(float(served_model.predict(row)[0]), 1)}`,
    },
    tips: [
      "Always isolate dependencies in a project .venv before installing pandas, scikit-learn, and fastapi.",
      "Wrap any scalers or imputers with the model inside a scikit-learn Pipeline so serving applies identical transforms.",
      "Pass a DataFrame with matching training column names at inference time to avoid feature-name warnings.",
    ],
    variants: [
      { name: "Minimal script + joblib", api: "joblib.dump(model, 'model.joblib')", bestFor: "First local prototype on clean numeric tables", note: "Prefer joblib over raw pickle for large NumPy arrays" },
      { name: "Pipeline artifact", api: "joblib.dump(pipeline, 'pipe.joblib')", bestFor: "Any project with scaling, encoding, or missing-value imputation", note: "Prevents train/serve skew and data leakage" },
      { name: "FastAPI GET / POST endpoint", api: "fastapi.FastAPI + pydantic.BaseModel", bestFor: "Multi-feature JSON requests with automatic /docs validation", note: "Use POST with a Pydantic schema once you have >1 feature" },
      { name: "Batch prediction script", api: "python predict_batch.py input.csv output.csv", bestFor: "Nightly scoring jobs where an HTTP server isn't needed", note: "Simpler to operate than an API when predictions aren't real-time" },
    ],
    vsOthers: [
      { versus: "Training vs Serving", difference: "Training (train.py) fits parameters on historical data and saves an artifact once; serving (app.py) loads that artifact at startup and answers requests without retraining." },
      { versus: "CSV vs pandas vs Data Warehouse", difference: "CSV is an interchange file; pandas is an in-memory Python workbench; a data warehouse (SQL) stores shared, queryable tables at scale." },
      { versus: "pickle vs joblib", difference: "Both serialize Python objects (and share the same untrusted-file security warning); joblib handles large NumPy arrays inside sklearn models more efficiently." },
    ],
    pitfalls: [
      "Loading pickle/joblib files from untrusted sources — deserialization can execute arbitrary code.",
      "Calling scaler.fit_transform on the entire CSV before train_test_split (leaks test statistics).",
      "Forgetting to restart uvicorn after rerunning train.py — the server still holds the old model in memory.",
      "Passing a mismatched feature name or wrong column order to model.predict().",
    ],
    sources: [
      { label: "sklearn train_test_split API", url: "https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.train_test_split.html" },
      { label: "FastAPI First Steps", url: "https://fastapi.tiangolo.com/tutorial/first-steps/" },
      { label: "pandas User Guide: 10 minutes to pandas", url: "https://pandas.pydata.org/docs/user_guide/10min.html" },
    ],
  },
  "good-vs-bad-models": {
    slug: "good-vs-bad-models",
    title: "Overfitting & Regularization Cheatsheet",
    description: "Validation splits, bias-variance checks, baselines, and L1/L2/ElasticNet regularization.",
    badge: "Beginner",
    image: "/article/beginner/good-vs-bad-hero.webp",
    hero: "/article/beginner/good-vs-bad-hero.webp",
    heroAspect: "aspect-[2/1]",
    category: "beginner",
    articleSlug: "good-vs-bad-models",
    simSlug: "polynomial-regression",
    params: [
      { name: "degree", type: "int", default: "2", description: "PolynomialFeatures degree controlling curve flexibility.", impact: "Too low underfits; too high memorizes noise on training rows." },
      { name: "alpha", type: "float", default: "1.0", description: "Regularization penalty strength in Ridge, Lasso, and ElasticNet.", impact: "Higher alpha shrinks weights harder; too high causes underfitting." },
      { name: "l1_ratio", type: "float", default: "0.5", description: "ElasticNet blend between L1 (1.0) and L2 (0.0) penalties.", impact: "Balances sparse feature dropping (L1) with correlated-feature stability (L2)." },
      { name: "cv", type: "int", default: "5", description: "Number of folds in cross_val_score / RidgeCV.", impact: "Uses multiple train/val splits so tuning doesn't overfit one split." },
    ],
    snippet: {
      title: "Compare baseline, complexity, and Ridge/Lasso/ElasticNet",
      language: "python",
      code: `from sklearn.dummy import DummyRegressor
from sklearn.linear_model import ElasticNet, Lasso, Ridge
from sklearn.metrics import mean_squared_error
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import PolynomialFeatures, StandardScaler

baseline = DummyRegressor(strategy="mean").fit(X_train, y_train)
print("Baseline MSE:", round(mean_squared_error(y_val, baseline.predict(X_val)), 2))

for name, est in [
    ("Ridge", Ridge(alpha=1.0)),
    ("Lasso", Lasso(alpha=0.05, max_iter=100_000)),
    ("ElasticNet", ElasticNet(alpha=0.05, l1_ratio=0.5, max_iter=100_000)),
]:
    pipe = make_pipeline(PolynomialFeatures(15, include_bias=False), StandardScaler(), est)
    pipe.fit(X_train, y_train)
    print(name, "val MSE:", round(mean_squared_error(y_val, pipe.predict(X_val)), 2))`,
    },
    tips: [
      "Keep a final test set untouched until every degree, model, and alpha choice is finished.",
      "Always place StandardScaler before Ridge, Lasso, or ElasticNet so penalties treat features fairly.",
      "Check both train and validation scores: both high = underfit, train low & val high = overfit.",
    ],
    variants: [
      { name: "Dummy Baseline", api: "sklearn.dummy.{DummyRegressor, DummyClassifier}", bestFor: "Sanity-checking whether a real model beats predicting the mean/majority", note: "Any useful model should beat this on validation data" },
      { name: "Ridge (L2)", api: "sklearn.linear_model.Ridge / RidgeCV", bestFor: "Shrinking large weights smoothly when features are correlated", note: "RidgeCV tunes alpha efficiently using generalized CV" },
      { name: "Lasso (L1)", api: "sklearn.linear_model.Lasso / LassoCV", bestFor: "Driving weak feature weights to exact zero for sparsity", note: "Raise max_iter if ConvergenceWarning appears" },
      { name: "ElasticNet", api: "sklearn.linear_model.ElasticNet / ElasticNetCV", bestFor: "Combining L1 sparsity with L2 stability on correlated groups", note: "Tune alpha and l1_ratio together" },
      { name: "Cross-validation", api: "sklearn.model_selection.cross_val_score", bestFor: "Reliable validation scores on small-to-medium datasets", note: "Pass the whole Pipeline so scaling stays inside each fold" },
    ],
    vsOthers: [
      { versus: "Underfitting vs Overfitting", difference: "Underfitting means the model is too rigid to learn the pattern (high train & high val error). Overfitting means it memorized noise (near-zero train error, high val error)." },
      { versus: "Validation set vs Test set", difference: "Use validation/CV to pick hyperparameters and degrees; check the untouched test set once at the very end so choices don't leak test information." },
      { versus: "L1 (Lasso) vs L2 (Ridge)", difference: "L1 adds |w| and zeroes out coefficients; L2 adds w² and shrinks weights smoothly while keeping correlated features balanced." },
    ],
    pitfalls: [
      "Tuning degree or alpha repeatedly against the test set — the test set silently becomes training feedback.",
      "Applying L1/L2 penalties without StandardScaler — large-scale features get penalized less than small-scale ones.",
      "Assuming L1 zeroed weights prove a feature is useless when correlated features can swap who gets zeroed.",
      "Celebrating a high R² or low MSE without comparing against a DummyRegressor baseline.",
    ],
    sources: [
      { label: "sklearn Cross-validation guide", url: "https://scikit-learn.org/stable/modules/cross_validation.html" },
      { label: "sklearn Underfitting vs Overfitting example", url: "https://scikit-learn.org/stable/auto_examples/model_selection/plot_underfitting_overfitting.html" },
      { label: "sklearn Ridge, Lasso & ElasticNet guide", url: "https://scikit-learn.org/stable/modules/linear_model.html" },
    ],
  },
};

export const cheatsheetMetadata: Record<string, { title: string; description: string }> =
  Object.fromEntries(
    Object.values(cheatsheets).map((c) => [
      c.slug,
      { title: c.title, description: c.description },
    ]),
  );

export const cheatsheetList = Object.values(cheatsheets);
