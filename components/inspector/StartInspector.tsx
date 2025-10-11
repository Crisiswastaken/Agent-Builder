/**
 * Start Inspector Component
 * Inspector for Start node with input and state variables
 */

'use client';

import React, { useState } from 'react';
import { Plus, X, Type, Variable } from 'lucide-react';
import { TextField, TextAreaField } from '../ui/TextField';
import { SelectField } from '../ui/SelectField';
import { FieldGroup } from '../ui/FieldGroup';
import { Button } from '../ui/Button';
import { cn } from '@/lib/utils';

interface VariableDefinition {
  name: string;
  type: 'text' | 'number' | 'boolean' | 'json' | 'array';
  description?: string;
  defaultValue?: string;
}

interface StartInspectorProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  nodeData: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onUpdate: (field: string, value: any) => void;
}

export function StartInspector({ nodeData, onUpdate }: StartInspectorProps) {
  const [showAddInput, setShowAddInput] = useState(false);
  const [showAddState, setShowAddState] = useState(false);
  const [newVariable, setNewVariable] = useState<Partial<VariableDefinition>>({
    type: 'text',
  });

  const inputVariables: VariableDefinition[] = nodeData.inputVariables || [
    { name: 'input_as_text', type: 'text', description: 'Default user input variable' },
  ];
  const stateVariables: VariableDefinition[] = nodeData.stateVariables || [];

  const addInputVariable = () => {
    if (!newVariable.name) {
      alert('Variable name is required');
      return;
    }
    const updated = [...inputVariables, newVariable as VariableDefinition];
    onUpdate('inputVariables', updated);
    setNewVariable({ type: 'text' });
    setShowAddInput(false);
  };

  const addStateVariable = () => {
    if (!newVariable.name) {
      alert('Variable name is required');
      return;
    }
    const updated = [...stateVariables, newVariable as VariableDefinition];
    onUpdate('stateVariables', updated);
    setNewVariable({ type: 'text' });
    setShowAddState(false);
  };

  const removeInputVariable = (index: number) => {
    const updated = [...inputVariables];
    updated.splice(index, 1);
    onUpdate('inputVariables', updated);
  };

  const removeStateVariable = (index: number) => {
    const updated = [...stateVariables];
    updated.splice(index, 1);
    onUpdate('stateVariables', updated);
  };

  const VariableTypeIcon = () => {
    return <Type className="w-4 h-4 text-gray-500" />;
  };

  const renderVariableForm = (onAdd: () => void, onCancel: () => void) => (
    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-3">
      <TextField
        label="Variable Name"
        value={newVariable.name || ''}
        onChange={(value) => setNewVariable({ ...newVariable, name: value })}
        placeholder="e.g., user_query"
        required
      />

      <SelectField
        label="Variable Type"
        value={newVariable.type || 'text'}
        onChange={(value) =>
          setNewVariable({ ...newVariable, type: value as VariableDefinition['type'] })
        }
        options={[
          { value: 'text', label: 'Text (String)' },
          { value: 'number', label: 'Number' },
          { value: 'boolean', label: 'Boolean' },
          { value: 'json', label: 'JSON Object' },
          { value: 'array', label: 'Array' },
        ]}
      />

      <TextAreaField
        label="Description"
        value={newVariable.description || ''}
        onChange={(value) => setNewVariable({ ...newVariable, description: value })}
        placeholder="Describe this variable's purpose..."
        rows={2}
      />

      <TextField
        label="Default Value (Optional)"
        value={newVariable.defaultValue || ''}
        onChange={(value) => setNewVariable({ ...newVariable, defaultValue: value })}
        placeholder="Default value..."
      />

      <div className="flex gap-2">
        <Button variant="primary" size="sm" onClick={onAdd} className="flex-1">
          Add Variable
        </Button>
        <Button variant="ghost" size="sm" onClick={onCancel} className="flex-1">
          Cancel
        </Button>
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      {/* Basic Fields */}
      <TextField
        label="Name"
        value={nodeData.label || 'Start'}
        onChange={(value) => onUpdate('label', value)}
        placeholder="Entry point name"
      />

      <TextAreaField
        label="Description"
        value={nodeData.description || ''}
        onChange={(value) => onUpdate('description', value)}
        placeholder="Describe what this workflow does..."
        rows={3}
      />

      {/* Input Variables */}
      <FieldGroup title="Input Variables" collapsible={false}>
        <div className="text-xs text-gray-600 mb-3">
          Variables passed when the workflow starts (e.g., from user input)
        </div>

        <div className="space-y-2">
          {inputVariables.map((variable, index) => (
            <div
              key={index}
              className={cn(
                'flex items-start gap-2 p-3 rounded-lg border',
                variable.name === 'input_as_text'
                  ? 'bg-purple-50 border-purple-200'
                  : 'bg-white border-gray-200'
              )}
            >
              <div className="p-1.5 rounded bg-white border border-gray-200">
                <VariableTypeIcon />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-mono font-medium text-gray-900">
                    {variable.name}
                  </span>
                  <span className="text-xs px-1.5 py-0.5 rounded bg-gray-100 text-gray-600">
                    {variable.type}
                  </span>
                  {variable.name === 'input_as_text' && (
                    <span className="text-xs px-1.5 py-0.5 rounded bg-purple-100 text-purple-700">
                      Default
                    </span>
                  )}
                </div>
                {variable.description && (
                  <div className="text-xs text-gray-500 mt-1">{variable.description}</div>
                )}
              </div>
              {variable.name !== 'input_as_text' && (
                <button
                  onClick={() => removeInputVariable(index)}
                  className="p-1 hover:bg-red-100 rounded text-red-500 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}

          {!showAddInput ? (
            <Button
              variant="secondary"
              size="sm"
              icon={<Plus className="w-4 h-4" />}
              onClick={() => setShowAddInput(true)}
              className="w-full"
            >
              Add Input Variable
            </Button>
          ) : (
            renderVariableForm(addInputVariable, () => {
              setShowAddInput(false);
              setNewVariable({ type: 'text' });
            })
          )}
        </div>
      </FieldGroup>

      {/* State Variables */}
      <FieldGroup title="State Variables" collapsible={false}>
        <div className="text-xs text-gray-600 mb-3">
          Persistent variables accessible throughout the entire workflow
        </div>

        <div className="space-y-2">
          {stateVariables.length > 0 ? (
            stateVariables.map((variable, index) => (
              <div
                key={index}
                className="flex items-start gap-2 p-3 bg-white border border-gray-200 rounded-lg"
              >
                <div className="p-1.5 rounded bg-gray-50 border border-gray-200">
                  <Variable className="w-4 h-4 text-gray-500" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-mono font-medium text-gray-900">
                      {variable.name}
                    </span>
                    <span className="text-xs px-1.5 py-0.5 rounded bg-gray-100 text-gray-600">
                      {variable.type}
                    </span>
                  </div>
                  {variable.description && (
                    <div className="text-xs text-gray-500 mt-1">{variable.description}</div>
                  )}
                  {variable.defaultValue && (
                    <div className="text-xs text-gray-600 mt-1">
                      Default: <code className="font-mono">{variable.defaultValue}</code>
                    </div>
                  )}
                </div>
                <button
                  onClick={() => removeStateVariable(index)}
                  className="p-1 hover:bg-red-100 rounded text-red-500 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))
          ) : (
            <div className="text-center py-6 text-gray-400 text-xs italic">
              No state variables defined
            </div>
          )}

          {!showAddState ? (
            <Button
              variant="secondary"
              size="sm"
              icon={<Plus className="w-4 h-4" />}
              onClick={() => setShowAddState(true)}
              className="w-full"
            >
              Add State Variable
            </Button>
          ) : (
            renderVariableForm(addStateVariable, () => {
              setShowAddState(false);
              setNewVariable({ type: 'text' });
            })
          )}
        </div>
      </FieldGroup>

      {/* Info Box */}
      <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
        <div className="text-xs font-medium text-blue-900 mb-1">Entry Point</div>
        <div className="text-xs text-blue-700">
          This node marks the beginning of your workflow. Configure input and state variables
          that will be available throughout execution.
        </div>
      </div>
    </div>
  );
}
