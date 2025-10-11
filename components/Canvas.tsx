'use client';

import { useCallback, useRef, DragEvent, useState } from 'react';
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  BackgroundVariant,
  NodeTypes,
  ReactFlowProvider,
  ReactFlowInstance,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { useWorkflowStore } from '@/store/workflowStore';
import { NodeType } from '@/types/nodes';
import {
  StartNode,
  EndNode,
  AgentNode,
  ClassificationNode,
  IfElseNode,
  FileSearchNode,
  GuardrailNode,
  MCPNode,
  UserApprovalNode,
  NoteNode,
  ReturnNode,
  RetentionNode,
  InformationNode,
  StateNode,
  TransformNode,
  WhileNode,
} from './nodes/CustomNodes';

const nodeTypes: NodeTypes = {
  [NodeType.START]: StartNode,
  [NodeType.END]: EndNode,
  [NodeType.AGENT]: AgentNode,
  [NodeType.CLASSIFICATION]: ClassificationNode,
  [NodeType.IF_ELSE]: IfElseNode,
  [NodeType.FILE_SEARCH]: FileSearchNode,
  [NodeType.GUARDRAIL]: GuardrailNode,
  [NodeType.MCP]: MCPNode,
  [NodeType.USER_APPROVAL]: UserApprovalNode,
  [NodeType.NOTE]: NoteNode,
  [NodeType.RETURN]: ReturnNode,
  [NodeType.RETENTION]: RetentionNode,
  [NodeType.INFORMATION]: InformationNode,
  [NodeType.STATE]: StateNode,
  [NodeType.TRANSFORM]: TransformNode,
  [NodeType.WHILE]: WhileNode,
};

export default function Canvas() {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [reactFlowInstance, setReactFlowInstance] = useState<ReactFlowInstance | null>(null);
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    selectNode,
  } = useWorkflowStore();

  const onDragOver = useCallback((event: DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow') as NodeType;
      
      if (typeof type === 'undefined' || !type) {
        return;
      }

      const reactFlowBounds = reactFlowWrapper.current?.getBoundingClientRect();
      
      if (!reactFlowBounds || !reactFlowInstance) {
        return;
      }

      const position = reactFlowInstance.project({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      });

      const newNode = {
        id: `${type}-${Date.now()}`,
        type,
        position,
        data: { 
          label: type.charAt(0).toUpperCase() + type.slice(1).replace(/([A-Z])/g, ' $1'),
        },
      };

      addNode(newNode);
    },
    [reactFlowInstance, addNode]
  );

  const onNodeClick = useCallback(
    (_: any, node: any) => {
      selectNode(node);
    },
    [selectNode]
  );

  return (
    <div ref={reactFlowWrapper} className="flex-1 bg-gray-50">
      <ReactFlowProvider>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={onNodeClick}
          onInit={setReactFlowInstance}
          onDrop={onDrop}
          onDragOver={onDragOver}
          nodeTypes={nodeTypes}
          fitView
          defaultEdgeOptions={{
            type: 'smoothstep',
            animated: true,
            style: { stroke: '#8b5cf6', strokeWidth: 2 },
          }}
        >
          <Background variant={BackgroundVariant.Dots} gap={16} size={1} color="#e5e7eb" />
          <Controls className="!border-gray-200 !shadow-lg !rounded-xl" />
          <MiniMap
            className="!border-gray-200 !shadow-lg !rounded-xl !bg-white"
            nodeColor={(node) => {
              if (node.type?.includes('agent') || node.type?.includes('classification') || 
                  node.type?.includes('return') || node.type?.includes('retention') ||
                  node.type?.includes('information')) {
                return '#c084fc';
              }
              if (node.type === NodeType.START) return '#86efac';
              if (node.type === NodeType.END) return '#fca5a5';
              if (node.type?.includes('guardrail') || node.type?.includes('ifElse') || 
                  node.type?.includes('fileSearch')) {
                return '#fde047';
              }
              return '#cbd5e1';
            }}
            maskColor="rgba(0, 0, 0, 0.05)"
          />
        </ReactFlow>
      </ReactFlowProvider>
    </div>
  );
}
