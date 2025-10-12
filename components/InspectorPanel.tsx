'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useWorkflowStore } from '@/store/workflowStore';
import { NodeType } from '@/types/nodes';
import { AgentInspector } from './inspector/AgentInspector';
import { GuardrailInspector } from './inspector/GuardrailInspector';
import { MCPInspector } from './inspector/MCPInspector';
import { StartInspector } from './inspector/StartInspector';
import { EndInspector } from './inspector/EndInspector';
import {
  StateInspector,
  TransformInspector,
  WhileInspector,
  IfElseInspector,
  UserApprovalInspector,
  FileSearchInspector,
} from './inspector/AdditionalInspectors';

export default function InspectorPanel() {
  const { selectedNode, updateNode, selectNode } = useWorkflowStore();

  if (!selectedNode) return null;

  const handleClose = () => {
    selectNode(null);
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleUpdateField = (field: string, value: any) => {
    updateNode(selectedNode.id, { [field]: value });
  };

  // Route to appropriate inspector component
  const renderInspectorContent = () => {
    const nodeType = selectedNode.type;

    // Agent nodes
    if (
      nodeType === NodeType.AGENT ||
      nodeType === NodeType.CLASSIFICATION ||
      nodeType === NodeType.RETURN ||
      nodeType === NodeType.RETENTION ||
      nodeType === NodeType.INFORMATION
    ) {
      return <AgentInspector nodeData={selectedNode.data} onUpdate={handleUpdateField} />;
    }

    // Route to specific inspectors
    switch (nodeType) {
      case NodeType.START:
        return <StartInspector nodeData={selectedNode.data} onUpdate={handleUpdateField} />;
      
      case NodeType.END:
        return <EndInspector nodeData={selectedNode.data} onUpdate={handleUpdateField} />;
      
      case NodeType.GUARDRAIL:
        return <GuardrailInspector nodeData={selectedNode.data} onUpdate={handleUpdateField} />;
      
      case NodeType.MCP:
        return <MCPInspector nodeData={selectedNode.data} onUpdate={handleUpdateField} />;
      
      case NodeType.FILE_SEARCH:
        return <FileSearchInspector nodeData={selectedNode.data} onUpdate={handleUpdateField} />;
      
      case NodeType.STATE:
        return <StateInspector nodeData={selectedNode.data} onUpdate={handleUpdateField} />;
      
      case NodeType.TRANSFORM:
        return <TransformInspector nodeData={selectedNode.data} onUpdate={handleUpdateField} />;
      
      case NodeType.WHILE:
        return <WhileInspector nodeData={selectedNode.data} onUpdate={handleUpdateField} />;
      
      case NodeType.IF_ELSE:
        return <IfElseInspector nodeData={selectedNode.data} onUpdate={handleUpdateField} />;
      
      case NodeType.USER_APPROVAL:
        return <UserApprovalInspector nodeData={selectedNode.data} onUpdate={handleUpdateField} />;
      
      default:
        // Fallback for Note or unknown types
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">Label</label>
              <input
                type="text"
                value={selectedNode.data.label || ''}
                onChange={(e) => handleUpdateField('label', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">Description</label>
              <textarea
                value={selectedNode.data.description || ''}
                onChange={(e) => handleUpdateField('description', e.target.value)}
                rows={3}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
              />
            </div>
          </div>
        );
    }
  };

  return (
    <AnimatePresence>
      <motion.aside
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 20 }}
        className="w-80 glass flex flex-col h-full shadow-lg border-l border-white/20"
        style={{
          borderLeft: '1px solid rgba(255, 255, 255, 0.2)',
        }}
      >
        {/* Header */}
        <div className="p-4 flex items-center justify-between" style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.15)' }}>
          <h2 className="text-sm font-semibold text-gray-900">
            {selectedNode.data.label}
          </h2>
          <button
            onClick={handleClose}
            className="p-1 rounded-lg transition-colors"
            style={{
              background: 'rgba(255, 255, 255, 0.2)',
              backdropFilter: 'blur(10px)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
            }}
          >
            <X className="w-4 h-4 text-gray-600" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">
          {renderInspectorContent()}
        </div>
      </motion.aside>
    </AnimatePresence>
  );
}
