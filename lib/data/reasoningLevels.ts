/**
 * Reasoning Effort Levels
 * Available reasoning levels for GPT-5 models
 */

export enum ReasoningLevel {
  MINIMUM = 'minimum',
  MEDIUM = 'medium',
  HIGH = 'high',
}

export interface ReasoningLevelDefinition {
  id: ReasoningLevel;
  name: string;
  description: string;
  value: number; // 0-2 scale for slider
}

export const reasoningLevels: ReasoningLevelDefinition[] = [
  {
    id: ReasoningLevel.MINIMUM,
    name: 'Minimum',
    description: 'Fastest responses with basic reasoning',
    value: 0,
  },
  {
    id: ReasoningLevel.MEDIUM,
    name: 'Medium',
    description: 'Balanced speed and reasoning depth',
    value: 1,
  },
  {
    id: ReasoningLevel.HIGH,
    name: 'High',
    description: 'Deepest reasoning for complex tasks',
    value: 2,
  },
];

export const getReasoningLevelById = (id: ReasoningLevel): ReasoningLevelDefinition | undefined => {
  return reasoningLevels.find((level) => level.id === id);
};

export const getReasoningLevelByValue = (value: number): ReasoningLevelDefinition => {
  if (value <= 0.5) return reasoningLevels[0];
  if (value <= 1.5) return reasoningLevels[1];
  return reasoningLevels[2];
};

/**
 * Verbosity Levels
 * Control response length
 */

export enum VerbosityLevel {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
}

export interface VerbosityLevelDefinition {
  id: VerbosityLevel;
  name: string;
  description: string;
}

export const verbosityLevels: VerbosityLevelDefinition[] = [
  {
    id: VerbosityLevel.LOW,
    name: 'Low',
    description: 'Concise, brief responses',
  },
  {
    id: VerbosityLevel.MEDIUM,
    name: 'Medium',
    description: 'Balanced detail and brevity',
  },
  {
    id: VerbosityLevel.HIGH,
    name: 'High',
    description: 'Detailed, comprehensive responses',
  },
];

export const getVerbosityLevelById = (id: VerbosityLevel): VerbosityLevelDefinition | undefined => {
  return verbosityLevels.find((level) => level.id === id);
};
