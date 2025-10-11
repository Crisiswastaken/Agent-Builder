# Agent Builder - User Guide

## Quick Start

1. **Launch the application**
   - The app opens with a blank canvas ready for building workflows

2. **Load a template** (Recommended for first-time users)
   - Click **"Templates"** in the top navigation bar
   - Select **"Customer Service"** to see a complete multi-agent workflow
   - Or choose **"Simple Agent"** for a basic example

## Building Your Workflow

### Adding Nodes

1. **From the Toolbox** (Left Sidebar)
   - Browse available node types
   - Use the search bar to find specific nodes
   - **Drag** a node type from the toolbox
   - **Drop** it onto the canvas

### Node Types Reference

| Category | Node Type | Purpose |
|----------|-----------|---------|
| **Control** | Start | Entry point of your workflow |
| | End | Exit point of your workflow |
| | If/Else | Conditional branching logic |
| | User Approval | Require human intervention |
| **Agents** | Agent | Generic AI agent |
| | Classification | Route requests by type |
| | Return Agent | Handle returns/refunds |
| | Retention Agent | Handle customer retention |
| | Information Agent | Provide information |
| **Tools** | File Search | Search document repositories |
| | MCP | Model Context Protocol integration |
| **Safety** | Guardrails | Safety checks (Jailbreak, PII, etc.) |
| **Other** | Note | Add documentation |

### Connecting Nodes

1. **Create connections**
   - Hover over a node's **right edge** (source handle)
   - **Click and drag** to another node's **left edge** (target handle)
   - Release to create the connection

2. **Delete connections**
   - Click on an edge to select it
   - Press **Delete** or **Backspace**

### Editing Node Properties

1. **Select a node**
   - Click on any node in the canvas
   - The Inspector Panel opens on the right

2. **Edit properties**
   - **Label**: Change the node's display name
   - **Description**: Add additional context
   - **Type-specific settings**:
     - **Agents**: Model selection, system prompt, temperature
     - **Guardrails**: Type (Jailbreak, Hallucination, PII), action
     - **If/Else**: Condition expression
     - **File Search**: Max results

3. **Close inspector**
   - Click the **X** button
   - Or press **Escape**

## Canvas Navigation

### Pan (Move Around)
- **Click and drag** on the canvas background
- Use the **MiniMap** (bottom right) for quick navigation

### Zoom
- **Scroll wheel** to zoom in/out
- Use **zoom controls** (bottom left)
- **+** to zoom in
- **-** to zoom out
- **⊙** to fit all nodes in view

### MiniMap
- Located in the **bottom right corner**
- Shows a bird's-eye view of your entire workflow
- Click and drag the viewport rectangle to navigate

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| **Delete** / **Backspace** | Delete selected node |
| **Escape** | Deselect node |
| **Ctrl/Cmd + S** | Export workflow (console) |

## Managing Workflows

### Export Workflow

1. Click **"Publish"** in the top navigation
2. A JSON file downloads automatically (`workflow.json`)
3. This file contains all nodes and connections
4. Can be used for backend integration later

### Templates

**Customer Service Template** includes:
- Start node
- Jailbreak guardrail
- Classification agent
- If/Else conditional routing
- Three specialized agents (Return, Retention, Information)
- Hallucination guardrail
- End node

**Simple Agent Template** includes:
- Start → Agent → End
- Perfect for basic workflows

## Tips & Best Practices

### Workflow Design
- ✅ Always start with a **Start** node
- ✅ Always end with an **End** node
- ✅ Use **Classification** agents to route different request types
- ✅ Add **Guardrails** before and after critical agents
- ✅ Keep workflows readable by organizing nodes left-to-right

### Node Organization
- Group related nodes together
- Use consistent spacing
- Add **Note** nodes for documentation
- Label nodes clearly for team collaboration

### Testing Flows
- Start with simple linear flows
- Add complexity gradually
- Use templates as starting points
- Export regularly to save progress

## Example Workflows

### Basic Support Agent
```
Start → Agent → End
```

### Classified Support
```
Start → Classification → If/Else → [Return Agent, Info Agent] → End
```

### Secure Multi-Agent
```
Start → Jailbreak Guard → Classification → Agents → Hallucination Guard → End
```

## Troubleshooting

### Node won't connect
- Ensure you're dragging from **right handle** (source) to **left handle** (target)
- Some nodes (Start) only have source handles
- Some nodes (End) only have target handles

### Inspector not showing
- Click directly on a node (not the background)
- Make sure the node is selected (purple border)

### Can't drag nodes
- Make sure you're clicking and holding on the node
- Check that you're not accidentally selecting text

### Changes not saving
- Changes are stored in memory only
- Click **"Publish"** to export your workflow
- Future versions will include auto-save

## Next Steps

1. **Experiment** with different node combinations
2. **Build** a workflow for your use case
3. **Export** your workflow for backend integration
4. **Share** your workflow JSON with your team

---

For questions or issues, refer to the main README.md file or check the React Flow documentation for advanced canvas interactions.
