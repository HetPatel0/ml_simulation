export type ModelScores = {
  interpretability: number;
  trainSpeed: number;
  predictSpeed: number;
  tuningEase: number;
};

export type ModelSpec = {
  id: string;
  name: string;
  family: string;
  task: string;
  sklearn: string;
  summary: string;
  when: string;
  why: string;
  avoid: string;
  scaling: string;
  interpretability: string;
  training: string;
  prediction: string;
  probability: string;
  strengths: string[];
  limitations: string[];
  parameters: { name: string; meaning: string }[];
  tips: string[];
  alternatives: string[];
  scores?: ModelScores;
  speedTip?: string;
  article?: string;
  cheatsheet?: string;
};

export type FamilyProfile = {
  coreAssumption: string;
  when: string;
  why: string;
  avoid: string;
  scaling: string;
  interpretability: string;
  training: string;
  prediction: string;
  probability: string;
  speedTip: string;
  scores: ModelScores;
  strengths: string[];
  limitations: string[];
  tips: string[];
  alternatives: string[];
  parameters: { name: string; meaning: string }[];
};

export const defaultScores: ModelScores = {
  interpretability: 3,
  trainSpeed: 3,
  predictSpeed: 3,
  tuningEase: 3,
};

export function getModelScores(
  model: ModelSpec,
  familyProfiles?: Record<string, FamilyProfile>,
): ModelScores {
  return model.scores ?? familyProfiles?.[model.family]?.scores ?? defaultScores;
}

export function getModelSpeedTip(
  model: ModelSpec,
  familyProfiles?: Record<string, FamilyProfile>,
): string {
  return (
    model.speedTip ??
    familyProfiles?.[model.family]?.speedTip ??
    "Profile before tuning; start with the estimator's main complexity parameter."
  );
}

export function averageScores(
  models: ModelSpec[],
  familyProfiles?: Record<string, FamilyProfile>,
): ModelScores {
  if (!models.length) return defaultScores;
  const keys = Object.keys(defaultScores) as (keyof ModelScores)[];
  const result = {} as ModelScores;
  for (const key of keys) {
    const total = models.reduce(
      (sum, model) => sum + getModelScores(model, familyProfiles)[key],
      0,
    );
    result[key] = Math.round((total / models.length) * 10) / 10;
  }
  return result;
}
