/**
 * Agent Inspector Component
 * Comprehensive inspector for Agent nodes with all OpenAI Agent Builder features
 */

'use client';

import React from 'react';
import { Edit } from 'lucide-react';
import { TextField, TextAreaField } from '../ui/TextField';
import { SelectField } from '../ui/SelectField';
import { SliderField } from '../ui/SliderField';
import { ToggleField } from '../ui/ToggleField';
import { FieldGroup } from '../ui/FieldGroup';
import { Button } from '../ui/Button';
import { models } from '@/lib/data/models';
import { reasoningLevels, verbosityLevels } from '@/lib/data/reasoningLevels';
import { outputFormats } from '@/lib/data/outputFormats';

interface AgentInspectorProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  nodeData: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onUpdate: (field: string, value: any) => void;
}

export function AgentInspector({ nodeData, onUpdate }: AgentInspectorProps) {
  const selectedModel = models.find(m => m.id === (nodeData.model || 'gpt-5'));
  const supportsReasoning = selectedModel?.supportsReasoning || false;

  return (
    <div className="space-y-4">
      {/* Basic Fields */}
      <TextField
        label="Name"
        value={nodeData.label || ''}
        onChange={(value) => onUpdate('label', value)}
        placeholder="e.g., YouTube Q/A Agent"
        description="Display name for this agent node"
        required
      />

      <TextAreaField
        label="Instructions"
        value={nodeData.systemPrompt || nodeData.instructions || ''}
        onChange={(value) => onUpdate('instructions', value)}
        placeholder="You are a helpful assistant that..."
        rows={5}
        description="System instructions defining agent behavior"
        monospace
      />

      {/* Prompt Generator Button */}
      <Button
        variant="ghost"
        size="sm"
        icon={<Edit className="w-4 h-4" />}
        onClick={() => {
          alert('Prompt generator coming soon!');
        }}
        className="w-full"
      >
        Generate Prompt with AI
      </Button>

      {/* Model Configuration */}
      <FieldGroup title="Model Configuration">
        <SelectField
          label="Model"
          value={nodeData.model || 'gpt-5'}
          onChange={(value) => onUpdate('model', value)}
          options={models.map((m) => ({
            value: m.id,
            label: m.name,
            description: m.description,
          }))}
          description={selectedModel?.description}
          required
        />

        {supportsReasoning && (
          <SelectField
            label="Reasoning Effort"
            value={nodeData.reasoningLevel || 'medium'}
            onChange={(value) => onUpdate('reasoningLevel', value)}
            options={reasoningLevels.map((r) => ({
              value: r.id,
              label: r.name,
              description: r.description,
            }))}
            description="How thoroughly the model reasons through responses"
          />
        )}

        <SelectField
          label="Output Format"
          value={nodeData.outputFormat || 'text'}
          onChange={(value) => onUpdate('outputFormat', value)}
          options={outputFormats.map((f) => ({
            value: f.id,
            label: f.name,
          }))}
          description="Format of the agent's response"
        />

        <SelectField
          label="Verbosity"
          value={nodeData.verbosity || 'medium'}
          onChange={(value) => onUpdate('verbosity', value)}
          options={verbosityLevels.map((v) => ({
            value: v.id,
            label: v.name,
            description: v.description,
          }))}
          description="Response length and detail level"
        />

        <SliderField
          label="Temperature"
          value={nodeData.temperature || 1}
          onChange={(value) => onUpdate('temperature', value)}
          min={0}
          max={2}
          step={0.1}
          minLabel="Precise"
          maxLabel="Creative"
          description="Controls randomness in responses"
        />
      </FieldGroup>

      {/* Context & History */}
      <FieldGroup title="Context & History">
        <ToggleField
          label="Include Chat History"
          value={nodeData.includeChatHistory ?? true}
          onChange={(value) => onUpdate('includeChatHistory', value)}
          description="Include previous messages for context"
        />

        <ToggleField
          label="Show Reasoning Summary"
          value={nodeData.showSummary ?? false}
          onChange={(value) => onUpdate('showSummary', value)}
          description="Display reasoning steps in chat"
        />

        <TextField
          label="Write Conversation History To"
          value={nodeData.conversationHistoryStateVar || ''}
          onChange={(value) => onUpdate('conversationHistoryStateVar', value)}
          placeholder="e.g., conversation_history"
          description="State variable to store conversation"
        />
      </FieldGroup>

      {/* Tools */}
      <FieldGroup title="Tools">
        <div className="space-y-3">
          <ToggleField
            label="File Search (Vector Store)"
            value={nodeData.enableFileSearch ?? false}
            onChange={(value) => onUpdate('enableFileSearch', value)}
            description="Enable RAG with vector store"
          />

          {nodeData.enableFileSearch && (
            <div className="ml-4 pl-3 border-l-2 border-purple-200 space-y-3">
              <TextField
                label="Vector Store ID"
                value={nodeData.vectorStoreId || ''}
                onChange={(value) => onUpdate('vectorStoreId', value)}
                placeholder="vs_xxx..."
                description="ID from file search configuration"
              />

              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  alert('File upload modal coming soon!');
                }}
                className="w-full"
              >
                Configure Vector Store
              </Button>
            </div>
          )}
        </div>
      </FieldGroup>

      {/* MCP Servers */}
      <FieldGroup title="MCP Servers">
        <div className="space-y-3">
          {nodeData.mcpServers && nodeData.mcpServers.length > 0 ? (
            <div className="space-y-2">
              {nodeData.mcpServers.map((server: string, index: number) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-2 bg-gray-50 rounded-lg text-xs"
                >
                  <span className="font-medium">{server}</span>
                  <button
                    onClick={() => {
                      const updated = [...nodeData.mcpServers];
                      updated.splice(index, 1);
                      onUpdate('mcpServers', updated);
                    }}
                    className="text-red-500 hover:text-red-700"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-gray-500 italic">No MCP servers configured</p>
          )}

          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              alert('MCP server selection coming soon!');
            }}
            className="w-full"
          >
            + Add MCP Server
          </Button>
        </div>
      </FieldGroup>

      {/* Advanced Settings */}
      <FieldGroup title="Advanced Settings" defaultOpen={false}>
        <SliderField
          label="Max Tokens"
          value={nodeData.maxTokens || selectedModel?.maxTokens || 4096}
          onChange={(value) => onUpdate('maxTokens', value)}
          min={256}
          max={selectedModel?.maxTokens || 16000}
          step={256}
          description="Maximum tokens in response"
        />

        <SliderField
          label="Top P"
          value={nodeData.topP || 1}
          onChange={(value) => onUpdate('topP', value)}
          min={0}
          max={1}
          step={0.05}
          description="Nucleus sampling parameter"
        />

        <SliderField
          label="Frequency Penalty"
          value={nodeData.frequencyPenalty || 0}
          onChange={(value) => onUpdate('frequencyPenalty', value)}
          min={0}
          max={2}
          step={0.1}
          description="Reduce repetition of token sequences"
        />

        <SliderField
          label="Presence Penalty"
          value={nodeData.presencePenalty || 0}
          onChange={(value) => onUpdate('presencePenalty', value)}
          min={0}
          max={2}
          step={0.1}
          description="Reduce repetition of topics"
        />
      </FieldGroup>
    </div>
  );
}
