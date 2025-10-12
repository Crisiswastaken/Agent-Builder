'use client';

import { useCallback, useRef, DragEvent, useState, useEffect } from 'react';
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  BackgroundVariant,
  NodeTypes,
  EdgeTypes,
  ReactFlowProvider,
  ReactFlowInstance,
  SelectionMode,
  Node,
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
import {
  StandardEdge,
  PassEdge,
  FailEdge,
  TrueEdge,
  FalseEdge,
  ApprovedEdge,
  RejectedEdge,
} from './edges/CustomEdges';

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

const edgeTypes: EdgeTypes = {
  standard: StandardEdge,
  pass: PassEdge,
  fail: FailEdge,
  true: TrueEdge,
  false: FalseEdge,
  approved: ApprovedEdge,
  rejected: RejectedEdge,
};

export default function Canvas() {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [reactFlowInstance, setReactFlowInstance] = useState<ReactFlowInstance | null>(null);
  const [snapToGrid, setSnapToGrid] = useState(false);
  
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    selectNode,
    selectedNode,
  } = useWorkflowStore();

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Delete selected node(s)
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedNode) {
        // Delete logic handled by workflowStore
        e.preventDefault();
      }

      // Deselect on Escape
      if (e.key === 'Escape') {
        selectNode(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedNode, selectNode]);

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

      // Snap to grid if enabled
      const finalPosition = snapToGrid
        ? {
            x: Math.round(position.x / 20) * 20,
            y: Math.round(position.y / 20) * 20,
          }
        : position;

      const newNode = {
        id: `${type}-${Date.now()}`,
        type,
        position: finalPosition,
        data: { 
          label: type.charAt(0).toUpperCase() + type.slice(1).replace(/([A-Z])/g, ' $1'),
        },
      };

      addNode(newNode);
    },
    [reactFlowInstance, addNode, snapToGrid]
  );

  const onNodeClick = useCallback(
    (_event: React.MouseEvent, node: Node) => {
      selectNode(node);
    },
    [selectNode]
  );

  // Multi-select with Shift key
  const onSelectionChange = useCallback(
    ({ nodes: selectedNodes }: { nodes: Node[] }) => {
      if (selectedNodes.length === 1) {
        selectNode(selectedNodes[0]);
      } else if (selectedNodes.length === 0) {
        selectNode(null);
      }
    },
    [selectNode]
  );

  return (
    <div ref={reactFlowWrapper} className="flex-1 bg-transparent">
      <ReactFlowProvider>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={onNodeClick}
          onSelectionChange={onSelectionChange}
          onInit={setReactFlowInstance}
          onDrop={onDrop}
          onDragOver={onDragOver}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          fitView
          snapToGrid={snapToGrid}
          snapGrid={[20, 20]}
          selectionOnDrag
          selectionMode={SelectionMode.Partial}
          panOnDrag={[1, 2]}
          multiSelectionKeyCode="Shift"
          deleteKeyCode="Delete"
          defaultEdgeOptions={{
            type: 'standard',
            animated: false,
          }}
        >
          <Background variant={BackgroundVariant.Dots} gap={16} size={1} color="#94a3b8" className="opacity-20" />
          <Controls className="!shadow-lg !rounded-xl glass-strong" style={{ border: '1px solid rgba(255, 255, 255, 0.3)' }}>
            <div className="flex items-center gap-2 px-3 py-2" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.15)', background: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(10px)' }}>
              <label className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer hover:text-gray-900 transition-colors">
                <input
                  type="checkbox"
                  checked={snapToGrid}
                  onChange={(e) => setSnapToGrid(e.target.checked)}
                  className="w-4 h-4 text-purple-600 border-gray-400 rounded focus:ring-purple-400"
                />
                <span className="font-medium">Snap to Grid</span>
              </label>
            </div>
          </Controls>
          <MiniMap
            className="!shadow-lg !rounded-xl glass-strong"
            style={{ border: '1px solid rgba(255, 255, 255, 0.3)' }}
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
            maskColor="rgba(255, 255, 255, 0.1)"
          />
        </ReactFlow>
      </ReactFlowProvider>
    </div>
  );
}
