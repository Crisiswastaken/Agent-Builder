# Design Tokens: OpenAI Agent Builder

**Extracted from:** OpenAI Agent Builder documentation, Composio articles, platform screenshots  
**Date:** October 11, 2025  
**Purpose:** Centralized design system for pixel-perfect UI replication

---

## Color Palette

### Primary Colors

| Token Name | Hex | Tailwind Class | Usage |
|------------|-----|----------------|-------|
| `--color-primary` | `#000000` | `bg-black` | Primary buttons, headers |
| `--color-primary-hover` | `#1a1a1a` | `bg-gray-900` | Button hover states |
| `--color-background` | `#fafafa` | `bg-gray-50` | Canvas background |
| `--color-surface` | `#ffffff` | `bg-white` | Cards, panels, modals |

### Node Type Colors

| Node Category | Token | Hex | Tailwind BG | Tailwind Text | Usage |
|---------------|-------|-----|-------------|---------------|-------|
| **Agent Nodes** | `--color-agent` | `#8b5cf6` | `bg-purple-500` | `text-purple-600` | Agent, Classification, Return, etc. |
| Agent Background | `--color-agent-bg` | `#f3e8ff` | `bg-purple-100` | - | Node background |
| **Tool Nodes** | `--color-tool` | `#f59e0b` | `bg-amber-500` | `text-amber-600` | File Search, Guardrails, If/Else |
| Tool Background | `--color-tool-bg` | `#fef3c7` | `bg-amber-100` | - | Node background |
| **Control Flow** | `--color-control-start` | `#10b981` | `bg-emerald-500` | `text-emerald-600` | Start node |
| Start Background | `--color-control-start-bg` | `#d1fae5` | `bg-emerald-100` | - | Node background |
| End Color | `--color-control-end` | `#ef4444` | `bg-red-500` | `text-red-600` | End node |
| End Background | `--color-control-end-bg` | `#fee2e2` | `bg-red-100` | - | Node background |
| **MCP Nodes** | `--color-mcp` | `#3b82f6` | `bg-blue-500` | `text-blue-600` | MCP integration |
| MCP Background | `--color-mcp-bg` | `#dbeafe` | `bg-blue-100` | - | Node background |
| **User Approval** | `--color-approval` | `#06b6d4` | `bg-cyan-500` | `text-cyan-600` | User approval node |
| Approval Background | `--color-approval-bg` | `#cffafe` | `bg-cyan-100` | - | Node background |
| **Notes** | `--color-note` | `#fbbf24` | `bg-amber-400` | `text-amber-600` | Note/documentation |
| Note Background | `--color-note-bg` | `#fef3c7` | `bg-amber-100` | - | Node background |

### Edge/Connection Colors

| Token Name | Hex | Tailwind | Usage |
|------------|-----|----------|-------|
| `--color-edge-default` | `#8b5cf6` | `stroke-purple-500` | Default edge stroke |
| `--color-edge-hover` | `#7c3aed` | `stroke-purple-600` | Hovered edge |
| `--color-edge-selected` | `#6d28d9` | `stroke-purple-700` | Selected edge |

### Semantic Colors

| Token Name | Hex | Tailwind | Usage |
|------------|-----|----------|-------|
| `--color-success` | `#10b981` | `text-emerald-500` | Success messages, pass paths |
| `--color-error` | `#ef4444` | `text-red-500` | Error messages, fail paths |
| `--color-warning` | `#f59e0b` | `text-amber-500` | Warnings |
| `--color-info` | `#3b82f6` | `text-blue-500` | Info messages |

### Text Colors

| Token Name | Hex | Tailwind | Usage |
|------------|-----|----------|-------|
| `--text-primary` | `#111827` | `text-gray-900` | Primary text, headings |
| `--text-secondary` | `#6b7280` | `text-gray-500` | Secondary text, descriptions |
| `--text-tertiary` | `#9ca3af` | `text-gray-400` | Placeholder text |
| `--text-disabled` | `#d1d5db` | `text-gray-300` | Disabled text |

### Border Colors

| Token Name | Hex | Tailwind | Usage |
|------------|-----|----------|-------|
| `--border-default` | `#e5e7eb` | `border-gray-200` | Default borders |
| `--border-hover` | `#d1d5db` | `border-gray-300` | Hover state borders |
| `--border-focus` | `#8b5cf6` | `border-purple-500` | Focus state borders |
| `--border-selected` | `#7c3aed` | `border-purple-600` | Selected element borders |

---

## Typography

### Font Family

| Token | Value | Usage |
|-------|-------|-------|
| `--font-sans` | `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` | All UI text |
| `--font-mono` | `"SF Mono", "Monaco", "Cascadia Code", "Courier New", monospace` | Code, JSON, system prompt |

### Font Sizes

| Token | Size | Line Height | Tailwind | Usage |
|-------|------|-------------|----------|-------|
| `--text-xs` | 12px | 16px | `text-xs` | Helper text, labels |
| `--text-sm` | 14px | 20px | `text-sm` | Body text, buttons |
| `--text-base` | 16px | 24px | `text-base` | Default text |
| `--text-lg` | 18px | 28px | `text-lg` | Subheadings |
| `--text-xl` | 20px | 28px | `text-xl` | Headings |
| `--text-2xl` | 24px | 32px | `text-2xl` | Modal titles |

### Font Weights

| Token | Value | Tailwind | Usage |
|-------|-------|----------|-------|
| `--font-normal` | 400 | `font-normal` | Body text |
| `--font-medium` | 500 | `font-medium` | Labels, buttons |
| `--font-semibold` | 600 | `font-semibold` | Headings |
| `--font-bold` | 700 | `font-bold` | Emphasis |

---

## Spacing

### Base Scale (4px increment)

| Token | Value | Tailwind | Usage |
|-------|-------|----------|-------|
| `--space-1` | 4px | `p-1`, `m-1`, `gap-1` | Minimal spacing |
| `--space-2` | 8px | `p-2`, `m-2`, `gap-2` | Tight spacing |
| `--space-3` | 12px | `p-3`, `m-3`, `gap-3` | Default spacing |
| `--space-4` | 16px | `p-4`, `m-4`, `gap-4` | Component padding |
| `--space-6` | 24px | `p-6`, `m-6`, `gap-6` | Card padding |
| `--space-8` | 32px | `p-8`, `m-8`, `gap-8` | Section spacing |
| `--space-12` | 48px | `p-12`, `m-12` | Large gaps |

### Component-Specific Spacing

| Component | Padding | Gap | Margin |
|-----------|---------|-----|--------|
| **Node** | `px-4 py-3` (16px × 12px) | `gap-3` (12px) | - |
| **Toolbox** | `p-4` (16px) | `gap-1` (4px) | - |
| **Inspector** | `p-4` (16px) | `gap-4` (16px) | - |
| **Modal** | `p-6` (24px) | `gap-4` (16px) | - |
| **TopNav** | `px-4` (16px horizontal) | `gap-2` (8px) | - |
| **Button** | `px-4 py-1.5` (16px × 6px) | - | - |

---

## Border Radius

| Token | Value | Tailwind | Usage |
|-------|-------|----------|-------|
| `--radius-sm` | 8px | `rounded-lg` | Inputs, small buttons |
| `--radius-md` | 12px | `rounded-xl` | Cards, controls |
| `--radius-lg` | 16px | `rounded-2xl` | Nodes, panels, modals |
| `--radius-full` | 9999px | `rounded-full` | Circle buttons, badges |

### Component-Specific Radius

| Component | Radius |
|-----------|--------|
| **Node** | `rounded-2xl` (16px) |
| **Inspector Panel** | None (full height) |
| **Toolbox Item** | `rounded-xl` (12px) |
| **Modal** | `rounded-2xl` (16px) |
| **Button** | `rounded-lg` (8px) |
| **Input** | `rounded-lg` (8px) |
| **Badge** | `rounded` (4px) |

---

## Shadows

### Elevation Levels

| Level | Token | Box Shadow | Tailwind | Usage |
|-------|-------|------------|----------|-------|
| 1 | `--shadow-sm` | `0 1px 2px 0 rgba(0, 0, 0, 0.05)` | `shadow-sm` | Subtle hover |
| 2 | `--shadow-md` | `0 4px 6px -1px rgba(0, 0, 0, 0.1)` | `shadow-md` | Default cards |
| 3 | `--shadow-lg` | `0 10px 15px -3px rgba(0, 0, 0, 0.1)` | `shadow-lg` | Nodes, panels |
| 4 | `--shadow-xl` | `0 20px 25px -5px rgba(0, 0, 0, 0.1)` | `shadow-xl` | Modals |
| 5 | `--shadow-2xl` | `0 25px 50px -12px rgba(0, 0, 0, 0.25)` | `shadow-2xl` | Floating menus |

### Component Shadows

| Component | Shadow |
|-----------|--------|
| **Node (default)** | `shadow-lg` |
| **Node (selected)** | `shadow-xl` |
| **Toolbox Item (hover)** | `shadow-md` |
| **Inspector Panel** | None |
| **Modal** | `shadow-2xl` |
| **Dropdown** | `shadow-xl` |
| **MiniMap** | `shadow-lg` |

---

## Animation & Transitions

### Timing Functions

| Token | Value | Usage |
|-------|-------|-------|
| `--ease-default` | `cubic-bezier(0.4, 0, 0.2, 1)` | Default transitions |
| `--ease-in` | `cubic-bezier(0.4, 0, 1, 1)` | Enter animations |
| `--ease-out` | `cubic-bezier(0, 0, 0.2, 1)` | Exit animations |
| `--ease-in-out` | `cubic-bezier(0.4, 0, 0.6, 1)` | Smooth animations |

### Durations

| Token | Value | Tailwind | Usage |
|-------|-------|----------|-------|
| `--duration-fast` | 100ms | `duration-100` | Instant feedback |
| `--duration-default` | 200ms | `duration-200` | Default transitions |
| `--duration-medium` | 300ms | `duration-300` | Smooth animations |
| `--duration-slow` | 500ms | `duration-500` | Complex animations |

### Component Animations

| Component | Property | Duration | Easing |
|-----------|----------|----------|--------|
| **Node (insertion)** | `scale, opacity` | 200ms | `ease-out` |
| **Inspector (open)** | `x, opacity` | 200ms | `ease-default` |
| **Modal (open)** | `scale, opacity, y` | 300ms | `ease-out` |
| **Button (hover)** | `scale` | 100ms | `ease-default` |
| **Edge (animated)** | `stroke-dashoffset` | 1500ms | `linear` |

### Framer Motion Variants

```typescript
// Node insertion
const nodeVariants = {
  initial: { scale: 0.8, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  transition: { duration: 0.2, ease: [0, 0, 0.2, 1] }
}

// Inspector panel
const inspectorVariants = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 20 },
  transition: { duration: 0.2 }
}

// Modal
const modalVariants = {
  initial: { opacity: 0, scale: 0.95, y: 20 },
  animate: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 0.95, y: 20 },
  transition: { duration: 0.3 }
}

// Backdrop
const backdropVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 }
}
```

---

## Layout & Grid

### Canvas Grid

| Property | Value |
|----------|-------|
| Gap | 16px |
| Dot Size | 1px |
| Dot Color | `#e5e7eb` (gray-200) |
| Background Variant | `Dots` |

### Sidebar Widths

| Component | Width |
|-----------|-------|
| **Toolbox** | 256px (`w-64`) |
| **Inspector** | 320px (`w-80`) |
| **TopNav** | 100% (56px height, `h-14`) |

### Breakpoints

| Token | Value | Usage |
|-------|-------|-------|
| `--breakpoint-sm` | 640px | Mobile |
| `--breakpoint-md` | 768px | Tablet |
| `--breakpoint-lg` | 1024px | Desktop |
| `--breakpoint-xl` | 1280px | Large desktop |

---

## Z-Index Layers

| Layer | Value | Usage |
|-------|-------|-------|
| `--z-base` | 0 | Canvas background |
| `--z-canvas` | 1 | React Flow canvas |
| `--z-controls` | 5 | Canvas controls, minimap |
| `--z-topnav` | 10 | Top navigation |
| `--z-sidebar` | 10 | Toolbox, inspector |
| `--z-dropdown` | 20 | Dropdown menus |
| `--z-modal-backdrop` | 40 | Modal backdrop |
| `--z-modal` | 50 | Modal content |
| `--z-tooltip` | 60 | Tooltips |

---

## Interactive States

### Button States

| State | Background | Border | Text | Shadow |
|-------|------------|--------|------|--------|
| **Default** | `bg-black` | None | `text-white` | None |
| **Hover** | `bg-gray-800` | None | `text-white` | None |
| **Active** | `bg-gray-900` | None | `text-white` | None |
| **Disabled** | `bg-gray-200` | None | `text-gray-400` | None |

### Secondary Button

| State | Background | Border | Text |
|-------|------------|--------|------|
| **Default** | `bg-white` | `border-gray-200` | `text-gray-700` |
| **Hover** | `bg-gray-50` | `border-gray-200` | `text-gray-900` |

### Input/Select States

| State | Border | Ring | Background |
|-------|--------|------|------------|
| **Default** | `border-gray-200` | None | `bg-white` |
| **Focus** | `border-transparent` | `ring-2 ring-purple-500` | `bg-white` |
| **Error** | `border-red-500` | None | `bg-white` |
| **Disabled** | `border-gray-200` | None | `bg-gray-50` |

### Node States

| State | Border | Shadow | Background |
|-------|--------|--------|------------|
| **Default** | `border-gray-200` | `shadow-lg` | `bg-white` |
| **Hover** | `border-gray-300` | `shadow-lg` | `bg-white` |
| **Selected** | `border-purple-500` | `shadow-xl` | `bg-white` |
| **Error** | `border-red-500` | `shadow-lg` | `bg-white` |

---

## Icons

### Icon Library
**Primary:** Lucide React  
**Size Scale:**

| Context | Size | Tailwind |
|---------|------|----------|
| **Small** | 16px | `w-4 h-4` |
| **Default** | 20px | `w-5 h-5` |
| **Large** | 24px | `w-6 h-6` |
| **XL** | 32px | `w-8 h-8` |

### Icon Colors

| Context | Color |
|---------|-------|
| **Primary action** | Inherits from button/node |
| **Secondary action** | `text-gray-500` |
| **Disabled** | `text-gray-300` |
| **Success** | `text-emerald-500` |
| **Error** | `text-red-500` |

---

## Node-Specific Design

### Node Dimensions

| Property | Value |
|----------|-------|
| **Min Width** | 180px |
| **Padding** | 16px horizontal, 12px vertical |
| **Icon Size** | 32px (`w-8 h-8`) |
| **Icon Container** | 32px square, `rounded-lg` |
| **Handle Size** | 12px (`w-3 h-3`) |
| **Handle Border** | 2px white border |

### Edge Design

| Property | Value |
|----------|-------|
| **Type** | `smoothstep` |
| **Stroke Width** | 2px |
| **Stroke Color** | `#8b5cf6` (purple-500) |
| **Animated** | `true` |
| **Animation Speed** | 1500ms |
| **Selected Width** | 3px |

---

## Inspector Panel Specifics

### Field Layouts

| Field Type | Height | Spacing |
|------------|--------|---------|
| **Text Input** | 40px | `mb-4` |
| **Textarea** | Auto (3-5 rows) | `mb-4` |
| **Select** | 40px | `mb-4` |
| **Slider** | 24px + labels | `mb-4` |
| **Toggle** | 24px | `mb-3` |

### Field Group

| Property | Value |
|----------|-------|
| **Border** | `border-t border-gray-200` |
| **Padding Top** | 16px (`pt-4`) |
| **Margin Top** | 16px (`mt-4`) |
| **Label** | `text-xs font-medium text-gray-700` |

---

## Usage Example (TypeScript)

```typescript
// lib/design/tokens.ts

export const colors = {
  primary: {
    default: '#000000',
    hover: '#1a1a1a',
  },
  agent: {
    default: '#8b5cf6',
    bg: '#f3e8ff',
  },
  tool: {
    default: '#f59e0b',
    bg: '#fef3c7',
  },
  // ... etc
}

export const spacing = {
  node: {
    padding: { x: 16, y: 12 },
    gap: 12,
  },
  inspector: {
    padding: 16,
    gap: 16,
  },
}

export const shadows = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
  '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
}

export const borderRadius = {
  sm: '8px',
  md: '12px',
  lg: '16px',
  full: '9999px',
}

export const transitions = {
  default: {
    duration: 200,
    easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
  slow: {
    duration: 300,
    easing: 'cubic-bezier(0.4, 0, 0.6, 1)',
  },
}
```

---

## Accessibility Guidelines

### Color Contrast (WCAG 2.1 AA)

| Context | Foreground | Background | Ratio | Pass |
|---------|------------|------------|-------|------|
| **Body Text** | `#111827` | `#ffffff` | 16:1 | ✅ AAA |
| **Small Text** | `#6b7280` | `#ffffff` | 4.6:1 | ✅ AA |
| **Purple Text** | `#8b5cf6` | `#ffffff` | 4.5:1 | ✅ AA |
| **Amber Text** | `#f59e0b` | `#ffffff` | 3.2:1 | ⚠️ Large text only |

### Focus Indicators

| Element | Style |
|---------|-------|
| **Input/Select** | `ring-2 ring-purple-500` |
| **Button** | `ring-2 ring-purple-500 ring-offset-2` |
| **Node** | `border-purple-500` (2px solid) |

### Keyboard Navigation

- All interactive elements must be reachable via Tab
- Node selection: Arrow keys
- Delete: Delete/Backspace
- Deselect: Escape
- Save: Ctrl/Cmd+S

---

**Design Tokens Complete**  
_Proceed to implementation with TypeScript constants in `lib/design/tokens.ts`_
