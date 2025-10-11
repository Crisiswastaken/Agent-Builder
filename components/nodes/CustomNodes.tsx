'use client';

import { NodeProps } from 'reactflow';
import BaseNode from './BaseNode';

export function StartNode(props: NodeProps) {
  return (
    <BaseNode
      {...props}
      icon="Play"
      color="bg-green-100 text-green-600"
      showTargetHandle={false}
    />
  );
}

export function EndNode(props: NodeProps) {
  return (
    <BaseNode
      {...props}
      icon="Square"
      color="bg-red-100 text-red-600"
      showSourceHandle={false}
    />
  );
}

export function AgentNode(props: NodeProps) {
  return <BaseNode {...props} icon="Bot" color="bg-purple-100 text-purple-600" />;
}

export function ClassificationNode(props: NodeProps) {
  return (
    <BaseNode {...props} icon="GitBranch" color="bg-purple-100 text-purple-600" />
  );
}

export function IfElseNode(props: NodeProps) {
  return (
    <BaseNode {...props} icon="GitFork" color="bg-yellow-100 text-yellow-600" />
  );
}

export function FileSearchNode(props: NodeProps) {
  return (
    <BaseNode {...props} icon="Database" color="bg-yellow-100 text-yellow-600" />
  );
}

export function GuardrailNode(props: NodeProps) {
  return (
    <BaseNode {...props} icon="Shield" color="bg-yellow-100 text-yellow-600" />
  );
}

export function MCPNode(props: NodeProps) {
  return <BaseNode {...props} icon="Plug" color="bg-blue-100 text-blue-600" />;
}

export function UserApprovalNode(props: NodeProps) {
  return (
    <BaseNode {...props} icon="UserCheck" color="bg-cyan-100 text-cyan-600" />
  );
}

export function NoteNode(props: NodeProps) {
  return (
    <BaseNode {...props} icon="StickyNote" color="bg-amber-100 text-amber-600" />
  );
}

export function ReturnNode(props: NodeProps) {
  return <BaseNode {...props} icon="Reply" color="bg-purple-100 text-purple-600" />;
}

export function RetentionNode(props: NodeProps) {
  return <BaseNode {...props} icon="Users" color="bg-purple-100 text-purple-600" />;
}

export function InformationNode(props: NodeProps) {
  return <BaseNode {...props} icon="Info" color="bg-purple-100 text-purple-600" />;
}

export function StateNode(props: NodeProps) {
  return <BaseNode {...props} icon="Database" color="bg-amber-100 text-amber-600" />;
}

export function TransformNode(props: NodeProps) {
  return <BaseNode {...props} icon="Workflow" color="bg-amber-100 text-amber-600" />;
}

export function WhileNode(props: NodeProps) {
  return <BaseNode {...props} icon="IterationCw" color="bg-amber-100 text-amber-600" />;
}
