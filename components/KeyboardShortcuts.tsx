'use client';

import { useEffect } from 'react';
import { useWorkflowStore } from '@/store/workflowStore';

export default function KeyboardShortcuts() {
  const { selectedNode, deleteNode, exportWorkflow } = useWorkflowStore();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Delete selected node with Delete or Backspace
      if (
        (event.key === 'Delete' || event.key === 'Backspace') &&
        selectedNode &&
        !isInputFocused()
      ) {
        event.preventDefault();
        deleteNode(selectedNode.id);
      }

      // Export with Cmd/Ctrl + S
      if ((event.metaKey || event.ctrlKey) && event.key === 's') {
        event.preventDefault();
        const json = exportWorkflow();
        console.log('Workflow exported:', json);
      }

      // Deselect with Escape
      if (event.key === 'Escape' && selectedNode) {
        event.preventDefault();
        useWorkflowStore.getState().selectNode(null);
      }
    };

    const isInputFocused = () => {
      const activeElement = document.activeElement;
      return (
        activeElement?.tagName === 'INPUT' ||
        activeElement?.tagName === 'TEXTAREA' ||
        activeElement?.hasAttribute('contenteditable')
      );
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedNode, deleteNode, exportWorkflow]);

  return null;
}
