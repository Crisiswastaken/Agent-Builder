# Implementation Roadmap

**Project:** OpenAI Agent Builder Frontend Replica  
**Timeline:** 4 Weeks (~100-134 hours)  
**Start Date:** October 11, 2025

---

## Overview

This document outlines the phased implementation plan to bring the Agent Builder frontend to full parity with OpenAI's documented specifications.

---

## Phase 1: Foundation & Architecture (Week 1)

### Branch: `FEAT/foundation-refactor`

#### Goals
- Establish design system
- Create modular component structure
- Set up data stores
- Add missing node types

#### Tasks

**1.1 Design System Setup** (4-6 hours)
- [x] Create `DESIGN/DESIGN_TOKENS.md` documentation
- [ ] Implement `lib/design/tokens.ts` TypeScript constants
- [ ] Update `tailwind.config.ts` with design tokens
- [ ] Create utility functions for design tokens

**1.2 Data Stores** (3-4 hours)
- [ ] Create `lib/data/models.ts` - AI model definitions
- [ ] Create `lib/data/guardrails.ts` - Guardrail types & configs
- [ ] Create `lib/data/mcpServers.ts` - Pre-built MCP servers
- [ ] Create `lib/data/outputFormats.ts` - Output format options
- [ ] Create `lib/data/reasoningLevels.ts` - Reasoning effort levels

**1.3 Component Reorganization** (6-8 hours)
- [ ] Create `components/canvas/` directory
  - [ ] Move `Canvas.tsx` → `components/canvas/Canvas.tsx`
  - [ ] Create `components/canvas/CustomEdge.tsx`
  - [ ] Create `components/canvas/ConnectionValidator.tsx`
- [ ] Create `components/ui/` directory
  - [ ] Create `components/ui/Button.tsx`
  - [ ] Create `components/ui/Input.tsx`
  - [ ] Create `components/ui/Select.tsx`
  - [ ] Create `components/ui/Textarea.tsx`
  - [ ] Create `components/ui/Slider.tsx`
  - [ ] Create `components/ui/Toggle.tsx`
  - [ ] Create `components/ui/Badge.tsx`
- [ ] Create `components/inspector/` directory structure
  - [ ] Create `components/inspector/InspectorPanel.tsx` (router only)
  - [ ] Create `components/inspector/shared/FormField.tsx`
  - [ ] Create `components/inspector/shared/FieldGroup.tsx`

**1.4 Missing Node Types** (8-12 hours)
- [ ] Add `State` node type to `types/nodes.ts`
- [ ] Add `Transform` node type to `types/nodes.ts`
- [ ] Add `While` node type to `types/nodes.ts`
- [ ] Create `StateNode` component
- [ ] Create `TransformNode` component
- [ ] Create `WhileNode` component
- [ ] Update `nodeDefinitions.ts` with new nodes
- [ ] Register new nodes in `Canvas.tsx`

**1.5 Testing Setup** (4-6 hours)
- [ ] Install Storybook: `npx storybook@latest init`
- [ ] Configure Storybook for Next.js 15
- [ ] Create `.storybook/` configuration
- [ ] Create first story: `BaseNode.stories.tsx`

**Week 1 Deliverables:**
- ✅ Design tokens implemented
- ✅ Modular component structure
- ✅ All 16 node types available
- ✅ Storybook configured
- 📝 `CHANGELOG_WEEK1.md`

---

## Phase 2: Node Feature Parity (Week 2)

### Branch: `FEAT/inspector-overhaul`

#### Goals
- Implement all documented node properties
- Create per-node inspector forms
- Match UI exactly to OpenAI specs

#### Tasks

**2.1 Agent Inspector** (6-8 hours)
- [ ] Create `components/inspector/AgentInspector.tsx`
- [ ] Add fields:
  - [ ] Name (text input)
  - [ ] Instructions (textarea with ✏️ generator placeholder)
  - [ ] Include Chat History (toggle)
  - [ ] Model (select: GPT-5, gpt5-mini, gpt4o, gpt-4-turbo, etc.)
  - [ ] Reasoning (slider: minimum/medium/high)
  - [ ] Output Format (select: text/JSON/widgets)
  - [ ] Verbosity (select: low/medium/high)
  - [ ] Summary (toggle)
  - [ ] Write Conversation History (text input for state var)
  - [ ] Tools section (collapsible)
    - [ ] File Search toggle + config
    - [ ] MCP Servers list
  - [ ] Temperature (slider, 0-2)
  - [ ] Max Tokens (number input)
- [ ] Add Storybook story: `AgentInspector.stories.tsx`

**2.2 Guardrail Inspector** (5-7 hours)
- [ ] Create `components/inspector/GuardrailInspector.tsx`
- [ ] Add multi-toggle UI:
  - [ ] PII Detection (toggle + settings icon)
    - [ ] Action: Redact/Flag/Block
  - [ ] Moderation (toggle + severity selector)
    - [ ] Most Critical/Critical/Normal
  - [ ] Jailbreak (toggle)
    - [ ] Keep on task toggle
  - [ ] Hallucination (toggle + vector store)
    - [ ] Vector Store ID input
    - [ ] Link to File Search node
  - [ ] Continue on Error (toggle)
- [ ] Add pass/fail path indicators
- [ ] Visual feedback for active guardrails
- [ ] Add Storybook story: `GuardrailInspector.stories.tsx`

**2.3 MCP Inspector** (4-6 hours)
- [ ] Create `components/inspector/MCPInspector.tsx`
- [ ] Add fields:
  - [ ] MCP Servers list (table/list view)
  - [ ] + Server button
  - [ ] Add Server modal:
    - [ ] URL input
    - [ ] Name input
    - [ ] Authentication dropdown (No Auth/API Key/Custom)
    - [ ] API Key input (conditional)
    - [ ] Custom headers (key-value pairs)
  - [ ] Pre-built servers dropdown (Gmail, Drive, Outlook, etc.)
  - [ ] Server status indicators
- [ ] Add Storybook story: `MCPInspector.stories.tsx`

**2.4 Start Inspector** (3-4 hours)
- [ ] Create `components/inspector/StartInspector.tsx`
- [ ] Add fields:
  - [ ] Input Variables section
    - [ ] `input_as_text` (read-only, shown by default)
    - [ ] + Add Variable button
  - [ ] State Variables section
    - [ ] Variable name input
    - [ ] Variable type select (string/number/boolean/array/object)
    - [ ] + Add State Variable button
- [ ] Add Storybook story: `StartInspector.stories.tsx`

**2.5 End Inspector** (3-4 hours)
- [ ] Create `components/inspector/EndInspector.tsx`
- [ ] Add fields:
  - [ ] Output Schema section
  - [ ] ✏️ Generate button (opens modal)
  - [ ] Schema generator modal:
    - [ ] Natural language prompt input
    - [ ] Generate button (mock for now)
    - [ ] Schema preview (JSON)
    - [ ] Update button
  - [ ] Manual JSON schema editor (textarea with syntax highlighting)
- [ ] Add Storybook story: `EndInspector.stories.tsx`

**2.6 Other Inspectors** (4-6 hours)
- [ ] Create `components/inspector/FileSearchInspector.tsx`
- [ ] Create `components/inspector/IfElseInspector.tsx`
- [ ] Create `components/inspector/StateInspector.tsx`
- [ ] Create `components/inspector/TransformInspector.tsx`
- [ ] Create `components/inspector/WhileInspector.tsx`
- [ ] Create `components/inspector/UserApprovalInspector.tsx`
- [ ] Add stories for each

**2.7 Inspector Router** (2-3 hours)
- [ ] Update `InspectorPanel.tsx` to route to correct inspector
- [ ] Add animation transitions between inspectors
- [ ] Add loading states

**Week 2 Deliverables:**
- ✅ All node inspectors implemented
- ✅ Full field parity with docs
- ✅ Storybook stories for all inspectors
- 📝 `CHANGELOG_WEEK2.md`

---

## Phase 3: Advanced Features (Week 3)

### Branch: `FEAT/advanced-interactions`

#### Goals
- Implement Preview/Run simulation
- Add Undo/Redo
- Implement Multi-select
- Add Import JSON

#### Tasks

**3.1 Preview Drawer** (16-20 hours)
- [ ] Create `components/preview/` directory
- [ ] Create `components/preview/PreviewDrawer.tsx`
  - [ ] Sliding drawer from right (overlays canvas)
  - [ ] Close button
  - [ ] Chat interface
- [ ] Create `components/preview/ChatInterface.tsx`
  - [ ] Message list (user + assistant)
  - [ ] Input field + send button
  - [ ] Typing indicators
- [ ] Create `components/preview/ExecutionTrace.tsx`
  - [ ] Step-by-step node execution display
  - [ ] Node highlighting on canvas
  - [ ] Expand/collapse steps
  - [ ] Reasoning display (for agent nodes)
- [ ] Create `lib/preview/simulator.ts`
  - [ ] Mock execution engine
  - [ ] Node-by-node traversal
  - [ ] Mock responses per node type
  - [ ] Delay simulation (500ms per node)
- [ ] Update `TopNav.tsx` Preview button to open drawer
- [ ] Add Storybook stories for preview components

**3.2 Undo/Redo System** (6-8 hours)
- [ ] Install `zustand` middleware: `immer`
- [ ] Create history middleware in `workflowStore.ts`
- [ ] Implement undo action (Ctrl+Z)
- [ ] Implement redo action (Ctrl+Shift+Z)
- [ ] Add history state indicators (undo/redo button states)
- [ ] Limit history to 50 states
- [ ] Test with node add/delete/move/edit

**3.3 Multi-Select** (4-6 hours)
- [ ] Add Shift+Click multi-select
- [ ] Add box selection (drag on background)
- [ ] Visual feedback for selected nodes
- [ ] Group move for selected nodes
- [ ] Bulk delete for selected nodes
- [ ] Update inspector to show "Multiple nodes selected"

**3.4 Import JSON** (3-4 hours)
- [ ] Add "Import" button to TopNav
- [ ] Create file upload modal
- [ ] Parse and validate JSON
- [ ] Load nodes and edges into canvas
- [ ] Error handling for invalid JSON
- [ ] Success feedback

**3.5 Code Export View** (4-6 hours)
- [ ] Create `components/export/CodeExportModal.tsx`
- [ ] Add language toggle (TypeScript/Python)
- [ ] Generate code scaffold:
  - [ ] Import statements
  - [ ] Node definitions as functions
  - [ ] Workflow orchestration
  - [ ] Comments for each node
- [ ] Add syntax highlighting (use `react-syntax-highlighter`)
- [ ] Copy to clipboard button
- [ ] Download as `.ts` or `.py` file

**Week 3 Deliverables:**
- ✅ Preview drawer with simulation
- ✅ Undo/Redo working
- ✅ Multi-select implemented
- ✅ Import/Export complete
- 📝 `CHANGELOG_WEEK3.md`

---

## Phase 4: Quality & Testing (Week 4)

### Branch: `FEAT/testing-polish`

#### Goals
- Complete Storybook coverage
- Add visual regression tests
- Accessibility improvements
- Performance optimizations
- Documentation updates

#### Tasks

**4.1 Storybook Stories** (8-10 hours)
- [ ] Complete stories for all UI components
- [ ] Add interaction testing with `@storybook/test`
- [ ] Add accessibility checks with `@storybook/addon-a11y`
- [ ] Organize into categories
- [ ] Add documentation pages

**4.2 Visual Regression Tests** (8-10 hours)
- [ ] Install Playwright: `npm install -D @playwright/test`
- [ ] Create `e2e/` directory
- [ ] Write tests:
  - [ ] Canvas: Drag node from toolbox
  - [ ] Canvas: Connect two nodes
  - [ ] Canvas: Select node and edit in inspector
  - [ ] Templates: Load template
  - [ ] Export: Download JSON
  - [ ] Preview: Run simulation
- [ ] Set up visual snapshots
- [ ] Add to CI/CD (GitHub Actions)

**4.3 Accessibility Improvements** (6-8 hours)
- [ ] Keyboard navigation for canvas:
  - [ ] Arrow keys to move selected node
  - [ ] Tab to cycle through nodes
  - [ ] Enter to open inspector
- [ ] Add ARIA labels to all form fields
- [ ] Add focus indicators:
  - [ ] Nodes: visible border on focus
  - [ ] Buttons: ring on focus
- [ ] Test with screen reader (NVDA/JAWS)
- [ ] Fix color contrast issues
- [ ] Add skip navigation links

**4.4 Performance Optimizations** (4-6 hours)
- [ ] Add `React.memo` to node components
- [ ] Memoize expensive computations in store
- [ ] Conditionally disable edge animations (>50 edges)
- [ ] Lazy load inspector components
- [ ] Optimize re-renders in inspector
- [ ] Test with 100+ node workflow

**4.5 Documentation** (4-6 hours)
- [ ] Update README.md with:
  - [ ] New features list
  - [ ] Screenshots/GIFs
  - [ ] Testing instructions
- [ ] Update USAGE.md with:
  - [ ] All new node types
  - [ ] Inspector field reference
  - [ ] Preview usage
  - [ ] Keyboard shortcuts
- [ ] Create CONTRIBUTING.md
- [ ] Create ARCHITECTURE.md
- [ ] Create API_REFERENCE.md (for stores/utils)

**4.6 Final QA & Bug Fixes** (8-10 hours)
- [ ] Cross-browser testing (Chrome, Firefox, Safari, Edge)
- [ ] Responsive design fixes (if needed)
- [ ] Fix any reported bugs
- [ ] Edge case handling
- [ ] Error boundary implementation
- [ ] Loading states for all async operations

**Week 4 Deliverables:**
- ✅ Full Storybook coverage
- ✅ E2E tests passing
- ✅ WCAG 2.1 AA compliance
- ✅ Performance optimized
- ✅ Documentation complete
- 📝 `CHANGELOG_WEEK4.md`
- 📝 `CHANGELOG_UI.md` (comprehensive)

---

## Branch Strategy

### Feature Branches
- `FEAT/foundation-refactor` (Week 1)
- `FEAT/inspector-overhaul` (Week 2)
- `FEAT/advanced-interactions` (Week 3)
- `FEAT/testing-polish` (Week 4)

### Hotfix Branches
- `FIX/canvas-polish`
- `FIX/inspector-binding`

### Branch Naming Convention
- Features: `FEAT/descriptive-name`
- Fixes: `FIX/issue-description`
- Refactor: `REFACTOR/component-name`
- Docs: `DOCS/section-name`

### Merge Strategy
- Each phase branch merges to `main` after completion
- Small PRs (<500 LOC) preferred
- Each PR requires:
  - Description of changes
  - Screenshots (UI changes)
  - Testing notes
  - Checklist of completed tasks

---

## Definition of Done (Per Feature)

- [ ] Code implemented and working
- [ ] TypeScript types defined
- [ ] No linter errors
- [ ] Storybook story created
- [ ] Unit tests written (if applicable)
- [ ] Visual test updated
- [ ] Accessibility checked
- [ ] Documentation updated
- [ ] PR reviewed and approved
- [ ] Branch merged to main

---

## Risk Management

| Risk | Impact | Mitigation |
|------|--------|------------|
| Preview simulation too complex | HIGH | Start with simple traversal, mock responses |
| Inspector becomes >800 LOC | MEDIUM | Strict modularization, per-node components |
| Performance issues with large graphs | MEDIUM | Implement virtualization, conditional animations |
| Storybook config issues with Next.js 15 | LOW | Use latest Storybook version, check compatibility |
| Design token inconsistencies | LOW | Single source of truth in `tokens.ts` |

---

## Success Metrics

- [ ] All 16 node types implemented
- [ ] All node properties match documentation
- [ ] Preview simulation working
- [ ] Undo/Redo functional
- [ ] Export/Import working
- [ ] 100% Storybook coverage for UI components
- [ ] E2E tests passing
- [ ] WCAG 2.1 AA compliance
- [ ] No files >800 LOC
- [ ] Documentation complete

---

## Post-Launch Enhancements (Future)

- [ ] Real-time collaboration (CRDT-based)
- [ ] Workflow versioning UI
- [ ] Custom node plugin system
- [ ] Backend integration (save to DB)
- [ ] Analytics dashboard
- [ ] Workflow sharing/publishing
- [ ] Mobile-responsive version
- [ ] Dark mode toggle

---

**Roadmap Complete**  
_Begin Phase 1 implementation_
