# OpenAI Agent Builder - Frontend Replica

A pixel-perfect, frontend-only replica of OpenAI's Agent Builder UI built with Next.js, React Flow, and Framer Motion.

![Agent Builder](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)
![React Flow](https://img.shields.io/badge/React_Flow-11-purple?style=flat-square)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.0-38bdf8?style=flat-square&logo=tailwind-css)

## 🎯 Overview

This project is a complete frontend implementation of OpenAI's Agent Builder interface, designed to create visual agentic workflows using a drag-and-drop node-based canvas. It replicates the design language, interactions, and workflow capabilities shown in OpenAI's official Agent Builder.

### Key Features

✅ **Visual Workflow Canvas** - Pan, zoom, and navigate workflows with ease  
✅ **Drag & Drop Interface** - Intuitive node placement from toolbox to canvas  
✅ **Custom Node Types** - 13 different node types including Agents, Guardrails, Tools, and Control Flow  
✅ **Dynamic Inspector Panel** - Edit node properties with type-specific forms  
✅ **Template Workflows** - Pre-built templates for common use cases  
✅ **Smooth Animations** - Micro-interactions powered by Framer Motion  
✅ **Export/Import** - Save workflows as JSON for future backend integration  
✅ **Pixel-Perfect Design** - Matches OpenAI's design language with precision  

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Run the development server**
   ```bash
   npm run dev
   ```

3. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Canvas/Nodes**: [React Flow](https://reactflow.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Icons**: [Lucide React](https://lucide.dev/)

## 📁 Project Structure

```
agent-builder/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Main application page
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── TopNav.tsx         # Top navigation bar
│   ├── Toolbox.tsx        # Left sidebar with node palette
│   ├── Canvas.tsx         # React Flow canvas
│   ├── InspectorPanel.tsx # Right sidebar for node editing
│   ├── TemplatesModal.tsx # Templates selection modal
│   └── nodes/            # Custom node components
│       ├── BaseNode.tsx
│       └── CustomNodes.tsx
├── store/                 # Zustand state management
│   └── workflowStore.ts
├── types/                 # TypeScript type definitions
│   └── nodes.ts
├── lib/                   # Utilities and helpers
│   ├── nodeDefinitions.ts
│   ├── templates.ts
│   └── utils.ts
└── public/                # Static assets
```

## 🎭 Node Types

The builder includes 13 different node types:

### Control Flow
- **Start** - Entry point of the workflow
- **End** - Exit point of the workflow
- **If/Else** - Conditional branching logic
- **User Approval** - Require human approval

### Agents
- **Agent** - Generic AI agent node
- **Classification Agent** - Route requests to appropriate handlers
- **Return Agent** - Handle return/refund scenarios
- **Retention Agent** - Handle customer retention
- **Information Agent** - Provide information responses

### Tools
- **File Search** - Search through document repositories
- **MCP** - Model Context Protocol integration

### Safety
- **Guardrails** - Safety checks (Jailbreak, Hallucination, PII)

### Other
- **Note** - Add documentation to workflows

## 🔧 Core Features

### 1. Drag and Drop
- Drag node types from the left toolbox
- Drop them onto the canvas to create instances
- Connect nodes by dragging from output to input handles

### 2. Node Editing
- Click any node to select it
- Edit properties in the right inspector panel
- Changes update in real-time

### 3. Canvas Controls
- **Pan**: Click and drag the canvas background
- **Zoom**: Scroll or use the zoom controls
- **Minimap**: Navigate large workflows easily

### 4. Templates
- Click "Templates" in the top nav
- Choose from pre-built workflows:
  - **Customer Service** - Multi-agent support workflow
  - **Simple Agent** - Basic agent template
  - **Blank Canvas** - Start from scratch

### 5. Export
- Click "Publish" to export workflow as JSON
- Compatible structure for future backend integration

## 🎨 Design Language

The UI follows OpenAI's design principles:

- **Colors**: 
  - Purple/Indigo (`#8b5cf6`) for agents
  - Yellow (`#fbbf24`) for tools and conditionals
  - Green (`#10b981`) for start nodes
  - Red (`#ef4444`) for end nodes

- **Typography**: System fonts with clear hierarchy
- **Spacing**: Consistent padding and margins
- **Shadows**: Subtle elevation for depth
- **Rounded Corners**: 2xl radius for cards and nodes
- **Animations**: Smooth transitions for all interactions

## 🔮 Future Enhancements

This is a **frontend-only** implementation. Potential backend integrations:

- [ ] Connect to OpenAI API for real agent execution
- [ ] Save workflows to database
- [ ] Real-time collaboration
- [ ] Workflow versioning
- [ ] Analytics and monitoring
- [ ] Custom node types via plugins
- [ ] Workflow testing and debugging
- [ ] Integration with ChatKit for UI deployment

## 📚 References

- [OpenAI Agent Builder Demo](https://www.youtube.com/watch?v=44eFf-tRiSg)
- [OpenAI AgentKit Documentation](https://openai.com/index/introducing-agentkit/)
- [Introduction to Agent Builder](https://uxplanet.org/introduction-to-openai-agent-builder-93d74f662f3a)

## 📄 License

MIT License - feel free to use this project for learning or building your own agent platforms.

## 🙏 Acknowledgments

- OpenAI for the original Agent Builder design
- React Flow team for the excellent workflow library
- Framer for the animation library

---

**Note**: This is an educational/demonstration project and is not affiliated with or endorsed by OpenAI.

