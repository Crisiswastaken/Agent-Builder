import { Node, Edge } from 'reactflow';
import { NodeType } from '@/types/nodes';

export interface Template {
  id: string;
  name: string;
  description: string;
  nodes: Node[];
  edges: Edge[];
}

export const templates: Template[] = [
  {
    id: 'customer-service',
    name: 'Customer Service',
    description: 'Multi-agent customer service workflow with classification and routing',
    nodes: [
      {
        id: 'start-1',
        type: NodeType.START,
        position: { x: 50, y: 200 },
        data: { label: 'Start' },
      },
      {
        id: 'guardrail-1',
        type: NodeType.GUARDRAIL,
        position: { x: 250, y: 200 },
        data: { label: 'Jailbreak guardrail', guardrailType: 'jailbreak' },
      },
      {
        id: 'classification-1',
        type: NodeType.CLASSIFICATION,
        position: { x: 500, y: 200 },
        data: { 
          label: 'Classification agent',
          description: 'Route requests to appropriate agent'
        },
      },
      {
        id: 'ifelse-1',
        type: NodeType.IF_ELSE,
        position: { x: 750, y: 200 },
        data: { 
          label: 'If / else',
          condition: 'category == "return"'
        },
      },
      {
        id: 'return-agent',
        type: NodeType.RETURN,
        position: { x: 1000, y: 50 },
        data: { 
          label: 'Return agent',
          description: 'Handle return requests'
        },
      },
      {
        id: 'retention-agent',
        type: NodeType.RETENTION,
        position: { x: 1000, y: 200 },
        data: { 
          label: 'Retention Agent',
          description: 'Handle retention scenarios'
        },
      },
      {
        id: 'information-agent',
        type: NodeType.INFORMATION,
        position: { x: 1000, y: 350 },
        data: { 
          label: 'Information agent',
          description: 'Provide general information'
        },
      },
      {
        id: 'guardrail-2',
        type: NodeType.GUARDRAIL,
        position: { x: 1250, y: 250 },
        data: { label: 'Hallucination guardrail', guardrailType: 'hallucination' },
      },
      {
        id: 'end-1',
        type: NodeType.END,
        position: { x: 1500, y: 250 },
        data: { label: 'End' },
      },
    ],
    edges: [
      {
        id: 'e1-2',
        source: 'start-1',
        target: 'guardrail-1',
        type: 'smoothstep',
        animated: true,
      },
      {
        id: 'e2-3',
        source: 'guardrail-1',
        target: 'classification-1',
        type: 'smoothstep',
        animated: true,
      },
      {
        id: 'e3-4',
        source: 'classification-1',
        target: 'ifelse-1',
        type: 'smoothstep',
        animated: true,
      },
      {
        id: 'e4-5',
        source: 'ifelse-1',
        target: 'return-agent',
        type: 'smoothstep',
        animated: true,
        label: 'return',
      },
      {
        id: 'e4-6',
        source: 'ifelse-1',
        target: 'retention-agent',
        type: 'smoothstep',
        animated: true,
        label: 'retention',
      },
      {
        id: 'e4-7',
        source: 'ifelse-1',
        target: 'information-agent',
        type: 'smoothstep',
        animated: true,
        label: 'else',
      },
      {
        id: 'e5-8',
        source: 'return-agent',
        target: 'guardrail-2',
        type: 'smoothstep',
        animated: true,
      },
      {
        id: 'e6-8',
        source: 'retention-agent',
        target: 'guardrail-2',
        type: 'smoothstep',
        animated: true,
      },
      {
        id: 'e7-8',
        source: 'information-agent',
        target: 'guardrail-2',
        type: 'smoothstep',
        animated: true,
      },
      {
        id: 'e8-9',
        source: 'guardrail-2',
        target: 'end-1',
        type: 'smoothstep',
        animated: true,
      },
    ],
  },
  {
    id: 'simple-agent',
    name: 'Simple Agent',
    description: 'Basic agent workflow with start and end nodes',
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
        position: { x: 350, y: 200 },
        data: { 
          label: 'Agent',
          description: 'Main processing agent'
        },
      },
      {
        id: 'end-simple',
        type: NodeType.END,
        position: { x: 600, y: 200 },
        data: { label: 'End' },
      },
    ],
    edges: [
      {
        id: 'es1-2',
        source: 'start-simple',
        target: 'agent-simple',
        type: 'smoothstep',
        animated: true,
      },
      {
        id: 'es2-3',
        source: 'agent-simple',
        target: 'end-simple',
        type: 'smoothstep',
        animated: true,
      },
    ],
  },
];
