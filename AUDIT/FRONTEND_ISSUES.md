# Frontend Audit Report: OpenAI Agent Builder Replica

**Audit Date:** October 11, 2025  
**Auditor:** GitHub Copilot  
**Project:** Agent-Builder (Next.js Frontend)

---

## Executive Summary

The current implementation provides a solid foundation with correct technology choices (Next.js 15, React Flow, Framer Motion, Zustand, Tailwind CSS) and basic workflow functionality. However, significant gaps exist between the current state and OpenAI's Agent Builder as documented in official resources.

**Overall Completeness:** ~35%

### Critical Priorities:
1. ✅ **Foundation** - Good architecture, correct libraries
2. ⚠️ **Node Feature Parity** - Missing 60%+ of documented node properties
3. ❌ **Advanced UI Features** - Missing preview, multi-select, undo/redo
4. ❌ **Inspector Modularity** - Needs componentization to avoid file bloat
5. ❌ **Design Tokens** - No centralized design system
6. ❌ **Testing Infrastructure** - No Storybook, no visual tests

---

## 1. Missing Node Features (Critical)

### 1.1 Guardrail Node
**Current:** Single dropdown for guardrail type (Jailbreak, Hallucination, PII, Custom)  
**Expected (from Composio docs):**

| Feature | Status | Priority |
|---------|--------|----------|
| PII Detection toggle | ❌ Missing | P0 |
| Moderation toggle + severity selector | ❌ Missing | P0 |
| Jailbreak toggle | ❌ Missing | P0 |
| Hallucination toggle + vector store ID | ❌ Missing | P0 |
| Continue on error toggle | ❌ Missing | P1 |
| Multiple simultaneous guardrails | ❌ Missing | P0 |
| Pass/Fail path branching | ❌ Missing | P0 |
| Visual indicator for active guardrails | ❌ Missing | P1 |

**Impact:** HIGH - Guardrails are a core safety feature. Current implementation doesn't match documented behavior.

---

### 1.2 Agent Node
**Current:** Model dropdown, system prompt, temperature slider  
**Expected:**

| Feature | Status | Priority |
|---------|--------|----------|
| Model: GPT-5, gpt5-mini, gpt4o options | ❌ Missing | P0 |
| Instructions field (vs generic system prompt) | ⚠️ Partial | P0 |
| Include Chat History toggle | ❌ Missing | P0 |
| Reasoning effort slider (min/med/high) | ❌ Missing | P0 |
| Output Format (text/JSON/widgets) | ❌ Missing | P0 |
| Verbosity (low/medium/high) | ❌ Missing | P1 |
| Summary toggle | ❌ Missing | P1 |
| Write Conversation History state var | ❌ Missing | P1 |
| Tools section (File Search) | ❌ Missing | P0 |
| MCP Servers section | ❌ Missing | P0 |
| Prompt generator icon (✏️) | ❌ Missing | P2 |

**Impact:** CRITICAL - Agent is the core node type. Missing most documented fields.

---

### 1.3 Start Node
**Current:** No inspector configuration  
**Expected:**

| Feature | Status | Priority |
|---------|--------|----------|
| Input variables section | ❌ Missing | P0 |
| `input_as_text` default variable | ❌ Missing | P0 |
| State variables section | ❌ Missing | P0 |
| Variable type definitions | ❌ Missing | P1 |

**Impact:** HIGH - Start node configuration is essential for workflow initialization.

---

### 1.4 MCP Node
**Current:** Basic label/description only  
**Expected:**

| Feature | Status | Priority |
|---------|--------|----------|
| MCP server selection UI | ❌ Missing | P0 |
| + Server button to add custom servers | ❌ Missing | P0 |
| URL input field | ❌ Missing | P0 |
| Name input field | ❌ Missing | P0 |
| Authentication dropdown (No Auth/API Key/Custom) | ❌ Missing | P0 |
| API Key/Auth token input | ❌ Missing | P0 |
| Pre-populated OpenAI MCP servers list | ❌ Missing | P1 |
| Rube MCP integration example | ❌ Missing | P2 |

**Impact:** HIGH - MCP is a key differentiator for Agent Builder.

---

### 1.5 End Node
**Current:** Basic label/description  
**Expected:**

| Feature | Status | Priority |
|---------|--------|----------|
| JSON Schema Generator | ❌ Missing | P0 |
| Natural language prompt for schema | ❌ Missing | P0 |
| ✏️ Generate button | ❌ Missing | P0 |
| Schema preview/editor | ❌ Missing | P1 |
| Return format configuration | ❌ Missing | P1 |

**Impact:** MEDIUM - Important for output formatting.

---

### 1.6 Missing Node Types

| Node Type | Mentioned In | Priority |
|-----------|--------------|----------|
| While loop | Composio docs | P1 |
| Transform | Composio docs | P1 |
| State | Composio docs | P0 |

**Impact:** MEDIUM - These nodes enable advanced workflows.

---

## 2. UI/UX Feature Gaps

### 2.1 Canvas Interactions

| Feature | Status | Priority | Impact |
|---------|--------|----------|--------|
| Multi-select (Shift+Click) | ❌ Missing | P0 | HIGH |
| Box selection (drag background) | ❌ Missing | P0 | HIGH |
| Group move | ❌ Missing | P0 | HIGH |
| Snap-to-grid toggle | ❌ Missing | P1 | MEDIUM |
| Connection validation (prevent cycles) | ❌ Missing | P1 | MEDIUM |
| Edge labels display | ⚠️ Partial | P1 | MEDIUM |
| Custom edge paths (branching labels) | ❌ Missing | P0 | HIGH |
| Node search in canvas | ❌ Missing | P2 | LOW |

---

### 2.2 Preview/Run Simulation

| Feature | Status | Priority | Impact |
|---------|--------|----------|--------|
| Preview drawer (client-side) | ❌ Missing | P0 | CRITICAL |
| Step-by-step execution trace | ❌ Missing | P0 | CRITICAL |
| Chat input field | ❌ Missing | P0 | CRITICAL |
| Visual node highlighting during run | ❌ Missing | P0 | HIGH |
| Reasoning step display | ❌ Missing | P1 | MEDIUM |
| Mock responses per node type | ❌ Missing | P0 | HIGH |

**Impact:** CRITICAL - This is a key differentiator and user-facing feature mentioned in docs.

---

### 2.3 History & Editing

| Feature | Status | Priority | Impact |
|---------|--------|----------|--------|
| Undo/Redo (Ctrl+Z/Ctrl+Y) | ❌ Missing | P0 | HIGH |
| History state management | ❌ Missing | P0 | HIGH |
| Copy/Paste nodes (Ctrl+C/V) | ❌ Missing | P1 | MEDIUM |
| Duplicate node | ❌ Missing | P1 | MEDIUM |

---

### 2.4 Export/Import

| Feature | Status | Priority | Impact |
|---------|--------|----------|--------|
| Export JSON (Publish button) | ✅ Implemented | - | - |
| Import JSON (upload) | ❌ Missing | P0 | HIGH |
| Code export view (TypeScript/Python) | ❌ Missing | P1 | MEDIUM |
| Code syntax highlighting | ❌ Missing | P2 | LOW |

---

### 2.5 Inspector Panel

| Feature | Status | Priority | Impact |
|---------|--------|----------|--------|
| Collapsible field groups | ❌ Missing | P1 | MEDIUM |
| Node-specific forms (modular) | ❌ Missing | P0 | CRITICAL |
| Validation error display | ❌ Missing | P1 | MEDIUM |
| Field tooltips/help text | ❌ Missing | P2 | LOW |
| Advanced editors (JSON, code) | ❌ Missing | P1 | MEDIUM |

---

## 3. File Organization & Code Quality Issues

### 3.1 File Length Violations (Potential)

| File | Current LOC | Risk Level | Recommendation |
|------|-------------|------------|----------------|
| `InspectorPanel.tsx` | ~180 | 🔴 HIGH | Will exceed 800 LOC when node fields added |
| `Canvas.tsx` | ~130 | 🟡 MEDIUM | May grow with features |
| `CustomNodes.tsx` | ~85 | 🟢 LOW | Stable |

**Action Required:**
- Split `InspectorPanel.tsx` into per-node inspector components
- Create `components/inspector/` directory structure
- Extract forms to: `AgentInspector.tsx`, `GuardrailInspector.tsx`, etc.

---

### 3.2 Missing Componentization

**Current Structure:**
```
components/
  ├── Canvas.tsx
  ├── InspectorPanel.tsx (monolithic)
  ├── Toolbox.tsx
  └── nodes/
```

**Required Structure:**
```
components/
  ├── canvas/
  │   ├── Canvas.tsx
  │   ├── CustomEdge.tsx
  │   ├── MiniMapNode.tsx
  │   └── ConnectionValidator.tsx
  ├── inspector/
  │   ├── InspectorPanel.tsx (router only)
  │   ├── AgentInspector.tsx
  │   ├── GuardrailInspector.tsx
  │   ├── MCPInspector.tsx
  │   ├── StartInspector.tsx
  │   └── shared/
  │       ├── FormField.tsx
  │       ├── FieldGroup.tsx
  │       └── Slider.tsx
  ├── ui/
  │   ├── Button.tsx
  │   ├── Modal.tsx
  │   ├── Input.tsx
  │   └── Select.tsx
  └── nodes/
```

---

### 3.3 Missing Data Stores

**Current:** Inline data in components  
**Required:** Centralized static data stores

```
lib/
  ├── data/
  │   ├── models.ts        // GPT-5, gpt4o, gpt5-mini, etc.
  │   ├── guardrails.ts    // Guardrail types, severity levels
  │   ├── mcpServers.ts    // Pre-built MCP server configs
  │   └── outputFormats.ts // text, JSON, widgets
  ├── nodeDefinitions.ts   // ✅ Exists
  ├── templates.ts         // ✅ Exists
  └── utils.ts            // ✅ Exists
```

---

## 4. Design System Gaps

### 4.1 Missing Design Tokens File

**Impact:** Inconsistent styling, hard-coded values scattered across components

**Required:**
- `DESIGN/DESIGN_TOKENS.md` - Documentation
- `lib/design/tokens.ts` - TypeScript constants
- Colors, spacing, typography, shadows, radii, transitions

---

### 4.2 Color Inconsistencies

| Category | Current | Expected (OpenAI) | Match? |
|----------|---------|-------------------|--------|
| Agent nodes | `#c084fc` (purple-400) | `#8b5cf6` (purple-500) | ⚠️ Close |
| Tools | `#fde047` (yellow-300) | `#f59e0b` (amber-500) | ❌ Off |
| Start | `#86efac` (green-300) | `#10b981` (emerald-500) | ⚠️ Close |
| End | `#fca5a5` (red-300) | `#ef4444` (red-500) | ⚠️ Close |

---

### 4.3 Typography Hierarchy

**Current:** Ad-hoc text sizes  
**Required:** Defined scale
- Headings: `text-xl` (20px), `text-lg` (18px)
- Body: `text-sm` (14px), `text-xs` (12px)
- Labels: `text-xs` (12px) with `font-medium`

---

### 4.4 Shadow & Elevation

**Current:** `shadow-lg`, `shadow-xl` used inconsistently  
**Required:** Elevation system
- Level 1: `shadow-sm` - Subtle elevation (toolbox items)
- Level 2: `shadow-md` - Standard cards (nodes)
- Level 3: `shadow-lg` - Elevated panels (inspector)
- Level 4: `shadow-xl` - Modals (templates)

---

## 5. Missing Testing Infrastructure

### 5.1 Storybook

**Status:** ❌ Not installed  
**Required Stories:**
- `BaseNode.stories.tsx` - All node visual states
- `InspectorPanel.stories.tsx` - All inspector forms
- `Toolbox.stories.tsx` - Search, categories
- `Canvas.stories.tsx` - Interactions, zoom, pan

**Estimated Effort:** 8-12 hours

---

### 5.2 Visual Regression Tests

**Status:** ❌ Not configured  
**Options:** Playwright or Cypress with visual snapshots

**Minimum Test Coverage:**
1. Canvas: Drag/drop node, connect nodes
2. Inspector: Edit node properties
3. Templates: Load template, verify nodes
4. Export: Download JSON

**Estimated Effort:** 12-16 hours

---

## 6. Accessibility Issues

| Issue | Severity | Impact |
|-------|----------|--------|
| No keyboard navigation for nodes | 🔴 HIGH | Cannot use without mouse |
| Missing ARIA labels on inspector fields | 🟡 MEDIUM | Screen reader issues |
| Low contrast on some text | 🟡 MEDIUM | WCAG 2.1 AA failure |
| No focus indicators on canvas | 🟡 MEDIUM | Keyboard users lost |

---

## 7. Performance Concerns

| Area | Issue | Impact |
|------|-------|--------|
| Large workflows | No virtualization in MiniMap | 🟡 MEDIUM |
| Inspector re-renders | Not using React.memo | 🟡 MEDIUM |
| Edge animations | All edges animate (lag at 50+ edges) | 🟡 MEDIUM |

**Recommendations:**
- Add `React.memo` to node components
- Conditionally disable edge animations above 50 edges
- Consider virtual rendering for 100+ nodes

---

## 8. Priority Matrix

### P0 - Must Have (Blocking)
1. ✅ **Agent Inspector** - Add all missing fields (reasoning, tools, verbosity)
2. ✅ **Guardrail Inspector** - Multi-toggle UI with pass/fail paths
3. ✅ **MCP Inspector** - Server configuration UI
4. ✅ **Preview Drawer** - Client-side run simulation
5. ✅ **Modular Inspector** - Split into per-node components
6. ✅ **Missing Nodes** - State, Transform, While
7. ✅ **Design Tokens** - Create centralized system
8. ✅ **Undo/Redo** - History management

### P1 - Should Have (Important)
1. ⬜ Import JSON
2. ⬜ Multi-select
3. ⬜ Snap-to-grid
4. ⬜ Code export view
5. ⬜ Collapsible inspector sections
6. ⬜ Storybook setup

### P2 - Nice to Have (Polish)
1. ⬜ Node search
2. ⬜ Copy/paste nodes
3. ⬜ Visual tests
4. ⬜ Advanced validation

---

## 9. Estimated Effort

| Category | Tasks | Hours |
|----------|-------|-------|
| **Node Feature Parity** | Agent, Guardrail, MCP, Start, End | 20-24 |
| **Missing Nodes** | State, Transform, While | 8-12 |
| **Inspector Refactor** | Modularize, per-node forms | 12-16 |
| **Preview Drawer** | UI + simulation logic | 16-20 |
| **Canvas Features** | Multi-select, undo/redo, snap-to-grid | 12-16 |
| **Design Tokens** | Document + implement | 4-6 |
| **Data Stores** | Models, guardrails, MCP servers | 3-4 |
| **Testing** | Storybook + visual tests | 20-24 |
| **Polish & QA** | Accessibility, animations, docs | 8-12 |

**Total Estimated Effort:** 103-134 hours (~3-4 weeks @ 8hrs/day)

---

## 10. Recommended Implementation Order

### Phase 1: Foundation (Week 1)
1. Create design tokens file
2. Create data stores (models, guardrails, etc.)
3. Refactor inspector to modular structure
4. Add missing nodes (State, Transform, While)

### Phase 2: Feature Parity (Week 2)
1. Implement Agent inspector (all fields)
2. Implement Guardrail inspector (multi-toggle)
3. Implement MCP inspector (server config)
4. Implement Start/End inspectors

### Phase 3: Advanced Features (Week 3)
1. Preview drawer + simulation
2. Undo/Redo
3. Multi-select
4. Import JSON

### Phase 4: Quality & Testing (Week 4)
1. Storybook stories
2. Visual tests
3. Accessibility improvements
4. Performance optimizations
5. Documentation updates

---

## 11. File-Size Offenders (After Implementation)

**Projected Violations:**

| File | Projected LOC | Reason |
|------|---------------|--------|
| ❌ None | - | Modular structure prevents violations |

**Prevention Strategy:**
- Enforce 800 LOC limit via linter
- Use per-node inspector components (max ~200 LOC each)
- Extract shared components to `components/ui/`

---

## 12. Conclusion

The current implementation is a **solid foundation** but requires significant feature additions to match OpenAI Agent Builder parity. Key priorities:

1. ✅ **Node Feature Parity** - Most critical gap
2. ✅ **Modular Architecture** - Prevent file bloat
3. ✅ **Preview Simulation** - User-facing differentiator
4. ⬜ **Testing Infrastructure** - Production readiness

**Next Steps:**
1. Review and approve this audit
2. Create design tokens file
3. Begin Phase 1 implementation
4. Create feature branches per priority

---

**Audit Complete**  
_Proceed to DESIGN/DESIGN_TOKENS.md for extracted design system_
