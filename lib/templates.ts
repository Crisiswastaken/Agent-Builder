import { Node, Edge } from 'reactflow';
import { NodeType } from '@/types/nodes';

export interface Template {
  id: string;
  name: string;
  description: string;
  category: 'customer-service' | 'data-analysis' | 'content' | 'automation' | 'basic';
  complexity: 'simple' | 'intermediate' | 'advanced';
  nodes: Node[];
  edges: Edge[];
  tags?: string[];
}

export const templates: Template[] = [
  {
    id: 'customer-service',
    name: 'Customer Service Agent',
    description: 'Multi-agent customer service workflow with classification, routing, and guardrails for returns, retention, and general inquiries.',
    category: 'customer-service',
    complexity: 'advanced',
    tags: ['classification', 'routing', 'guardrails', 'multi-agent'],
    nodes: [
      {
        id: 'start-1',
        type: NodeType.START,
        position: { x: 50, y: 250 },
        data: { label: 'Customer Input' },
      },
      {
        id: 'guardrail-jailbreak',
        type: NodeType.GUARDRAIL,
        position: { x: 250, y: 250 },
        data: { label: 'Safety Check', guardrailType: 'jailbreak' },
      },
      {
        id: 'classification-agent',
        type: NodeType.CLASSIFICATION,
        position: { x: 500, y: 250 },
        data: { 
          label: 'Intent Classifier',
          description: 'Classify customer intent into: return, retention, or information'
        },
      },
      {
        id: 'ifelse-routing',
        type: NodeType.IF_ELSE,
        position: { x: 800, y: 250 },
        data: { 
          label: 'Route Request',
          condition: 'category'
        },
      },
      {
        id: 'return-agent',
        type: NodeType.RETURN,
        position: { x: 1100, y: 50 },
        data: { 
          label: 'Returns Specialist',
          description: 'Handle product returns and refunds with empathy'
        },
      },
      {
        id: 'retention-agent',
        type: NodeType.RETENTION,
        position: { x: 1100, y: 250 },
        data: { 
          label: 'Retention Agent',
          description: 'Address cancellation requests and offer solutions'
        },
      },
      {
        id: 'information-agent',
        type: NodeType.INFORMATION,
        position: { x: 1100, y: 450 },
        data: { 
          label: 'Info Assistant',
          description: 'Answer general product and policy questions'
        },
      },
      {
        id: 'guardrail-hallucination',
        type: NodeType.GUARDRAIL,
        position: { x: 1400, y: 250 },
        data: { label: 'Quality Check', guardrailType: 'hallucination' },
      },
      {
        id: 'end-1',
        type: NodeType.END,
        position: { x: 1650, y: 250 },
        data: { label: 'Response' },
      },
    ],
    edges: [
      { id: 'e1', source: 'start-1', target: 'guardrail-jailbreak', type: 'standard' },
      { id: 'e2', source: 'guardrail-jailbreak', target: 'classification-agent', type: 'pass' },
      { id: 'e3', source: 'classification-agent', target: 'ifelse-routing', type: 'standard' },
      { id: 'e4', source: 'ifelse-routing', target: 'return-agent', type: 'true', data: { label: 'return' } },
      { id: 'e5', source: 'ifelse-routing', target: 'retention-agent', type: 'standard', data: { label: 'retention' } },
      { id: 'e6', source: 'ifelse-routing', target: 'information-agent', type: 'false', data: { label: 'else' } },
      { id: 'e7', source: 'return-agent', target: 'guardrail-hallucination', type: 'standard' },
      { id: 'e8', source: 'retention-agent', target: 'guardrail-hallucination', type: 'standard' },
      { id: 'e9', source: 'information-agent', target: 'guardrail-hallucination', type: 'standard' },
      { id: 'e10', source: 'guardrail-hallucination', target: 'end-1', type: 'pass' },
    ],
  },
  {
    id: 'youtube-qa',
    name: 'YouTube Q&A Agent',
    description: 'Answer questions about YouTube videos using transcripts via file search with RAG (Retrieval Augmented Generation).',
    category: 'content',
    complexity: 'intermediate',
    tags: ['file-search', 'rag', 'qa', 'vector-store'],
    nodes: [
      {
        id: 'start-yt',
        type: NodeType.START,
        position: { x: 50, y: 200 },
        data: { label: 'User Question' },
      },
      {
        id: 'file-search-yt',
        type: NodeType.FILE_SEARCH,
        position: { x: 300, y: 200 },
        data: { 
          label: 'Search Transcripts',
          description: 'Retrieve relevant segments from YouTube transcripts'
        },
      },
      {
        id: 'agent-yt',
        type: NodeType.AGENT,
        position: { x: 600, y: 200 },
        data: { 
          label: 'Answer Generator',
          description: 'Generate answer based on transcript context with citations'
        },
      },
      {
        id: 'guardrail-pii',
        type: NodeType.GUARDRAIL,
        position: { x: 900, y: 200 },
        data: { label: 'PII Filter', guardrailType: 'pii' },
      },
      {
        id: 'end-yt',
        type: NodeType.END,
        position: { x: 1150, y: 200 },
        data: { label: 'Final Answer' },
      },
    ],
    edges: [
      { id: 'eyt1', source: 'start-yt', target: 'file-search-yt', type: 'standard' },
      { id: 'eyt2', source: 'file-search-yt', target: 'agent-yt', type: 'standard' },
      { id: 'eyt3', source: 'agent-yt', target: 'guardrail-pii', type: 'standard' },
      { id: 'eyt4', source: 'guardrail-pii', target: 'end-yt', type: 'pass' },
    ],
  },
  {
    id: 'data-analysis',
    name: 'Data Analysis Pipeline',
    description: 'Automated data analysis workflow with transformation, validation, and approval steps before generating insights.',
    category: 'data-analysis',
    complexity: 'advanced',
    tags: ['transform', 'state', 'approval', 'loop'],
    nodes: [
      {
        id: 'start-data',
        type: NodeType.START,
        position: { x: 50, y: 300 },
        data: { label: 'Data Input' },
      },
      {
        id: 'state-init',
        type: NodeType.STATE,
        position: { x: 250, y: 300 },
        data: { 
          label: 'Init State',
          description: 'Initialize analysis state variables'
        },
      },
      {
        id: 'transform-clean',
        type: NodeType.TRANSFORM,
        position: { x: 500, y: 300 },
        data: { 
          label: 'Clean Data',
          description: 'Transform and clean input data using CEL'
        },
      },
      {
        id: 'while-validate',
        type: NodeType.WHILE,
        position: { x: 750, y: 300 },
        data: { 
          label: 'Validate Loop',
          condition: 'validation_errors > 0',
          maxIterations: 5
        },
      },
      {
        id: 'agent-analyze',
        type: NodeType.AGENT,
        position: { x: 1000, y: 300 },
        data: { 
          label: 'Analysis Agent',
          description: 'Perform statistical analysis and generate insights'
        },
      },
      {
        id: 'approval-review',
        type: NodeType.USER_APPROVAL,
        position: { x: 1250, y: 300 },
        data: { 
          label: 'Human Review',
          description: 'Review analysis before publishing'
        },
      },
      {
        id: 'end-data',
        type: NodeType.END,
        position: { x: 1500, y: 300 },
        data: { label: 'Results' },
      },
    ],
    edges: [
      { id: 'ed1', source: 'start-data', target: 'state-init', type: 'standard' },
      { id: 'ed2', source: 'state-init', target: 'transform-clean', type: 'standard' },
      { id: 'ed3', source: 'transform-clean', target: 'while-validate', type: 'standard' },
      { id: 'ed4', source: 'while-validate', target: 'agent-analyze', type: 'standard' },
      { id: 'ed5', source: 'agent-analyze', target: 'approval-review', type: 'standard' },
      { id: 'ed6', source: 'approval-review', target: 'end-data', type: 'approved' },
    ],
  },
  {
    id: 'mcp-automation',
    name: 'MCP Tool Automation',
    description: 'Workflow demonstrating MCP (Model Context Protocol) integration with external tools like Gmail, Slack, and GitHub.',
    category: 'automation',
    complexity: 'intermediate',
    tags: ['mcp', 'integration', 'automation', 'tools'],
    nodes: [
      {
        id: 'start-mcp',
        type: NodeType.START,
        position: { x: 50, y: 200 },
        data: { label: 'Task Input' },
      },
      {
        id: 'agent-orchestrator',
        type: NodeType.AGENT,
        position: { x: 300, y: 200 },
        data: { 
          label: 'Orchestrator',
          description: 'Determine which MCP tools to use'
        },
      },
      {
        id: 'mcp-tools',
        type: NodeType.MCP,
        position: { x: 600, y: 200 },
        data: { 
          label: 'External Tools',
          description: 'Execute MCP tools: Gmail, Slack, GitHub'
        },
      },
      {
        id: 'transform-results',
        type: NodeType.TRANSFORM,
        position: { x: 900, y: 200 },
        data: { 
          label: 'Format Output',
          description: 'Transform tool results into structured format'
        },
      },
      {
        id: 'end-mcp',
        type: NodeType.END,
        position: { x: 1150, y: 200 },
        data: { label: 'Completion' },
      },
    ],
    edges: [
      { id: 'em1', source: 'start-mcp', target: 'agent-orchestrator', type: 'standard' },
      { id: 'em2', source: 'agent-orchestrator', target: 'mcp-tools', type: 'standard' },
      { id: 'em3', source: 'mcp-tools', target: 'transform-results', type: 'standard' },
      { id: 'em4', source: 'transform-results', target: 'end-mcp', type: 'standard' },
    ],
  },
  {
    id: 'simple-agent',
    name: 'Simple Agent',
    description: 'Minimal agent workflow - perfect starting point for building custom workflows.',
    category: 'basic',
    complexity: 'simple',
    tags: ['basic', 'starter', 'minimal'],
    nodes: [
      {
        id: 'start-simple',
        type: NodeType.START,
        position: { x: 100, y: 200 },
        data: { label: 'Start' },
      },
      {
        id: 'agent-simple',
        type: NodeType.AGENT,
        position: { x: 400, y: 200 },
        data: { 
          label: 'Main Agent',
          description: 'Process user input and generate response'
        },
      },
      {
        id: 'end-simple',
        type: NodeType.END,
        position: { x: 700, y: 200 },
        data: { label: 'End' },
      },
    ],
    edges: [
      { id: 'es1', source: 'start-simple', target: 'agent-simple', type: 'standard' },
      { id: 'es2', source: 'agent-simple', target: 'end-simple', type: 'standard' },
    ],
  },
  {
    id: 'conditional-routing',
    name: 'Conditional Routing',
    description: 'Demonstrates if/else conditional logic for branching workflows based on agent decisions.',
    category: 'basic',
    complexity: 'intermediate',
    tags: ['conditional', 'routing', 'branching'],
    nodes: [
      {
        id: 'start-cond',
        type: NodeType.START,
        position: { x: 50, y: 250 },
        data: { label: 'Start' },
      },
      {
        id: 'agent-decision',
        type: NodeType.AGENT,
        position: { x: 300, y: 250 },
        data: { 
          label: 'Decision Agent',
          description: 'Evaluate input and make routing decision'
        },
      },
      {
        id: 'ifelse-branch',
        type: NodeType.IF_ELSE,
        position: { x: 600, y: 250 },
        data: { 
          label: 'Branch',
          condition: 'confidence > 0.8'
        },
      },
      {
        id: 'agent-high',
        type: NodeType.AGENT,
        position: { x: 900, y: 100 },
        data: { 
          label: 'High Confidence',
          description: 'Handle high confidence cases'
        },
      },
      {
        id: 'agent-low',
        type: NodeType.AGENT,
        position: { x: 900, y: 400 },
        data: { 
          label: 'Low Confidence',
          description: 'Handle low confidence cases'
        },
      },
      {
        id: 'end-cond',
        type: NodeType.END,
        position: { x: 1200, y: 250 },
        data: { label: 'End' },
      },
    ],
    edges: [
      { id: 'ec1', source: 'start-cond', target: 'agent-decision', type: 'standard' },
      { id: 'ec2', source: 'agent-decision', target: 'ifelse-branch', type: 'standard' },
      { id: 'ec3', source: 'ifelse-branch', target: 'agent-high', type: 'true' },
      { id: 'ec4', source: 'ifelse-branch', target: 'agent-low', type: 'false' },
      { id: 'ec5', source: 'agent-high', target: 'end-cond', type: 'standard' },
      { id: 'ec6', source: 'agent-low', target: 'end-cond', type: 'standard' },
    ],
  },
];

// Helper to get templates by category
export const getTemplatesByCategory = (category: Template['category']) => {
  return templates.filter((t) => t.category === category);
};

// Helper to get templates by complexity
export const getTemplatesByComplexity = (complexity: Template['complexity']) => {
  return templates.filter((t) => t.complexity === complexity);
};

// Helper to search templates by tag
export const searchTemplatesByTag = (tag: string) => {
  return templates.filter((t) => t.tags?.includes(tag));
};
