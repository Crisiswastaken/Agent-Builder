'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useWorkflowStore } from '@/store/workflowStore';
import { NodeType, GuardrailType } from '@/types/nodes';

export default function InspectorPanel() {
  const { selectedNode, updateNode, selectNode } = useWorkflowStore();

  if (!selectedNode) return null;

  const handleClose = () => {
    selectNode(null);
  };

  const handleUpdateField = (field: string, value: any) => {
    updateNode(selectedNode.id, { [field]: value });
  };

  return (
    <AnimatePresence>
      <motion.aside
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 20 }}
        className="w-80 border-l border-gray-200 bg-white flex flex-col h-full"
      >
        {/* Header */}
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-gray-900">
            {selectedNode.data.label}
          </h2>
          <button
            onClick={handleClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-4 h-4 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="space-y-4">
            {/* Label */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">
                Label
              </label>
              <input
                type="text"
                value={selectedNode.data.label || ''}
                onChange={(e) => handleUpdateField('label', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">
                Description
              </label>
              <textarea
                value={selectedNode.data.description || ''}
                onChange={(e) => handleUpdateField('description', e.target.value)}
                rows={3}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
              />
            </div>

            {/* Agent-specific fields */}
            {(selectedNode.type === NodeType.AGENT ||
              selectedNode.type === NodeType.CLASSIFICATION ||
              selectedNode.type === NodeType.RETURN ||
              selectedNode.type === NodeType.RETENTION ||
              selectedNode.type === NodeType.INFORMATION) && (
              <>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Model
                  </label>
                  <select
                    value={(selectedNode.data as any).model || 'gpt-4'}
                    onChange={(e) => handleUpdateField('model', e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="gpt-4">GPT-4</option>
                    <option value="gpt-4-turbo">GPT-4 Turbo</option>
                    <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    System Prompt
                  </label>
                  <textarea
                    value={(selectedNode.data as any).systemPrompt || ''}
                    onChange={(e) =>
                      handleUpdateField('systemPrompt', e.target.value)
                    }
                    rows={5}
                    placeholder="Enter system instructions..."
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Temperature
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="2"
                    step="0.1"
                    value={(selectedNode.data as any).temperature || 1}
                    onChange={(e) =>
                      handleUpdateField('temperature', parseFloat(e.target.value))
                    }
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>Precise</span>
                    <span>{(selectedNode.data as any).temperature || 1}</span>
                    <span>Creative</span>
                  </div>
                </div>
              </>
            )}

            {/* Guardrail-specific fields */}
            {selectedNode.type === NodeType.GUARDRAIL && (
              <>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Guardrail Type
                  </label>
                  <select
                    value={
                      (selectedNode.data as any).guardrailType ||
                      GuardrailType.JAILBREAK
                    }
                    onChange={(e) =>
                      handleUpdateField('guardrailType', e.target.value)
                    }
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value={GuardrailType.JAILBREAK}>Jailbreak</option>
                    <option value={GuardrailType.HALLUCINATION}>
                      Hallucination
                    </option>
                    <option value={GuardrailType.PII}>PII Detection</option>
                    <option value={GuardrailType.CUSTOM}>Custom</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Action
                  </label>
                  <select
                    value={(selectedNode.data as any).action || 'block'}
                    onChange={(e) => handleUpdateField('action', e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="block">Block</option>
                    <option value="flag">Flag</option>
                    <option value="modify">Modify</option>
                  </select>
                </div>
              </>
            )}

            {/* If/Else-specific fields */}
            {selectedNode.type === NodeType.IF_ELSE && (
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Condition
                </label>
                <input
                  type="text"
                  value={(selectedNode.data as any).condition || ''}
                  onChange={(e) => handleUpdateField('condition', e.target.value)}
                  placeholder="e.g., sentiment == 'positive'"
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent font-mono"
                />
              </div>
            )}

            {/* File Search-specific fields */}
            {selectedNode.type === NodeType.FILE_SEARCH && (
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Max Results
                </label>
                <input
                  type="number"
                  value={(selectedNode.data as any).maxResults || 5}
                  onChange={(e) =>
                    handleUpdateField('maxResults', parseInt(e.target.value))
                  }
                  min="1"
                  max="20"
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            )}
          </div>
        </div>
      </motion.aside>
    </AnimatePresence>
  );
}
