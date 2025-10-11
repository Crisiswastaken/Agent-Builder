'use client';

import { useState } from 'react';
import TopNav from '@/components/TopNav';
import Toolbox from '@/components/Toolbox';
import Canvas from '@/components/Canvas';
import InspectorPanel from '@/components/InspectorPanel';
import TemplatesModal from '@/components/TemplatesModal';
import PreviewDrawer from '@/components/PreviewDrawer';
import KeyboardShortcuts from '@/components/KeyboardShortcuts';
import { CanvasErrorBoundary, InspectorErrorBoundary } from '@/components/ErrorBoundary';
import { useWorkflowStore } from '@/store/workflowStore';
import { templates } from '@/lib/templates';

export default function Home() {
  const { exportWorkflow, setNodes, setEdges } = useWorkflowStore();
  const [showTemplates, setShowTemplates] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const handleExport = () => {
    const json = exportWorkflow();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'workflow.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSelectTemplate = (templateId: string) => {
    const template = templates.find((t) => t.id === templateId);
    if (template) {
      setNodes(template.nodes);
      setEdges(template.edges);
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-gray-50">
      <KeyboardShortcuts />
      <TopNav 
        onExport={handleExport}
        onTemplates={() => setShowTemplates(true)}
        onPreview={() => setShowPreview(true)}
      />
      <div className="flex-1 flex overflow-hidden">
        <Toolbox />
        <CanvasErrorBoundary>
          <Canvas />
        </CanvasErrorBoundary>
        <InspectorErrorBoundary>
          <InspectorPanel />
        </InspectorErrorBoundary>
      </div>
      <TemplatesModal
        isOpen={showTemplates}
        onClose={() => setShowTemplates(false)}
        onSelectTemplate={handleSelectTemplate}
      />
      <PreviewDrawer
        isOpen={showPreview}
        onClose={() => setShowPreview(false)}
      />
    </div>
  );
}

