/**
 * End Inspector Component
 * Inspector for End node with JSON schema generator
 */

'use client';

import React, { useState } from 'react';
import { Edit, Check, Code, FileJson } from 'lucide-react';
import { TextField, TextAreaField } from '../ui/TextField';
import { SelectField } from '../ui/SelectField';
import { FieldGroup } from '../ui/FieldGroup';
import { Button } from '../ui/Button';

interface EndInspectorProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  nodeData: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onUpdate: (field: string, value: any) => void;
}

export function EndInspector({ nodeData, onUpdate }: EndInspectorProps) {
  const [schemaPrompt, setSchemaPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showSchemaEditor, setShowSchemaEditor] = useState(false);

  // Mock JSON schema generator (in real implementation, this would call an API)
  const generateSchema = async () => {
    if (!schemaPrompt.trim()) {
      alert('Please enter a description for your output schema');
      return;
    }

    setIsGenerating(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Generate a sample schema based on prompt
    const generatedSchema = {
      type: 'object',
      properties: {
        status: {
          type: 'string',
          enum: ['success', 'error'],
          description: 'Status of the operation',
        },
        message: {
          type: 'string',
          description: 'Response message',
        },
        data: {
          type: 'object',
          description: 'Output data based on: ' + schemaPrompt,
        },
      },
      required: ['status', 'message'],
    };

    onUpdate('outputSchema', JSON.stringify(generatedSchema, null, 2));
    setIsGenerating(false);
    setSchemaPrompt('');
  };

  const validateSchema = () => {
    try {
      JSON.parse(nodeData.outputSchema || '{}');
      alert('✅ Schema is valid JSON!');
    } catch {
      alert('❌ Invalid JSON schema. Please fix syntax errors.');
    }
  };

  return (
    <div className="space-y-4">
      {/* Basic Fields */}
      <TextField
        label="Name"
        value={nodeData.label || 'End'}
        onChange={(value) => onUpdate('label', value)}
        placeholder="Exit point name"
      />

      <TextAreaField
        label="Description"
        value={nodeData.description || ''}
        onChange={(value) => onUpdate('description', value)}
        placeholder="Describe what this endpoint returns..."
        rows={2}
      />

      {/* Return Format */}
      <SelectField
        label="Return Format"
        value={nodeData.returnFormat || 'json'}
        onChange={(value) => onUpdate('returnFormat', value)}
        options={[
          { value: 'json', label: 'JSON Object' },
          { value: 'text', label: 'Plain Text' },
          { value: 'structured', label: 'Structured Data' },
        ]}
        description="How the workflow output should be formatted"
      />

      {/* JSON Schema Generator */}
      {nodeData.returnFormat !== 'text' && (
        <FieldGroup title="Output Schema" collapsible={false}>
          <div className="text-xs text-gray-600 mb-3">
            Define the structure of your workflow&apos;s output using natural language or JSON
            Schema
          </div>

          {/* AI Generator */}
          <div className="space-y-3">
            <div className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-200">
              <div className="flex items-center gap-2 mb-2">
                <Edit className="w-4 h-4 text-purple-600" />
                <span className="text-xs font-medium text-purple-900">
                  AI Schema Generator
                </span>
              </div>
              <textarea
                value={schemaPrompt}
                onChange={(e) => setSchemaPrompt(e.target.value)}
                placeholder="Describe your output structure... e.g., 'A list of search results with title, url, and description for each item'"
                rows={3}
                className="w-full px-3 py-2 text-sm border border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white resize-none"
              />
              <Button
                variant="primary"
                size="sm"
                icon={<Edit className="w-4 h-4" />}
                onClick={generateSchema}
                loading={isGenerating}
                disabled={!schemaPrompt.trim()}
                className="w-full mt-2"
              >
                {isGenerating ? 'Generating...' : '✏️ Generate Schema'}
              </Button>
            </div>

            {/* Manual Schema Editor */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-medium text-gray-700">JSON Schema</label>
                <button
                  onClick={() => setShowSchemaEditor(!showSchemaEditor)}
                  className="text-xs text-purple-600 hover:text-purple-700"
                >
                  {showSchemaEditor ? 'Hide Editor' : 'Edit Manually'}
                </button>
              </div>

              {showSchemaEditor ? (
                <div className="space-y-2">
                  <textarea
                    value={nodeData.outputSchema || '{\n  "type": "object"\n}'}
                    onChange={(e) => onUpdate('outputSchema', e.target.value)}
                    rows={12}
                    className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 font-mono bg-gray-50 resize-none"
                    spellCheck={false}
                  />
                  <div className="flex gap-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      icon={<Check className="w-4 h-4" />}
                      onClick={validateSchema}
                      className="flex-1"
                    >
                      Validate
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      icon={<Code className="w-4 h-4" />}
                      onClick={() => {
                        const formatted = JSON.stringify(
                          JSON.parse(nodeData.outputSchema || '{}'),
                          null,
                          2
                        );
                        onUpdate('outputSchema', formatted);
                      }}
                      className="flex-1"
                    >
                      Format
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                  {nodeData.outputSchema ? (
                    <pre className="text-xs text-gray-700 font-mono whitespace-pre-wrap break-words">
                      {nodeData.outputSchema.substring(0, 200)}
                      {nodeData.outputSchema.length > 200 && '...'}
                    </pre>
                  ) : (
                    <div className="text-xs text-gray-400 italic">No schema defined yet</div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Schema Templates */}
          <div className="pt-3 border-t border-gray-200">
            <div className="text-xs font-medium text-gray-700 mb-2">Quick Templates</div>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  const template = {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean' },
                      data: { type: 'object' },
                    },
                  };
                  onUpdate('outputSchema', JSON.stringify(template, null, 2));
                }}
                className="p-2 text-xs text-left border border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-colors"
              >
                <FileJson className="w-4 h-4 text-gray-500 mb-1" />
                <div className="font-medium">Simple Object</div>
              </button>
              <button
                onClick={() => {
                  const template = {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        id: { type: 'string' },
                        value: { type: 'string' },
                      },
                    },
                  };
                  onUpdate('outputSchema', JSON.stringify(template, null, 2));
                }}
                className="p-2 text-xs text-left border border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-colors"
              >
                <FileJson className="w-4 h-4 text-gray-500 mb-1" />
                <div className="font-medium">Array</div>
              </button>
            </div>
          </div>
        </FieldGroup>
      )}

      {/* Return Variable */}
      <TextField
        label="Return Variable (Optional)"
        value={nodeData.returnVariable || ''}
        onChange={(value) => onUpdate('returnVariable', value)}
        placeholder="e.g., final_result"
        description="State variable containing the output value"
      />

      {/* Info Box */}
      <div className="p-3 bg-red-50 rounded-lg border border-red-200">
        <div className="text-xs font-medium text-red-900 mb-1">Workflow Exit</div>
        <div className="text-xs text-red-700">
          This node terminates workflow execution and returns the specified output to the
          caller.
        </div>
      </div>
    </div>
  );
}
