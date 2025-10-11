/**
 * AI Model Definitions
 * List of available models for Agent nodes
 */

export interface ModelDefinition {
  id: string;
  name: string;
  description: string;
  maxTokens: number;
  supportsReasoning: boolean;
  costTier: 'low' | 'medium' | 'high';
}

export const models: ModelDefinition[] = [
  {
    id: 'gpt-5',
    name: 'GPT-5',
    description: 'Most capable model with advanced reasoning',
    maxTokens: 128000,
    supportsReasoning: true,
    costTier: 'high',
  },
  {
    id: 'gpt5-mini',
    name: 'GPT-5 Mini',
    description: 'Fast and cost-effective GPT-5 variant',
    maxTokens: 128000,
    supportsReasoning: true,
    costTier: 'medium',
  },
  {
    id: 'gpt-4o',
    name: 'GPT-4o',
    description: 'Optimized GPT-4 with improved performance',
    maxTokens: 128000,
    supportsReasoning: false,
    costTier: 'high',
  },
  {
    id: 'gpt-4-turbo',
    name: 'GPT-4 Turbo',
    description: 'Fast GPT-4 variant with large context',
    maxTokens: 128000,
    supportsReasoning: false,
    costTier: 'high',
  },
  {
    id: 'gpt-4',
    name: 'GPT-4',
    description: 'Powerful multimodal model',
    maxTokens: 8192,
    supportsReasoning: false,
    costTier: 'high',
  },
  {
    id: 'gpt-3.5-turbo',
    name: 'GPT-3.5 Turbo',
    description: 'Fast and affordable model',
    maxTokens: 16385,
    supportsReasoning: false,
    costTier: 'low',
  },
];

export const getModelById = (id: string): ModelDefinition | undefined => {
  return models.find((model) => model.id === id);
};

export const getModelsByReasoning = (supportsReasoning: boolean): ModelDefinition[] => {
  return models.filter((model) => model.supportsReasoning === supportsReasoning);
};
