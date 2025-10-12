'use client';

import { Handle, Position, NodeProps } from 'reactflow';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { cn } from '@/lib/utils';

interface BaseNodeProps extends NodeProps {
  icon: string;
  color: string;
  showHandles?: boolean;
  showSourceHandle?: boolean;
  showTargetHandle?: boolean;
}

export default function BaseNode({
  data,
  selected,
  icon,
  color,
  showHandles = true,
  showSourceHandle = true,
  showTargetHandle = true,
}: BaseNodeProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const IconComponent = Icons[icon as keyof typeof Icons] as any;

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={cn(
        'px-4 py-3 rounded-2xl shadow-lg glass-node transition-all min-w-[180px]',
        selected ? 'ring-2 ring-purple-300' : ''
      )}
      style={{
        border: selected ? '2px solid rgba(168, 85, 247, 0.6)' : '2px solid rgba(255, 255, 255, 0.4)',
      }}
    >
      {showHandles && showTargetHandle && (
        <Handle
          type="target"
          position={Position.Left}
          className="!w-3 !h-3 !bg-gray-400 !border-2 !border-white"
        />
      )}

      <div className="flex items-center gap-3">
        <div
          className={cn(
            'flex items-center justify-center w-8 h-8 rounded-lg',
            color
          )}
        >
          {IconComponent && <IconComponent className="w-4 h-4" />}
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-900">{data.label}</p>
          {data.description && (
            <p className="text-xs text-gray-500 mt-0.5">{data.description}</p>
          )}
        </div>
      </div>

      {showHandles && showSourceHandle && (
        <Handle
          type="source"
          position={Position.Right}
          className="!w-3 !h-3 !bg-gray-400 !border-2 !border-white"
        />
      )}
    </motion.div>
  );
}
