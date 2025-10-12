# Agent Builder

A production-ready, visual workflow builder for creating AI agent workflows using a drag-and-drop interface. Built with Next.js, React Flow, and Framer Motion.

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)
![React Flow](https://img.shields.io/badge/React_Flow-11-purple?style=flat-square)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38bdf8?style=flat-square&logo=tailwind-css)

## ✨ Features

- 🎨 **Drag & Drop Canvas** - Intuitive node-based workflow builder
- 🤖 **16 Node Types** - Agents, guardrails, control flow, state management, and more
- 🎛️ **Dynamic Inspector Panel** - Edit node properties with type-specific forms
- 📋 **Pre-built Templates** - Customer service, simple agent, and blank canvas templates
- 🔄 **Undo/Redo** - Full history management with keyboard shortcuts
- 💾 **Export/Import** - Save and load workflows as JSON
- 🎬 **Preview Mode** - Simulate workflow execution with step-by-step visualization
- ⌨️ **Keyboard Shortcuts** - Productive editing with standard shortcuts
- 🛡️ **Error Boundaries** - Graceful error handling for production use
- 📱 **Responsive Design** - Works on common screen sizes

## 🚀 Quick Start

### Prerequisites

- Node.js 18 or later
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/Crisiswastaken/Agent-Builder
cd agent-builder

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
# Create optimized production build
npm run build

# Start production server
npm start
```

## 📖 Usage Guide

### Creating Your First Workflow

1. **Start with a Template** (Recommended)
   - Click "Templates" in the top navigation
   - Choose "Customer Service" for a complete example
   - Or select "Blank Canvas" to start from scratch

2. **Add Nodes**
   - Browse the left toolbox for available node types
   - Use the search bar to find specific nodes
   - Drag a node from the toolbox onto the canvas
   - Click to select and edit in the right inspector panel

3. **Connect Nodes**
   - Drag from a node's output handle (right side)
   - Drop on another node's input handle (left side)
   - Different node types have specialized connection types

4. **Configure Nodes**
   - Select any node to open the inspector panel
   - Fill in required fields (marked with *)
   - Expand collapsible sections for advanced options

5. **Test Your Workflow**
   - Click "Preview" to open the simulation drawer
   - Type a message to simulate workflow execution
   - Watch as each node processes step-by-step

6. **Export Your Work**
   - Click "Publish" to download as JSON
   - Or use **Ctrl/Cmd + S** keyboard shortcut
   - Import later by loading the saved JSON file

### Keyboard Shortcuts

| Action | Shortcut |
|--------|----------|
| Undo | `Ctrl/Cmd + Z` |
| Redo | `Ctrl/Cmd + Shift + Z` or `Ctrl/Cmd + Y` |
| Delete Node | `Delete` or `Backspace` |
| Deselect | `Escape` |
| Export | `Ctrl/Cmd + S` |
| Multi-select | `Shift + Click` |

### Canvas Controls

- **Pan**: Click and drag the background
- **Zoom**: Scroll with mouse wheel or use zoom controls
- **Minimap**: Click to navigate large workflows
- **Snap to Grid**: Toggle in canvas controls for alignment

## 🎭 Node Types Reference

### Control Flow
- **Start** - Workflow entry point with input variables
- **End** - Workflow exit point with output configuration
- **If/Else** - Conditional branching with CEL expressions
- **While** - Loop control with conditions and iteration limits
- **User Approval** - Human-in-the-loop approval gates

### AI Agents
- **Agent** - Configurable AI agent with model, instructions, tools
- **Classification Agent** - Route requests to appropriate handlers
- **Return Agent** - Handle return/refund scenarios
- **Retention Agent** - Customer retention workflows
- **Information Agent** - Provide informational responses

### Tools & Integrations
- **File Search** - Vector store search with RAG
- **MCP** - Model Context Protocol server integration

### Data & State
- **State** - Store and retrieve workflow variables
- **Transform** - Reshape data with CEL expressions

### Safety
- **Guardrails** - PII detection, moderation, jailbreak protection, hallucination detection

### Utilities
- **Note** - Add documentation and comments to workflows

## 🏗️ Project Structure

```
agent-builder/
├── app/
│   ├── page.tsx              # Main application page
│   ├── layout.tsx            # Root layout with metadata
│   └── globals.css           # Global styles and Tailwind directives
├── components/
│   ├── Canvas.tsx            # React Flow canvas
│   ├── TopNav.tsx            # Top navigation bar
│   ├── Toolbox.tsx           # Left sidebar with node palette
│   ├── InspectorPanel.tsx    # Right sidebar (router)
│   ├── TemplatesModal.tsx    # Template selection modal
│   ├── PreviewDrawer.tsx     # Workflow simulation drawer
│   ├── KeyboardShortcuts.tsx # Global keyboard handlers
│   ├── ErrorBoundary.tsx     # Error boundaries
│   ├── inspector/            # Node-specific inspectors
│   │   ├── AgentInspector.tsx
│   │   ├── GuardrailInspector.tsx
│   │   ├── MCPInspector.tsx
│   │   ├── StartInspector.tsx
│   │   ├── EndInspector.tsx
│   │   └── AdditionalInspectors.tsx
│   ├── nodes/                # Custom node components
│   │   ├── BaseNode.tsx
│   │   └── CustomNodes.tsx
│   ├── edges/                # Custom edge components
│   │   └── CustomEdges.tsx
│   └── ui/                   # Reusable UI components
│       ├── Button.tsx
│       ├── TextField.tsx
│       ├── SelectField.tsx
│       ├── SliderField.tsx
│       ├── ToggleField.tsx
│       └── FieldGroup.tsx
├── store/
│   └── workflowStore.ts      # Zustand state management
├── lib/
│   ├── nodeDefinitions.ts    # Node type definitions
│   ├── templates.ts          # Pre-built workflow templates
│   ├── utils.ts              # Utility functions
│   ├── data/                 # Static data stores
│   │   ├── models.ts
│   │   ├── guardrails.ts
│   │   ├── mcpServers.ts
│   │   ├── outputFormats.ts
│   │   └── reasoningLevels.ts
│   └── design/
│       └── tokens.ts         # Design system tokens
└── types/
    └── nodes.ts              # TypeScript type definitions
```

## 🎨 Customization

### Adding New Node Types

1. **Define the node type** in `types/nodes.ts`:
```typescript
export enum NodeType {
  // ... existing types
  MY_NEW_NODE = 'myNewNode',
}
```

2. **Create node definition** in `lib/nodeDefinitions.ts`:
```typescript
export const nodeDefinitions: Record<NodeType, NodeDefinition> = {
  // ... existing definitions
  [NodeType.MY_NEW_NODE]: {
    type: NodeType.MY_NEW_NODE,
    label: 'My New Node',
    category: 'Custom',
    color: '#3b82f6',
    icon: 'Sparkles',
    description: 'Description of what this node does',
  },
};
```

3. **Create node component** in `components/nodes/CustomNodes.tsx`:
```typescript
export const MyNewNode = createCustomNode(NodeType.MY_NEW_NODE);
```

4. **Create inspector** in `components/inspector/`:
```typescript
export function MyNewNodeInspector({ nodeData, onUpdate }: InspectorProps) {
  return (
    <div className="space-y-4">
      {/* Your custom form fields */}
    </div>
  );
}
```

5. **Register in Canvas** in `components/Canvas.tsx`:
```typescript
const nodeTypes: NodeTypes = {
  // ... existing types
  [NodeType.MY_NEW_NODE]: MyNewNode,
};
```

### Modifying Templates

Edit `lib/templates.ts` to add or modify workflow templates:

```typescript
export const templates: Template[] = [
  // ... existing templates
  {
    id: 'my-template',
    name: 'My Template',
    description: 'Custom workflow template',
    category: 'Custom',
    nodes: [/* your nodes */],
    edges: [/* your edges */],
  },
];
```

### Styling with Design Tokens

All design tokens are centralized in `lib/design/tokens.ts`. Import and use them for consistent styling:

```typescript
import { colors, spacing, typography } from '@/lib/design/tokens';

// Use in components
<div style={{ color: colors.primary[500] }} />
```

## 🧪 Development

### Running Tests

```bash
# Coming soon: Unit and integration tests
npm run test
```

### Code Quality

```bash
# Lint code
npm run lint

# Type check
npx tsc --noEmit
```

### Component Structure Guidelines

- **Keep components under 800 lines** - Split large components into smaller, focused ones
- **Use TypeScript** - All components should be fully typed
- **Modular design** - Components should be reusable and composable
- **Error handling** - Use error boundaries for critical components
- **Accessibility** - Include ARIA labels and keyboard navigation

## 🔧 Tech Stack

| Technology | Purpose |
|------------|---------|
| [Next.js 15](https://nextjs.org/) | React framework with App Router |
| [TypeScript](https://www.typescriptlang.org/) | Type-safe development |
| [Tailwind CSS 4](https://tailwindcss.com/) | Utility-first styling |
| [React Flow](https://reactflow.dev/) | Node-based canvas library |
| [Framer Motion](https://www.framer.com/motion/) | Animation library |
| [Zustand](https://github.com/pmndrs/zustand) | Lightweight state management |
| [Lucide React](https://lucide.dev/) | Icon library |

## 📦 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Docker

```bash
# Build image
docker build -t agent-builder .

# Run container
docker run -p 3000:3000 agent-builder
```

### Static Export

```bash
# Update next.config.ts for static export
# Then build
npm run build

# Serve from 'out' directory
```

## 🤝 Contributing

This is a production-ready template. Feel free to:
- Fork and customize for your needs
- Submit pull requests for bug fixes
- Share improvements and extensions
- Use as a starting point for commercial projects

## 📄 License

MIT License - See [LICENSE](LICENSE) file for details

## 🙏 Acknowledgments

- Inspired by visual workflow builders and agent orchestration platforms
- Built with modern web technologies and best practices
- Designed for developer productivity and extensibility

---

**Ready to build agent workflows?** Get started in minutes! 🚀
