/**
 * Additional Node Inspectors
 * Inspectors for State, Transform, While, If/Else, User Approval, File Search nodes
 */

'use client';

import React from 'react';
import { TextField, TextAreaField } from '../ui/TextField';
import { SelectField } from '../ui/SelectField';
import { SliderField } from '../ui/SliderField';
import { ToggleField } from '../ui/ToggleField';
import { FieldGroup } from '../ui/FieldGroup';

interface InspectorProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  nodeData: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onUpdate: (field: string, value: any) => void;
}

// State Node Inspector
export function StateInspector({ nodeData, onUpdate }: InspectorProps) {
  return (
    <div className="space-y-4">
      <TextField
        label="Name"
        value={nodeData.label || 'State'}
        onChange={(value) => onUpdate('label', value)}
        placeholder="e.g., conversation_history"
        required
      />

      <SelectField
        label="Operation"
        value={nodeData.operation || 'set'}
        onChange={(value) => onUpdate('operation', value)}
        options={[
          { value: 'set', label: 'Set Value' },
          { value: 'get', label: 'Get Value' },
          { value: 'update', label: 'Update Value' },
          { value: 'delete', label: 'Delete Value' },
        ]}
      />

      <TextField
        label="Variable Name"
        value={nodeData.variableName || ''}
        onChange={(value) => onUpdate('variableName', value)}
        placeholder="e.g., user_context"
        required
      />

      <TextAreaField
        label="Value / Expression"
        value={nodeData.value || ''}
        onChange={(value) => onUpdate('value', value)}
        placeholder="Value to store or expression to evaluate..."
        rows={4}
        monospace
      />

      <SelectField
        label="Value Type"
        value={nodeData.valueType || 'text'}
        onChange={(value) => onUpdate('valueType', value)}
        options={[
          { value: 'text', label: 'Text' },
          { value: 'number', label: 'Number' },
          { value: 'boolean', label: 'Boolean' },
          { value: 'json', label: 'JSON' },
          { value: 'array', label: 'Array' },
        ]}
      />

      <div className="p-3 bg-cyan-50 rounded-lg border border-cyan-200">
        <div className="text-xs font-medium text-cyan-900 mb-1">State Management</div>
        <div className="text-xs text-cyan-700">
          Store, retrieve, or modify persistent variables accessible throughout the workflow.
        </div>
      </div>
    </div>
  );
}

// Transform Node Inspector
export function TransformInspector({ nodeData, onUpdate }: InspectorProps) {
  return (
    <div className="space-y-4">
      <TextField
        label="Name"
        value={nodeData.label || 'Transform'}
        onChange={(value) => onUpdate('label', value)}
        placeholder="e.g., Format Response"
        required
      />

      <TextField
        label="Input Variable"
        value={nodeData.inputVariable || ''}
        onChange={(value) => onUpdate('inputVariable', value)}
        placeholder="Variable to transform"
        required
      />

      <FieldGroup title="Transformation" collapsible={false}>
        <SelectField
          label="Transform Type"
          value={nodeData.transformType || 'cel'}
          onChange={(value) => onUpdate('transformType', value)}
          options={[
            { value: 'cel', label: 'CEL Expression' },
            { value: 'json_path', label: 'JSON Path' },
            { value: 'template', label: 'Template' },
            { value: 'custom', label: 'Custom Function' },
          ]}
        />

        <TextAreaField
          label="Expression / Template"
          value={nodeData.expression || ''}
          onChange={(value) => onUpdate('expression', value)}
          placeholder="CEL expression or transformation logic..."
          rows={6}
          monospace
          description="Use CEL (Common Expression Language) for transformations"
        />
      </FieldGroup>

      <TextField
        label="Output Variable"
        value={nodeData.outputVariable || ''}
        onChange={(value) => onUpdate('outputVariable', value)}
        placeholder="Where to store result"
        required
      />

      <SelectField
        label="Output Format"
        value={nodeData.outputFormat || 'json'}
        onChange={(value) => onUpdate('outputFormat', value)}
        options={[
          { value: 'json', label: 'JSON' },
          { value: 'text', label: 'Text' },
          { value: 'number', label: 'Number' },
          { value: 'boolean', label: 'Boolean' },
        ]}
      />

      <div className="p-3 bg-cyan-50 rounded-lg border border-cyan-200">
        <div className="text-xs font-medium text-cyan-900 mb-1">Data Transformation</div>
        <div className="text-xs text-cyan-700">
          Reshape, filter, or modify data using expressions before passing to next node.
        </div>
      </div>
    </div>
  );
}

// While Loop Inspector
export function WhileInspector({ nodeData, onUpdate }: InspectorProps) {
  return (
    <div className="space-y-4">
      <TextField
        label="Name"
        value={nodeData.label || 'While Loop'}
        onChange={(value) => onUpdate('label', value)}
        placeholder="e.g., Poll Until Complete"
        required
      />

      <TextAreaField
        label="Condition (CEL)"
        value={nodeData.condition || ''}
        onChange={(value) => onUpdate('condition', value)}
        placeholder="e.g., status != 'completed' && iterations < 10"
        rows={3}
        monospace
        required
        description="Loop continues while this condition is true"
      />

      <SliderField
        label="Max Iterations"
        value={nodeData.maxIterations || 10}
        onChange={(value) => onUpdate('maxIterations', value)}
        min={1}
        max={100}
        step={1}
        description="Safety limit to prevent infinite loops"
      />

      <SliderField
        label="Delay Between Iterations (seconds)"
        value={nodeData.delay || 1}
        onChange={(value) => onUpdate('delay', value)}
        min={0}
        max={60}
        step={1}
        description="Wait time between loop iterations"
      />

      <TextField
        label="Counter Variable"
        value={nodeData.counterVariable || 'iteration_count'}
        onChange={(value) => onUpdate('counterVariable', value)}
        placeholder="iteration_count"
        description="Stores current iteration number"
      />

      <ToggleField
        label="Continue on Error"
        value={nodeData.continueOnError ?? false}
        onChange={(value) => onUpdate('continueOnError', value)}
        description="Continue looping if an error occurs"
      />

      <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
        <div className="text-xs font-medium text-blue-900 mb-1">Loop Control</div>
        <div className="text-xs text-blue-700">
          Execute connected nodes repeatedly while condition is true. Use CEL expressions for
          conditions.
        </div>
      </div>
    </div>
  );
}

// If/Else Inspector
export function IfElseInspector({ nodeData, onUpdate }: InspectorProps) {
  return (
    <div className="space-y-4">
      <TextField
        label="Name"
        value={nodeData.label || 'If/Else'}
        onChange={(value) => onUpdate('label', value)}
        placeholder="e.g., Check Sentiment"
        required
      />

      <TextAreaField
        label="Condition (CEL)"
        value={nodeData.condition || ''}
        onChange={(value) => onUpdate('condition', value)}
        placeholder="e.g., sentiment == 'positive' || score > 0.7"
        rows={3}
        monospace
        required
        description="Condition to evaluate (true = if path, false = else path)"
      />

      <FieldGroup title="Condition Examples" defaultOpen={false}>
        <div className="space-y-2 text-xs">
          <div className="p-2 bg-gray-50 rounded font-mono">
            sentiment == &apos;positive&apos;
          </div>
          <div className="p-2 bg-gray-50 rounded font-mono">
            score {'>'} 0.7 && confidence {'>'} 0.5
          </div>
          <div className="p-2 bg-gray-50 rounded font-mono">
            status in [&apos;approved&apos;, &apos;pending&apos;]
          </div>
          <div className="p-2 bg-gray-50 rounded font-mono">
            items.size() {'>'} 0
          </div>
        </div>
      </FieldGroup>

      <div className="space-y-3">
        <div className="flex items-center gap-2 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
          <div className="w-3 h-3 rounded-full bg-emerald-500" />
          <div className="flex-1">
            <div className="text-xs font-medium text-emerald-900">True Path (If)</div>
            <div className="text-xs text-emerald-700">Condition evaluates to true</div>
          </div>
        </div>

        <div className="flex items-center gap-2 p-3 bg-gray-50 border border-gray-200 rounded-lg">
          <div className="w-3 h-3 rounded-full bg-gray-500" />
          <div className="flex-1">
            <div className="text-xs font-medium text-gray-900">False Path (Else)</div>
            <div className="text-xs text-gray-700">Condition evaluates to false</div>
          </div>
        </div>
      </div>

      <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
        <div className="text-xs font-medium text-blue-900 mb-1">Conditional Branching</div>
        <div className="text-xs text-blue-700">
          Route workflow execution based on conditional logic using CEL expressions.
        </div>
      </div>
    </div>
  );
}

// User Approval Inspector
export function UserApprovalInspector({ nodeData, onUpdate }: InspectorProps) {
  return (
    <div className="space-y-4">
      <TextField
        label="Name"
        value={nodeData.label || 'User Approval'}
        onChange={(value) => onUpdate('label', value)}
        placeholder="e.g., Manager Review"
        required
      />

      <TextAreaField
        label="Approval Message"
        value={nodeData.approvalMessage || ''}
        onChange={(value) => onUpdate('approvalMessage', value)}
        placeholder="Please review and approve this action..."
        rows={3}
        description="Message shown to approver"
      />

      <TextField
        label="Approver Email(s)"
        value={nodeData.approverEmails || ''}
        onChange={(value) => onUpdate('approverEmails', value)}
        placeholder="user@example.com, manager@example.com"
        description="Comma-separated email addresses"
      />

      <SliderField
        label="Timeout (hours)"
        value={nodeData.timeoutHours || 24}
        onChange={(value) => onUpdate('timeoutHours', value)}
        min={1}
        max={168}
        step={1}
        description="Auto-reject if no response within timeout"
      />

      <SelectField
        label="On Timeout"
        value={nodeData.onTimeout || 'reject'}
        onChange={(value) => onUpdate('onTimeout', value)}
        options={[
          { value: 'reject', label: 'Reject (Default Path)' },
          { value: 'approve', label: 'Approve (Approval Path)' },
          { value: 'error', label: 'Throw Error' },
        ]}
      />

      <ToggleField
        label="Allow Comments"
        value={nodeData.allowComments ?? true}
        onChange={(value) => onUpdate('allowComments', value)}
        description="Let approver add comments"
      />

      <ToggleField
        label="Require Comment on Rejection"
        value={nodeData.requireCommentOnReject ?? false}
        onChange={(value) => onUpdate('requireCommentOnReject', value)}
        description="Force comment when rejecting"
      />

      <div className="space-y-2">
        <div className="flex items-center gap-2 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
          <div className="w-3 h-3 rounded-full bg-emerald-500" />
          <div className="flex-1">
            <div className="text-xs font-medium text-emerald-900">Approved Path</div>
            <div className="text-xs text-emerald-700">User approves the action</div>
          </div>
        </div>

        <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="flex-1">
            <div className="text-xs font-medium text-red-900">Rejected Path</div>
            <div className="text-xs text-red-700">User rejects or timeout occurs</div>
          </div>
        </div>
      </div>

      <div className="p-3 bg-cyan-50 rounded-lg border border-cyan-200">
        <div className="text-xs font-medium text-cyan-900 mb-1">Human-in-the-Loop</div>
        <div className="text-xs text-cyan-700">
          Pause execution until a human approver reviews and approves/rejects the workflow.
        </div>
      </div>
    </div>
  );
}

// File Search Inspector
export function FileSearchInspector({ nodeData, onUpdate }: InspectorProps) {
  return (
    <div className="space-y-4">
      <TextField
        label="Name"
        value={nodeData.label || 'File Search'}
        onChange={(value) => onUpdate('label', value)}
        placeholder="e.g., Search Knowledge Base"
        required
      />

      <TextField
        label="Query Variable"
        value={nodeData.queryVariable || 'input_as_text'}
        onChange={(value) => onUpdate('queryVariable', value)}
        placeholder="Variable containing search query"
        required
      />

      <TextField
        label="Vector Store ID"
        value={nodeData.vectorStoreId || ''}
        onChange={(value) => onUpdate('vectorStoreId', value)}
        placeholder="vs_xxx..."
        required
        description="ID from vector store configuration"
      />

      <SliderField
        label="Max Results"
        value={nodeData.maxResults || 5}
        onChange={(value) => onUpdate('maxResults', value)}
        min={1}
        max={20}
        step={1}
        description="Maximum number of search results"
      />

      <SliderField
        label="Similarity Threshold"
        value={nodeData.similarityThreshold || 0.7}
        onChange={(value) => onUpdate('similarityThreshold', value)}
        min={0}
        max={1}
        step={0.05}
        description="Minimum similarity score (0-1)"
      />

      <TextField
        label="Output Variable"
        value={nodeData.outputVariable || 'search_results'}
        onChange={(value) => onUpdate('outputVariable', value)}
        placeholder="Variable to store results"
      />

      <ToggleField
        label="Include Metadata"
        value={nodeData.includeMetadata ?? true}
        onChange={(value) => onUpdate('includeMetadata', value)}
        description="Include file metadata in results"
      />

      <div className="p-3 bg-amber-50 rounded-lg border border-amber-200">
        <div className="text-xs font-medium text-amber-900 mb-1">RAG Search</div>
        <div className="text-xs text-amber-700">
          Search vector store using semantic similarity to retrieve relevant context.
        </div>
      </div>
    </div>
  );
}
