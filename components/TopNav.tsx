'use client';

import { ChevronLeft, Settings, Code, Eye, Layers } from 'lucide-react';
import { motion } from 'framer-motion';

interface TopNavProps {
  onExport?: () => void;
  onTemplates?: () => void;
  onPreview?: () => void;
}

export default function TopNav({ onExport, onTemplates, onPreview }: TopNavProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="h-14 border-b border-gray-200 bg-white flex items-center justify-between px-4 z-10"
    >
      {/* Left Section */}
      <div className="flex items-center gap-3">
        <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors">
          <ChevronLeft className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-3">
          <h1 className="text-sm font-semibold text-gray-900">Customer service</h1>
          <span className="px-2 py-0.5 text-xs font-medium text-gray-600 bg-gray-100 rounded">
            Draft
          </span>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onTemplates}
          className="px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors flex items-center gap-2 border border-gray-200"
        >
          <Layers className="w-4 h-4" />
          <span className="text-sm">Templates</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors flex items-center gap-2"
        >
          <Settings className="w-4 h-4" />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors flex items-center gap-2 border border-gray-200"
        >
          <span className="text-sm">Evaluate</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors flex items-center gap-2 border border-gray-200"
        >
          <Code className="w-4 h-4" />
          <span className="text-sm">Code</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onPreview}
          className="px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors flex items-center gap-2 border border-gray-200"
        >
          <Eye className="w-4 h-4" />
          <span className="text-sm">Preview</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onExport}
          className="px-4 py-1.5 text-sm text-white bg-black hover:bg-gray-800 rounded-lg transition-colors font-medium"
        >
          Publish
        </motion.button>
      </div>
    </motion.header>
  );
}
