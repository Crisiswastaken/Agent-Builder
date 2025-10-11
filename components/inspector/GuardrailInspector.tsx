/**
 * Guardrail Inspector Component  
 * Comprehensive inspector for Guardrail nodes with multi-toggle UI
 */

'use client';

import React from 'react';
import { Shield, ShieldAlert, ShieldCheck, ShieldQuestion, UserX } from 'lucide-react';
import { TextField } from '../ui/TextField';
import { SelectField } from '../ui/SelectField';
import { ToggleField } from '../ui/ToggleField';
import { FieldGroup } from '../ui/FieldGroup';
import { Button } from '../ui/Button';
import { 
  GuardrailType, 
  ModerationSeverity,
  GuardrailAction,
  guardrailConfigs,
  defaultGuardrailStates,
  type ActiveGuardrail
} from '@/lib/data/guardrails';
import { cn } from '@/lib/utils';

interface GuardrailInspectorProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  nodeData: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onUpdate: (field: string, value: any) => void;
}

export function GuardrailInspector({ nodeData, onUpdate }: GuardrailInspectorProps) {
  const activeGuardrails: Record<GuardrailType, ActiveGuardrail> = nodeData.activeGuardrails || defaultGuardrailStates;

  const updateGuardrail = (type: GuardrailType, updates: Partial<ActiveGuardrail>) => {
    const updated = {
      ...activeGuardrails,
      [type]: {
        ...activeGuardrails[type],
        ...updates,
      },
    };
    onUpdate('activeGuardrails', updated);
  };

  const getIcon = (type: GuardrailType) => {
    const iconMap = {
      [GuardrailType.PII]: <UserX className="w-5 h-5" />,
      [GuardrailType.MODERATION]: <ShieldAlert className="w-5 h-5" />,
      [GuardrailType.JAILBREAK]: <ShieldCheck className="w-5 h-5" />,
      [GuardrailType.HALLUCINATION]: <ShieldQuestion className="w-5 h-5" />,
    };
    return iconMap[type];
  };

  const hasActiveGuardrails = Object.values(activeGuardrails).some((g) => g.enabled);

  return (
    <div className="space-y-4">
      {/* Basic Fields */}
      <TextField
        label="Name"
        value={nodeData.label || 'Guardrail'}
        onChange={(value) => onUpdate('label', value)}
        placeholder="e.g., Input Validation"
        required
      />

      <TextField
        label="Input Variable"
        value={nodeData.inputVariable || 'input_as_text'}
        onChange={(value) => onUpdate('inputVariable', value)}
        placeholder="input_as_text"
        description="Variable to apply guardrails to"
        required
      />

      {/* Guardrails Configuration */}
      <FieldGroup title="Active Guardrails" collapsible={false}>
        <div className="space-y-3">
          {guardrailConfigs.map((config) => {
            const active = activeGuardrails[config.type];
            
            return (
              <div
                key={config.type}
                className={cn(
                  'border-2 rounded-lg p-3 transition-all',
                  active.enabled
                    ? 'border-purple-500 bg-purple-50'
                    : 'border-gray-200 bg-white'
                )}
              >
                {/* Main Toggle */}
                <div className="flex items-start gap-3 mb-3">
                  <div className={cn(
                    'p-2 rounded-lg',
                    active.enabled ? 'bg-purple-500 text-white' : 'bg-gray-100 text-gray-600'
                  )}>
                    {getIcon(config.type)}
                  </div>
                  <div className="flex-1">
                    <ToggleField
                      label={config.name}
                      value={active.enabled}
                      onChange={(enabled) => updateGuardrail(config.type, { enabled })}
                      description={config.description}
                    />
                  </div>
                </div>

                {/* Sub-options */}
                {active.enabled && (
                  <div className="ml-11 space-y-3 border-l-2 border-purple-300 pl-3">
                    {/* PII - Action */}
                    {config.type === GuardrailType.PII && (
                      <SelectField
                        label="Action"
                        value={active.action || GuardrailAction.REDACT}
                        onChange={(value) => updateGuardrail(config.type, { action: value as GuardrailAction })}
                        options={[
                          { value: GuardrailAction.REDACT, label: 'Redact PII' },
                          { value: GuardrailAction.FLAG, label: 'Flag for Review' },
                          { value: GuardrailAction.BLOCK, label: 'Block Request' },
                        ]}
                      />
                    )}

                    {/* Moderation - Severity + Action */}
                    {config.type === GuardrailType.MODERATION && (
                      <>
                        <SelectField
                          label="Severity Threshold"
                          value={active.severity || ModerationSeverity.CRITICAL}
                          onChange={(value) => updateGuardrail(config.type, { severity: value as ModerationSeverity })}
                          options={[
                            { value: ModerationSeverity.MOST_CRITICAL, label: 'Most Critical' },
                            { value: ModerationSeverity.CRITICAL, label: 'Critical' },
                            { value: ModerationSeverity.NORMAL, label: 'Normal' },
                          ]}
                          description="Minimum severity level to trigger"
                        />
                        <SelectField
                          label="Action"
                          value={active.action || GuardrailAction.BLOCK}
                          onChange={(value) => updateGuardrail(config.type, { action: value as GuardrailAction })}
                          options={[
                            { value: GuardrailAction.BLOCK, label: 'Block Request' },
                            { value: GuardrailAction.FLAG, label: 'Flag for Review' },
                          ]}
                        />
                      </>
                    )}

                    {/* Hallucination - Vector Store ID */}
                    {config.type === GuardrailType.HALLUCINATION && (
                      <>
                        <TextField
                          label="Vector Store ID"
                          value={active.vectorStoreId || ''}
                          onChange={(value) => updateGuardrail(config.type, { vectorStoreId: value })}
                          placeholder="vs_xxx..."
                          description="Vector store for fact verification"
                          required
                        />
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => alert('Vector store configuration coming soon!')}
                          className="w-full"
                        >
                          Configure Vector Store
                        </Button>
                      </>
                    )}

                    {/* Jailbreak - Keep on Task */}
                    {config.type === GuardrailType.JAILBREAK && (
                      <ToggleField
                        label="Keep on Task"
                        value={active.keepOnTask ?? true}
                        onChange={(value) => updateGuardrail(config.type, { keepOnTask: value })}
                        description="Attempt to redirect jailbreak attempts"
                      />
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </FieldGroup>

      {/* Path Configuration */}
      <FieldGroup title="Execution Paths">
        <div className="space-y-3">
          <div className="flex items-center gap-2 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
            <div className="w-3 h-3 rounded-full bg-emerald-500" />
            <div className="flex-1">
              <div className="text-xs font-medium text-emerald-900">Pass Path</div>
              <div className="text-xs text-emerald-700">All guardrails passed</div>
            </div>
          </div>

          <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="flex-1">
              <div className="text-xs font-medium text-red-900">Fail Path</div>
              <div className="text-xs text-red-700">One or more guardrails failed</div>
            </div>
          </div>
        </div>

        <ToggleField
          label="Continue on Error"
          value={nodeData.continueOnError ?? false}
          onChange={(value) => onUpdate('continueOnError', value)}
          description="Continue execution if guardrail check fails (not recommended for production)"
        />
      </FieldGroup>

      {/* Summary */}
      <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
        <div className="flex items-start gap-2">
          <Shield className="w-4 h-4 text-gray-600 mt-0.5" />
          <div>
            <div className="text-xs font-medium text-gray-900 mb-1">
              {hasActiveGuardrails
                ? `${Object.values(activeGuardrails).filter((g) => g.enabled).length} Active Guardrails`
                : 'No Active Guardrails'}
            </div>
              {hasActiveGuardrails && (
              <div className="text-xs text-gray-600">
                {Object.entries(activeGuardrails)
                  .filter(([, g]) => g.enabled)
                  .map(([type]) => guardrailConfigs.find((c) => c.type === type)?.name)
                  .join(', ')}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
