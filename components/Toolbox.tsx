'use client';

import { Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { nodeTypeDefinitions } from '@/lib/nodeDefinitions';
import { NodeType } from '@/types/nodes';
import * as Icons from 'lucide-react';
import { useState } from 'react';

export default function Toolbox() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredNodes = nodeTypeDefinitions.filter((node) =>
    node.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const onDragStart = (event: React.DragEvent, nodeType: NodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  const getIcon = (iconName: string) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const IconComponent = Icons[iconName as keyof typeof Icons] as any;
    return IconComponent ? <IconComponent className="w-5 h-5" /> : null;
  };

  return (
    <motion.aside
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="w-64 glass flex flex-col h-full shadow-lg border-r border-white/20"
      style={{
        borderRight: '1px solid rgba(255, 255, 255, 0.2)',
      }}
    >
      {/* Search */}
      <div className="p-4" style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.15)' }}>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent placeholder-gray-500"
            style={{
              background: 'rgba(255, 255, 255, 0.3)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              backdropFilter: 'blur(10px)',
            }}
          />
        </div>
      </div>

      {/* Node Types */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-1">
          {filteredNodes.map((node) => {
            const bgColor = node.type === NodeType.AGENT || 
                           node.type === NodeType.CLASSIFICATION ||
                           node.type === NodeType.RETURN ||
                           node.type === NodeType.RETENTION ||
                           node.type === NodeType.INFORMATION
              ? 'bg-purple-50'
              : node.type === NodeType.FILE_SEARCH
              ? 'bg-yellow-50'
              : node.type === NodeType.IF_ELSE
              ? 'bg-yellow-50'
              : node.type === NodeType.GUARDRAIL
              ? 'bg-yellow-50'
              : node.type === NodeType.START
              ? 'bg-green-50'
              : node.type === NodeType.END
              ? 'bg-red-50'
              : 'bg-gray-50';

            const iconColor = node.type === NodeType.AGENT || 
                             node.type === NodeType.CLASSIFICATION ||
                             node.type === NodeType.RETURN ||
                             node.type === NodeType.RETENTION ||
                             node.type === NodeType.INFORMATION
              ? 'text-purple-600'
              : node.type === NodeType.FILE_SEARCH
              ? 'text-yellow-600'
              : node.type === NodeType.IF_ELSE
              ? 'text-yellow-600'
              : node.type === NodeType.GUARDRAIL
              ? 'text-yellow-600'
              : node.type === NodeType.START
              ? 'text-green-600'
              : node.type === NodeType.END
              ? 'text-red-600'
              : 'text-gray-600';

            return (
              <div
                key={node.type}
                draggable
                onDragStart={(e) => onDragStart(e, node.type)}
                className={`flex items-center gap-3 p-3 rounded-xl cursor-move hover:shadow-md transition-all ${bgColor} border hover:border-white/40`}
                style={{
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  background: node.type === NodeType.AGENT || 
                             node.type === NodeType.CLASSIFICATION ||
                             node.type === NodeType.RETURN ||
                             node.type === NodeType.RETENTION ||
                             node.type === NodeType.INFORMATION
                    ? 'rgba(196, 181, 253, 0.3)'
                    : node.type === NodeType.FILE_SEARCH
                    ? 'rgba(254, 240, 138, 0.3)'
                    : node.type === NodeType.IF_ELSE
                    ? 'rgba(254, 240, 138, 0.3)'
                    : node.type === NodeType.GUARDRAIL
                    ? 'rgba(254, 240, 138, 0.3)'
                    : node.type === NodeType.START
                    ? 'rgba(187, 247, 208, 0.3)'
                    : node.type === NodeType.END
                    ? 'rgba(254, 202, 202, 0.3)'
                    : 'rgba(255, 255, 255, 0.3)',
                  backdropFilter: 'blur(10px)',
                }}
              >
                <div className={`flex items-center justify-center w-10 h-10 rounded-lg ${iconColor}`}>
                  {getIcon(node.icon)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {node.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </motion.aside>
  );
}
