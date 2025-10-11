import { create } from 'zustand';
import { Node, Edge, addEdge, Connection, EdgeChange, NodeChange, applyNodeChanges, applyEdgeChanges } from 'reactflow';
import { NodeData } from '@/types/nodes';

interface HistorySnapshot {
  nodes: Node[];
  edges: Edge[];
  timestamp: number;
}

interface WorkflowState {
  nodes: Node[];
  edges: Edge[];
  selectedNode: Node | null;
  
  // History management
  history: HistorySnapshot[];
  historyIndex: number;
  maxHistorySize: number;
  
  // Actions
  setNodes: (nodes: Node[]) => void;
  setEdges: (edges: Edge[]) => void;
  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;
  addNode: (node: Node) => void;
  updateNode: (nodeId: string, data: Partial<NodeData>) => void;
  deleteNode: (nodeId: string) => void;
  selectNode: (node: Node | null) => void;
  exportWorkflow: () => string;
  importWorkflow: (workflowJson: string) => void;
  clearWorkflow: () => void;
  
  // History actions
  saveSnapshot: () => void;
  undo: () => void;
  redo: () => void;
  canUndo: () => boolean;
  canRedo: () => boolean;
}

export const useWorkflowStore = create<WorkflowState>((set, get) => ({
  nodes: [],
  edges: [],
  selectedNode: null,
  
  // History state
  history: [],
  historyIndex: -1,
  maxHistorySize: 50,

  setNodes: (nodes) => {
    set({ nodes });
    get().saveSnapshot();
  },
  
  setEdges: (edges) => {
    set({ edges });
    get().saveSnapshot();
  },

  onNodesChange: (changes) => {
    set({
      nodes: applyNodeChanges(changes, get().nodes),
    });
    
    // Save snapshot for significant changes (not for position updates during drag)
    const hasSignificantChange = changes.some(
      (change) => change.type !== 'position' || (change.type === 'position' && !change.dragging)
    );
    
    if (hasSignificantChange) {
      get().saveSnapshot();
    }
  },

  onEdgesChange: (changes) => {
    set({
      edges: applyEdgeChanges(changes, get().edges),
    });
    get().saveSnapshot();
  },

  onConnect: (connection) => {
    set({
      edges: addEdge(
        {
          ...connection,
          type: 'standard',
          animated: false,
        },
        get().edges
      ),
    });
    get().saveSnapshot();
  },

  addNode: (node) => {
    set({
      nodes: [...get().nodes, node],
    });
    get().saveSnapshot();
  },

  updateNode: (nodeId, data) => {
    set({
      nodes: get().nodes.map((node) =>
        node.id === nodeId
          ? { ...node, data: { ...node.data, ...data } }
          : node
      ),
    });
    get().saveSnapshot();
  },

  deleteNode: (nodeId) => {
    set({
      nodes: get().nodes.filter((node) => node.id !== nodeId),
      edges: get().edges.filter(
        (edge) => edge.source !== nodeId && edge.target !== nodeId
      ),
    });
    get().saveSnapshot();
  },

  selectNode: (node) => set({ selectedNode: node }),

  exportWorkflow: () => {
    const { nodes, edges } = get();
    return JSON.stringify({ nodes, edges }, null, 2);
  },

  importWorkflow: (workflowJson) => {
    try {
      const { nodes, edges } = JSON.parse(workflowJson);
      set({ nodes, edges });
      get().saveSnapshot();
    } catch (error) {
      console.error('Failed to import workflow:', error);
    }
  },

  clearWorkflow: () => {
    set({ nodes: [], edges: [], selectedNode: null });
    get().saveSnapshot();
  },

  // History management
  saveSnapshot: () => {
    const { nodes, edges, history, historyIndex, maxHistorySize } = get();
    
    // Create new snapshot
    const snapshot: HistorySnapshot = {
      nodes: JSON.parse(JSON.stringify(nodes)), // Deep clone
      edges: JSON.parse(JSON.stringify(edges)), // Deep clone
      timestamp: Date.now(),
    };

    // Remove any "future" history if we're not at the end
    const newHistory = history.slice(0, historyIndex + 1);
    
    // Add new snapshot
    newHistory.push(snapshot);
    
    // Limit history size
    if (newHistory.length > maxHistorySize) {
      newHistory.shift();
    }
    
    set({
      history: newHistory,
      historyIndex: newHistory.length - 1,
    });
  },

  undo: () => {
    const { history, historyIndex } = get();
    
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      const snapshot = history[newIndex];
      
      set({
        nodes: JSON.parse(JSON.stringify(snapshot.nodes)),
        edges: JSON.parse(JSON.stringify(snapshot.edges)),
        historyIndex: newIndex,
        selectedNode: null, // Clear selection on undo
      });
    }
  },

  redo: () => {
    const { history, historyIndex } = get();
    
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      const snapshot = history[newIndex];
      
      set({
        nodes: JSON.parse(JSON.stringify(snapshot.nodes)),
        edges: JSON.parse(JSON.stringify(snapshot.edges)),
        historyIndex: newIndex,
        selectedNode: null, // Clear selection on redo
      });
    }
  },

  canUndo: () => {
    const { historyIndex } = get();
    return historyIndex > 0;
  },

  canRedo: () => {
    const { history, historyIndex } = get();
    return historyIndex < history.length - 1;
  },
}));
