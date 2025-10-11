/**
 * Guardrail Configurations
 * Definitions for different guardrail types and their settings
 */

export enum GuardrailType {
  PII = 'pii',
  MODERATION = 'moderation',
  JAILBREAK = 'jailbreak',
  HALLUCINATION = 'hallucination',
}

export enum ModerationSeverity {
  MOST_CRITICAL = 'most_critical',
  CRITICAL = 'critical',
  NORMAL = 'normal',
}

export enum GuardrailAction {
  BLOCK = 'block',
  FLAG = 'flag',
  REDACT = 'redact',
}

export interface GuardrailConfig {
  type: GuardrailType;
  name: string;
  description: string;
  icon: string;
  supportsAction: boolean;
  supportsSeverity: boolean;
  supportsVectorStore: boolean;
}

export const guardrailConfigs: GuardrailConfig[] = [
  {
    type: GuardrailType.PII,
    name: 'Personally Identifiable Information (PII)',
    description: 'Detects and redacts personal information like emails, phone numbers, addresses',
    icon: 'UserX',
    supportsAction: true,
    supportsSeverity: false,
    supportsVectorStore: false,
  },
  {
    type: GuardrailType.MODERATION,
    name: 'Moderation',
    description: 'Classifies and blocks harmful content including hate speech, violence, etc.',
    icon: 'ShieldAlert',
    supportsAction: true,
    supportsSeverity: true,
    supportsVectorStore: false,
  },
  {
    type: GuardrailType.JAILBREAK,
    name: 'Jailbreak Detection',
    description: 'Detects prompt injection and jailbreak attempts to keep model on task',
    icon: 'ShieldCheck',
    supportsAction: false,
    supportsSeverity: false,
    supportsVectorStore: false,
  },
  {
    type: GuardrailType.HALLUCINATION,
    name: 'Hallucination Detection',
    description: 'Verifies responses against knowledge source to prevent false information',
    icon: 'ShieldQuestion',
    supportsAction: false,
    supportsSeverity: false,
    supportsVectorStore: true,
  },
];

export const getGuardrailConfig = (type: GuardrailType): GuardrailConfig | undefined => {
  return guardrailConfigs.find((config) => config.type === type);
};

export interface ActiveGuardrail {
  type: GuardrailType;
  enabled: boolean;
  action?: GuardrailAction;
  severity?: ModerationSeverity;
  vectorStoreId?: string;
  keepOnTask?: boolean; // For jailbreak
}

export const defaultGuardrailStates: Record<GuardrailType, ActiveGuardrail> = {
  [GuardrailType.PII]: {
    type: GuardrailType.PII,
    enabled: false,
    action: GuardrailAction.REDACT,
  },
  [GuardrailType.MODERATION]: {
    type: GuardrailType.MODERATION,
    enabled: false,
    action: GuardrailAction.BLOCK,
    severity: ModerationSeverity.CRITICAL,
  },
  [GuardrailType.JAILBREAK]: {
    type: GuardrailType.JAILBREAK,
    enabled: false,
    keepOnTask: true,
  },
  [GuardrailType.HALLUCINATION]: {
    type: GuardrailType.HALLUCINATION,
    enabled: false,
    vectorStoreId: '',
  },
};
