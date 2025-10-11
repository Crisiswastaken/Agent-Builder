/**
 * Design Tokens - OpenAI Agent Builder
 * 
 * Centralized design system for consistent UI theming.
 * Based on DESIGN/DESIGN_TOKENS.md
 */

export const colors = {
  primary: {
    default: '#000000',
    hover: '#1a1a1a',
    active: '#0a0a0a',
  },
  background: {
    canvas: '#fafafa',
    surface: '#ffffff',
  },
  agent: {
    default: '#8b5cf6',
    bg: '#f3e8ff',
    hover: '#7c3aed',
  },
  tool: {
    default: '#f59e0b',
    bg: '#fef3c7',
    hover: '#d97706',
  },
  controlStart: {
    default: '#10b981',
    bg: '#d1fae5',
    hover: '#059669',
  },
  controlEnd: {
    default: '#ef4444',
    bg: '#fee2e2',
    hover: '#dc2626',
  },
  mcp: {
    default: '#3b82f6',
    bg: '#dbeafe',
    hover: '#2563eb',
  },
  approval: {
    default: '#06b6d4',
    bg: '#cffafe',
    hover: '#0891b2',
  },
  note: {
    default: '#fbbf24',
    bg: '#fef3c7',
    hover: '#f59e0b',
  },
  edge: {
    default: '#8b5cf6',
    hover: '#7c3aed',
    selected: '#6d28d9',
  },
  semantic: {
    success: '#10b981',
    error: '#ef4444',
    warning: '#f59e0b',
    info: '#3b82f6',
  },
  text: {
    primary: '#111827',
    secondary: '#6b7280',
    tertiary: '#9ca3af',
    disabled: '#d1d5db',
  },
  border: {
    default: '#e5e7eb',
    hover: '#d1d5db',
    focus: '#8b5cf6',
    selected: '#7c3aed',
  },
} as const;

export const spacing = {
  node: {
    paddingX: 16,
    paddingY: 12,
    gap: 12,
    minWidth: 180,
  },
  toolbox: {
    padding: 16,
    gap: 4,
  },
  inspector: {
    padding: 16,
    gap: 16,
  },
  modal: {
    padding: 24,
    gap: 16,
  },
  topNav: {
    paddingX: 16,
    gap: 8,
  },
  button: {
    paddingX: 16,
    paddingY: 6,
  },
} as const;

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  full: 9999,
} as const;

export const shadows = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
  '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
} as const;

export const typography = {
  fontFamily: {
    sans: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    mono: '"SF Mono", "Monaco", "Cascadia Code", "Courier New", monospace',
  },
  fontSize: {
    xs: { size: 12, lineHeight: 16 },
    sm: { size: 14, lineHeight: 20 },
    base: { size: 16, lineHeight: 24 },
    lg: { size: 18, lineHeight: 28 },
    xl: { size: 20, lineHeight: 28 },
    '2xl': { size: 24, lineHeight: 32 },
  },
  fontWeight: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
} as const;

export const transitions = {
  default: {
    duration: 200,
    easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
  fast: {
    duration: 100,
    easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
  medium: {
    duration: 300,
    easing: 'cubic-bezier(0.4, 0, 0.6, 1)',
  },
  slow: {
    duration: 500,
    easing: 'cubic-bezier(0.4, 0, 0.6, 1)',
  },
} as const;

export const zIndex = {
  base: 0,
  canvas: 1,
  controls: 5,
  topNav: 10,
  sidebar: 10,
  dropdown: 20,
  modalBackdrop: 40,
  modal: 50,
  tooltip: 60,
} as const;

export const layout = {
  topNav: {
    height: 56,
  },
  toolbox: {
    width: 256,
  },
  inspector: {
    width: 320,
  },
  canvas: {
    gridGap: 16,
    gridDotSize: 1,
    gridDotColor: colors.border.default,
  },
} as const;

/**
 * Framer Motion animation variants
 */
export const motionVariants = {
  node: {
    initial: { scale: 0.8, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    transition: { duration: 0.2, ease: [0, 0, 0.2, 1] },
  },
  inspector: {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 20 },
    transition: { duration: 0.2 },
  },
  modal: {
    initial: { opacity: 0, scale: 0.95, y: 20 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 0.95, y: 20 },
    transition: { duration: 0.3 },
  },
  backdrop: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  },
  toolboxItem: {
    initial: { opacity: 0, x: -20 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.2 },
  },
} as const;

/**
 * Utility function to get node color by type
 */
export function getNodeColors(nodeType: string): { bg: string; text: string; default: string } {
  if (nodeType.includes('agent') || 
      nodeType.includes('classification') || 
      nodeType.includes('return') ||
      nodeType.includes('retention') ||
      nodeType.includes('information')) {
    return {
      bg: colors.agent.bg,
      text: colors.agent.default,
      default: colors.agent.default,
    };
  }
  
  if (nodeType === 'start') {
    return {
      bg: colors.controlStart.bg,
      text: colors.controlStart.default,
      default: colors.controlStart.default,
    };
  }
  
  if (nodeType === 'end') {
    return {
      bg: colors.controlEnd.bg,
      text: colors.controlEnd.default,
      default: colors.controlEnd.default,
    };
  }
  
  if (nodeType === 'mcp') {
    return {
      bg: colors.mcp.bg,
      text: colors.mcp.default,
      default: colors.mcp.default,
    };
  }
  
  if (nodeType === 'userApproval') {
    return {
      bg: colors.approval.bg,
      text: colors.approval.default,
      default: colors.approval.default,
    };
  }
  
  if (nodeType === 'note') {
    return {
      bg: colors.note.bg,
      text: colors.note.default,
      default: colors.note.default,
    };
  }
  
  // Default for tools (fileSearch, guardrail, ifElse, while, transform, state)
  return {
    bg: colors.tool.bg,
    text: colors.tool.default,
    default: colors.tool.default,
  };
}

/**
 * Utility function to get Tailwind classes for node colors
 */
export function getNodeTailwindClasses(nodeType: string): string {
  if (nodeType.includes('agent') || 
      nodeType.includes('classification') || 
      nodeType.includes('return') ||
      nodeType.includes('retention') ||
      nodeType.includes('information')) {
    return 'bg-purple-100 text-purple-600';
  }
  
  if (nodeType === 'start') {
    return 'bg-emerald-100 text-emerald-600';
  }
  
  if (nodeType === 'end') {
    return 'bg-red-100 text-red-600';
  }
  
  if (nodeType === 'mcp') {
    return 'bg-blue-100 text-blue-600';
  }
  
  if (nodeType === 'userApproval') {
    return 'bg-cyan-100 text-cyan-600';
  }
  
  if (nodeType === 'note') {
    return 'bg-amber-100 text-amber-600';
  }
  
  return 'bg-amber-100 text-amber-600';
}
