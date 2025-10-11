import { Node, Edge } from 'reactflow';

export enum NodeType {
  START = 'start',
  END = 'end',
  AGENT = 'agent',
  CLASSIFICATION = 'classification',
  IF_ELSE = 'ifElse',
  RETURN = 'return',
  RETENTION = 'retention',
  INFORMATION = 'information',
  GUARDRAIL = 'guardrail',
  FILE_SEARCH = 'fileSearch',
  MCP = 'mcp',
  USER_APPROVAL = 'userApproval',
  NOTE = 'note',
  STATE = 'state',
  TRANSFORM = 'transform',
  WHILE = 'while',
}

export enum GuardrailType {
  JAILBREAK = 'jailbreak',
  HALLUCINATION = 'hallucination',
  PII = 'pii',
  CUSTOM = 'custom',
}

export interface BaseNodeData {
  label: string;
  description?: string;
}

export interface AgentNodeData extends BaseNodeData {
  model?: string;
  systemPrompt?: string;
  temperature?: number;
  maxTokens?: number;
}

export interface GuardrailNodeData extends BaseNodeData {
  guardrailType: GuardrailType;
  threshold?: number;
  action?: 'block' | 'flag' | 'modify';
}

export interface IfElseNodeData extends BaseNodeData {
  condition: string;
  trueLabel?: string;
  falseLabel?: string;
}

export interface FileSearchNodeData extends BaseNodeData {
  sources?: string[];
  maxResults?: number;
}

export interface MCPNodeData extends BaseNodeData {
  protocol?: string;
  endpoint?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  configuration?: Record<string, any>;
}

export interface UserApprovalNodeData extends BaseNodeData {
  approvalMessage?: string;
  requiredApprovers?: number;
}

export interface StateNodeData extends BaseNodeData {
  variables?: Array<{
    name: string;
    type: 'string' | 'number' | 'boolean' | 'array' | 'object';
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    value?: any;
  }>;
}

export interface TransformNodeData extends BaseNodeData {
  celExpression?: string;
  outputSchema?: string;
}

export interface WhileNodeData extends BaseNodeData {
  condition: string;
  maxIterations?: number;
}

export type NodeData =
  | BaseNodeData
  | AgentNodeData
  | GuardrailNodeData
  | IfElseNodeData
  | FileSearchNodeData
  | MCPNodeData
  | UserApprovalNodeData
  | StateNodeData
  | TransformNodeData
  | WhileNodeData;

export interface WorkflowNode extends Node {
  type: NodeType;
  data: NodeData;
}

export interface Workflow {
  id: string;
  name: string;
  description?: string;
  nodes: WorkflowNode[];
  edges: Edge[];
  createdAt: Date;
  updatedAt: Date;
}

export interface NodeTypeDefinition {
  type: NodeType;
  label: string;
  icon: string;
  description: string;
  color: string;
  category: 'control' | 'agent' | 'tool' | 'guardrail';
}
