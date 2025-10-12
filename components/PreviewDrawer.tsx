'use client';

import React, { useState, useRef, useEffect } from 'react';
import { X, Play, RotateCcw, ChevronDown, ChevronRight, Loader2, CheckCircle2, XCircle } from 'lucide-react';
import { useWorkflowStore } from '@/store/workflowStore';
import { NodeType } from '@/types/nodes';

interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  nodeId?: string;
  nodeType?: NodeType;
  reasoning?: string[];
}

interface ExecutionStep {
  id: string;
  nodeId: string;
  nodeType: NodeType;
  nodeLabel: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  input?: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  output?: any;
  reasoning?: string[];
  duration?: number;
  timestamp: Date;
}

interface PreviewDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PreviewDrawer({ isOpen, onClose }: PreviewDrawerProps) {
  const { nodes, edges } = useWorkflowStore();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [executionSteps, setExecutionSteps] = useState<ExecutionStep[]>([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(-1);
  const [expandedSteps, setExpandedSteps] = useState<Set<string>>(new Set());
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Simulate workflow execution
  const simulateExecution = async (userInput: string) => {
    setIsRunning(true);
    setIsPaused(false);
    setCurrentStepIndex(0);

    // Add user message
    const userMsg: Message = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: userInput,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);

    // Build execution plan from workflow graph
    const startNode = nodes.find((n) => n.type === NodeType.START);
    if (!startNode) {
      const errorMsg: Message = {
        id: `msg-${Date.now()}-error`,
        role: 'system',
        content: '❌ No START node found in workflow',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMsg]);
      setIsRunning(false);
      return;
    }

    // Traverse workflow and create execution steps
    const steps = buildExecutionPlan(startNode.id);
    setExecutionSteps(steps);

    // Execute each step with simulation
    for (let i = 0; i < steps.length; i++) {
      if (isPaused) break;

      setCurrentStepIndex(i);
      const step = steps[i];
      
      // Mark step as running
      setExecutionSteps((prev) =>
        prev.map((s) => (s.id === step.id ? { ...s, status: 'running' } : s))
      );

      // Simulate processing delay
      await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 1500));

      // Generate mock output based on node type
      const output = generateMockOutput(step.nodeType, userInput);
      const reasoning = generateMockReasoning(step.nodeType);

      // Mark step as completed
      setExecutionSteps((prev) =>
        prev.map((s) =>
          s.id === step.id
            ? {
                ...s,
                status: 'completed',
                output,
                reasoning,
                duration: 1000 + Math.random() * 1500,
              }
            : s
        )
      );

      // Add assistant message for agent nodes
      if (step.nodeType === NodeType.AGENT) {
        const assistantMsg: Message = {
          id: `msg-${Date.now()}-${i}`,
          role: 'assistant',
          content: output,
          timestamp: new Date(),
          nodeId: step.nodeId,
          nodeType: step.nodeType,
          reasoning,
        };
        setMessages((prev) => [...prev, assistantMsg]);
      }
    }

    setIsRunning(false);
    setCurrentStepIndex(-1);

    // Add completion message
    const completionMsg: Message = {
      id: `msg-${Date.now()}-complete`,
      role: 'system',
      content: '✅ Workflow execution completed',
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, completionMsg]);
  };

  // Build execution plan by traversing the workflow graph
  const buildExecutionPlan = (startNodeId: string): ExecutionStep[] => {
    const steps: ExecutionStep[] = [];
    const visited = new Set<string>();
    const queue = [startNodeId];

    while (queue.length > 0) {
      const nodeId = queue.shift()!;
      if (visited.has(nodeId)) continue;
      visited.add(nodeId);

      const node = nodes.find((n) => n.id === nodeId);
      if (!node) continue;

      // Skip START node in execution steps
      if (node.type !== NodeType.START) {
        steps.push({
          id: `step-${nodeId}`,
          nodeId: node.id,
          nodeType: node.type as NodeType,
          nodeLabel: node.data.label || node.type || 'Unknown',
          status: 'pending',
          timestamp: new Date(),
        });
      }

      // Find connected nodes
      const outgoingEdges = edges.filter((e) => e.source === nodeId);
      outgoingEdges.forEach((edge) => {
        if (!visited.has(edge.target)) {
          queue.push(edge.target);
        }
      });

      // Stop at END node
      if (node.type === NodeType.END) break;
    }

    return steps;
  };

  // Generate mock output based on node type
  const generateMockOutput = (nodeType: NodeType, userInput: string): string => {
    switch (nodeType) {
      case NodeType.AGENT:
        return `Based on your input "${userInput}", I've analyzed the request and here's my response. This is a simulated output that demonstrates the agent's capabilities in processing and responding to user queries.`;
      
      case NodeType.GUARDRAIL:
        return 'Content passed all safety checks ✓';
      
      case NodeType.IF_ELSE:
        return 'Condition evaluated to TRUE';
      
      case NodeType.TRANSFORM:
        return JSON.stringify({ transformed: userInput, timestamp: new Date().toISOString() }, null, 2);
      
      case NodeType.FILE_SEARCH:
        return 'Found 3 relevant documents in vector store';
      
      case NodeType.MCP:
        return 'MCP tool executed successfully';
      
      case NodeType.USER_APPROVAL:
        return 'Auto-approved (simulation mode)';
      
      case NodeType.END:
        return JSON.stringify({ result: 'success', data: userInput }, null, 2);
      
      default:
        return `Processed by ${nodeType} node`;
    }
  };

  // Generate mock reasoning steps
  const generateMockReasoning = (nodeType: NodeType): string[] | undefined => {
    if (nodeType !== NodeType.AGENT) return undefined;

    return [
      '1. Analyzing user intent and extracting key entities...',
      '2. Retrieving relevant context from knowledge base...',
      '3. Formulating response based on best practices...',
      '4. Applying safety guidelines and content moderation...',
      '5. Generating final response with citations...',
    ];
  };

  // Handle send message
  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;
    simulateExecution(inputMessage);
    setInputMessage('');
  };

  // Toggle step expansion
  const toggleStepExpansion = (stepId: string) => {
    setExpandedSteps((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(stepId)) {
        newSet.delete(stepId);
      } else {
        newSet.add(stepId);
      }
      return newSet;
    });
  };

  // Reset execution
  const handleReset = () => {
    setMessages([]);
    setExecutionSteps([]);
    setCurrentStepIndex(-1);
    setIsRunning(false);
    setIsPaused(false);
    setExpandedSteps(new Set());
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 w-[600px] glass shadow-2xl flex flex-col z-50" style={{ borderLeft: '1px solid rgba(255, 255, 255, 0.2)' }}>
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.2)', background: 'linear-gradient(to right, rgba(196, 181, 253, 0.2), rgba(191, 219, 254, 0.2))', backdropFilter: 'blur(15px)' }}>
        <div className="flex items-center gap-3">
          <Play className="w-5 h-5 text-purple-600" />
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Preview & Run</h2>
            <p className="text-xs text-gray-500">Client-side workflow simulation</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="p-2 text-gray-600 hover:text-gray-900 rounded-lg transition-colors"
            style={{
              background: 'rgba(255, 255, 255, 0.3)',
              backdropFilter: 'blur(10px)',
            }}
            title="Reset"
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)';
            }}
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            onClick={onClose}
            className="p-2 text-gray-600 hover:text-gray-900 rounded-lg transition-colors"
            style={{
              background: 'rgba(255, 255, 255, 0.3)',
              backdropFilter: 'blur(10px)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)';
            }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Chat Interface */}
        <div className="flex-1 flex flex-col">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <Play className="w-16 h-16 text-gray-300 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Test Your Workflow</h3>
                <p className="text-sm text-gray-500 max-w-sm">
                  Send a test message to simulate how your workflow will execute. This is a
                  client-side preview - no actual API calls are made.
                </p>
              </div>
            ) : (
              messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[80%] rounded-lg px-4 py-2.5 ${
                      msg.role === 'user'
                        ? 'bg-purple-600 text-white'
                        : msg.role === 'system'
                        ? 'bg-gray-100 text-gray-700 border border-gray-200'
                        : 'bg-white border border-gray-200 text-gray-900'
                    }`}
                  >
                    <div className="text-sm whitespace-pre-wrap">{msg.content}</div>
                    {msg.reasoning && msg.reasoning.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-gray-200 space-y-1">
                        <div className="text-xs font-semibold text-gray-500 mb-2">Reasoning Steps:</div>
                        {msg.reasoning.map((step, idx) => (
                          <div key={idx} className="text-xs text-gray-600">
                            {step}
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="text-xs opacity-60 mt-1">
                      {msg.timestamp.toLocaleTimeString()}
                    </div>
                  </div>
                </div>
              ))
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.2)', background: 'rgba(255, 255, 255, 0.15)', backdropFilter: 'blur(15px)' }}>
            <div className="flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !isRunning && handleSendMessage()}
                placeholder="Type a test message..."
                disabled={isRunning}
                className="flex-1 px-4 py-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent disabled:cursor-not-allowed placeholder-gray-600"
                style={{
                  background: 'rgba(255, 255, 255, 0.3)',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  backdropFilter: 'blur(10px)',
                  opacity: isRunning ? 0.6 : 1,
                }}
              />
              <button
                onClick={handleSendMessage}
                disabled={isRunning || !inputMessage.trim()}
                className="px-6 py-2.5 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors font-medium"
              >
                {isRunning ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Play className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Execution Trace */}
        <div className="w-[280px] overflow-y-auto" style={{ borderLeft: '1px solid rgba(255, 255, 255, 0.2)', background: 'rgba(255, 255, 255, 0.08)', backdropFilter: 'blur(15px)' }}>
          <div className="p-4" style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.2)', background: 'rgba(255, 255, 255, 0.15)', backdropFilter: 'blur(15px)' }}>
            <h3 className="text-sm font-semibold text-gray-900">Execution Trace</h3>
            <p className="text-xs text-gray-600 mt-1">Step-by-step flow</p>
          </div>
          <div className="p-3 space-y-2">
            {executionSteps.length === 0 ? (
              <div className="text-center py-8 text-xs text-gray-400">
                No execution yet
              </div>
            ) : (
              executionSteps.map((step, idx) => {
                const isExpanded = expandedSteps.has(step.id);
                const isCurrentStep = idx === currentStepIndex;

                return (
                  <div
                    key={step.id}
                    className={`rounded-lg border transition-all ${
                      isCurrentStep
                        ? 'border-purple-400 bg-purple-50 shadow-md'
                        : step.status === 'completed'
                        ? 'border-green-200 bg-green-50'
                        : step.status === 'failed'
                        ? 'border-red-200 bg-red-50'
                        : 'border-gray-200 bg-white'
                    }`}
                  >
                    <button
                      onClick={() => toggleStepExpansion(step.id)}
                      className="w-full px-3 py-2 flex items-start gap-2 text-left hover:bg-black/5 transition-colors"
                    >
                      <div className="flex-shrink-0 mt-0.5">
                        {step.status === 'running' ? (
                          <Loader2 className="w-4 h-4 text-purple-600 animate-spin" />
                        ) : step.status === 'completed' ? (
                          <CheckCircle2 className="w-4 h-4 text-green-600" />
                        ) : step.status === 'failed' ? (
                          <XCircle className="w-4 h-4 text-red-600" />
                        ) : (
                          <div className="w-4 h-4 rounded-full border-2 border-gray-300" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-medium text-gray-900 truncate">
                          {step.nodeLabel}
                        </div>
                        <div className="text-[10px] text-gray-500">{step.nodeType}</div>
                      </div>
                      {isExpanded ? (
                        <ChevronDown className="w-3 h-3 text-gray-400" />
                      ) : (
                        <ChevronRight className="w-3 h-3 text-gray-400" />
                      )}
                    </button>
                    
                    {isExpanded && step.output && (
                      <div className="px-3 pb-3 space-y-2 border-t border-gray-200 mt-1 pt-2">
                        <div>
                          <div className="text-[10px] font-semibold text-gray-600 mb-1">Output:</div>
                          <div className="text-[10px] text-gray-700 bg-white p-2 rounded border border-gray-200 max-h-24 overflow-y-auto">
                            {step.output}
                          </div>
                        </div>
                        {step.duration && (
                          <div className="text-[10px] text-gray-500">
                            Duration: {Math.round(step.duration)}ms
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
