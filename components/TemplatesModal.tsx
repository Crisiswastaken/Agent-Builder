'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, Filter, Sparkles, Database, FileText, Workflow, Zap } from 'lucide-react';
import { templates, Template } from '@/lib/templates';

interface TemplatesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTemplate: (templateId: string) => void;
}

const categoryIcons = {
  'customer-service': Sparkles,
  'data-analysis': Database,
  'content': FileText,
  'automation': Zap,
  'basic': Workflow,
};

const complexityColors = {
  simple: 'bg-green-100 text-green-700 border-green-200',
  intermediate: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  advanced: 'bg-purple-100 text-purple-700 border-purple-200',
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type CategoryType = { id: Template['category'] | 'all'; label: string; icon: any };

export default function TemplatesModal({
  isOpen,
  onClose,
  onSelectTemplate,
}: TemplatesModalProps) {
  const [selectedCategory, setSelectedCategory] = useState<Template['category'] | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTemplates = templates.filter((template) => {
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory;
    const matchesSearch =
      searchQuery === '' ||
      template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.tags?.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const categories: Array<CategoryType> = [
    { id: 'all', label: 'All Templates', icon: Workflow },
    { id: 'customer-service', label: 'Customer Service', icon: Sparkles },
    { id: 'data-analysis', label: 'Data Analysis', icon: Database },
    { id: 'content', label: 'Content', icon: FileText },
    { id: 'automation', label: 'Automation', icon: Zap },
    { id: 'basic', label: 'Basic', icon: Workflow },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40"
            style={{
              background: 'rgba(0, 0, 0, 0.4)',
              backdropFilter: 'blur(8px)',
            }}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 glass-strong rounded-2xl shadow-2xl z-50 w-full max-w-5xl max-h-[85vh] overflow-hidden flex flex-col"
            style={{
              background: 'rgba(255, 255, 255, 0.3)',
              backdropFilter: 'blur(30px)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
            }}
          >
            {/* Header */}
            <div className="p-6" style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.2)' }}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900">Template Gallery</h2>
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg transition-colors"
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
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search templates by name, description, or tags..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent placeholder-gray-600"
                  style={{
                    background: 'rgba(255, 255, 255, 0.4)',
                    border: '1px solid rgba(255, 255, 255, 0.4)',
                    backdropFilter: 'blur(10px)',
                  }}
                />
              </div>
            </div>

            <div className="flex flex-1 min-h-0">
              {/* Sidebar */}
              <div className="w-56 p-4 overflow-y-auto" style={{ borderRight: '1px solid rgba(255, 255, 255, 0.2)', background: 'rgba(255, 255, 255, 0.15)', backdropFilter: 'blur(10px)' }}>
                <div className="space-y-1">
                  {categories.map((category) => {
                    const Icon = category.icon;
                    const isActive = selectedCategory === category.id;
                    return (
                      <button
                        key={category.id}
                        onClick={() => setSelectedCategory(category.id)}
                        className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors"
                        style={{
                          background: isActive ? 'rgba(168, 85, 247, 0.3)' : 'transparent',
                          color: isActive ? '#581c87' : '#374151',
                          backdropFilter: isActive ? 'blur(10px)' : 'none',
                        }}
                        onMouseEnter={(e) => {
                          if (!isActive) {
                            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)';
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!isActive) {
                            e.currentTarget.style.background = 'transparent';
                          }
                        }}
                      >
                        <Icon className="w-4 h-4" />
                        {category.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Templates Grid */}
              <div className="flex-1 p-6 overflow-y-auto">
                <div className="grid gap-4">
                  {filteredTemplates.map((template) => {
                    const CategoryIcon = categoryIcons[template.category];
                    return (
                      <motion.button
                        key={template.id}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        onClick={() => {
                          onSelectTemplate(template.id);
                          onClose();
                        }}
                        className="text-left p-5 rounded-xl hover:shadow-lg transition-all group"
                        style={{
                          border: '2px solid rgba(255, 255, 255, 0.3)',
                          background: 'rgba(255, 255, 255, 0.25)',
                          backdropFilter: 'blur(15px)',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = 'rgba(168, 85, 247, 0.5)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                        }}
                      >
                        <div className="flex items-start gap-4">
                          <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-purple-500 to-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-md">
                            <CategoryIcon className="w-7 h-7 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-3 mb-2">
                              <h3 className="text-lg font-semibold text-gray-900 truncate">
                                {template.name}
                              </h3>
                              <span
                                className={`flex-shrink-0 px-2 py-0.5 text-xs font-medium rounded-md border ${
                                  complexityColors[template.complexity]
                                }`}
                              >
                                {template.complexity}
                              </span>
                            </div>
                            <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                              {template.description}
                            </p>
                            <div className="flex items-center flex-wrap gap-3">
                              <div className="flex items-center gap-2 text-xs text-gray-500">
                                <span className="font-medium">{template.nodes.length} nodes</span>
                                <span>•</span>
                                <span className="font-medium">{template.edges.length} edges</span>
                              </div>
                              {template.tags && template.tags.length > 0 && (
                                <div className="flex flex-wrap gap-1.5">
                                  {template.tags.slice(0, 3).map((tag) => (
                                    <span
                                      key={tag}
                                      className="px-2 py-0.5 text-xs bg-gray-100 text-gray-600 rounded-md"
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                  {template.tags.length > 3 && (
                                    <span className="px-2 py-0.5 text-xs bg-gray-100 text-gray-600 rounded-md">
                                      +{template.tags.length - 3}
                                    </span>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </motion.button>
                    );
                  })}

                  {filteredTemplates.length === 0 && (
                    <div className="text-center py-12">
                      <Filter className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                      <h3 className="text-lg font-medium text-gray-900 mb-1">No templates found</h3>
                      <p className="text-sm text-gray-500">
                        Try adjusting your search or category filter
                      </p>
                    </div>
                  )}

                  {/* Blank Canvas */}
                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={onClose}
                    className="text-left p-5 rounded-xl transition-all"
                    style={{
                      border: '2px dashed rgba(255, 255, 255, 0.4)',
                      background: 'rgba(255, 255, 255, 0.15)',
                      backdropFilter: 'blur(10px)',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.6)';
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.25)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.4)';
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
                    }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-14 h-14 bg-gray-100 rounded-xl flex items-center justify-center">
                        <Workflow className="w-7 h-7 text-gray-400" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">
                          Blank Canvas
                        </h3>
                        <p className="text-sm text-gray-600">
                          Start from scratch and build your custom workflow
                        </p>
                      </div>
                    </div>
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
