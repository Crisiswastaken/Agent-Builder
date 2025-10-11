'use client';

import { useEffect } from 'react';
import { useWorkflowStore } from '@/store/workflowStore';

export default function KeyboardShortcuts() {
  const { selectedNode, deleteNode, exportWorkflow, undo, redo, canUndo, canRedo } = useWorkflowStore();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Undo with Cmd/Ctrl + Z
      if ((event.metaKey || event.ctrlKey) && event.key === 'z' && !event.shiftKey) {
        event.preventDefault();
        if (canUndo()) {
          undo();
        }
      }

      // Redo with Cmd/Ctrl + Shift + Z or Cmd/Ctrl + Y
      if (
        ((event.metaKey || event.ctrlKey) && event.shiftKey && event.key === 'z') ||
        ((event.metaKey || event.ctrlKey) && event.key === 'y')
      ) {
        event.preventDefault();
        if (canRedo()) {
          redo();
        }
      }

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
        exportWorkflow();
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
  }, [selectedNode, deleteNode, exportWorkflow, undo, redo, canUndo, canRedo]);

  return null;
}
