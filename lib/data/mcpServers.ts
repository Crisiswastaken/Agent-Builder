/**
 * MCP Server Definitions
 * Pre-built and configurable MCP (Model Context Protocol) servers
 */

export enum MCPAuthType {
  NONE = 'none',
  API_KEY = 'api_key',
  CUSTOM_HEADERS = 'custom_headers',
}

export interface MCPServer {
  id: string;
  name: string;
  url: string;
  description: string;
  provider: 'openai' | 'third-party' | 'custom';
  authType: MCPAuthType;
  icon?: string;
  category: 'productivity' | 'communication' | 'data' | 'development' | 'other';
}

/**
 * Pre-built MCP servers maintained by OpenAI
 */
export const openAIMCPServers: MCPServer[] = [
  {
    id: 'mcp-gmail',
    name: 'Gmail',
    url: 'https://mcp.openai.com/gmail',
    description: 'Send and manage Gmail messages',
    provider: 'openai',
    authType: MCPAuthType.API_KEY,
    icon: 'Mail',
    category: 'communication',
  },
  {
    id: 'mcp-google-drive',
    name: 'Google Drive',
    url: 'https://mcp.openai.com/drive',
    description: 'Access and manage files in Google Drive',
    provider: 'openai',
    authType: MCPAuthType.API_KEY,
    icon: 'HardDrive',
    category: 'productivity',
  },
  {
    id: 'mcp-outlook',
    name: 'Outlook',
    url: 'https://mcp.openai.com/outlook',
    description: 'Send and manage Outlook emails',
    provider: 'openai',
    authType: MCPAuthType.API_KEY,
    icon: 'Mail',
    category: 'communication',
  },
  {
    id: 'mcp-sharepoint',
    name: 'SharePoint',
    url: 'https://mcp.openai.com/sharepoint',
    description: 'Access SharePoint documents and lists',
    provider: 'openai',
    authType: MCPAuthType.API_KEY,
    icon: 'FolderOpen',
    category: 'productivity',
  },
  {
    id: 'mcp-teams',
    name: 'Microsoft Teams',
    url: 'https://mcp.openai.com/teams',
    description: 'Send messages and notifications in Teams',
    provider: 'openai',
    authType: MCPAuthType.API_KEY,
    icon: 'MessageSquare',
    category: 'communication',
  },
  {
    id: 'mcp-slack',
    name: 'Slack',
    url: 'https://mcp.openai.com/slack',
    description: 'Send messages and interact with Slack',
    provider: 'openai',
    authType: MCPAuthType.API_KEY,
    icon: 'Hash',
    category: 'communication',
  },
  {
    id: 'mcp-github',
    name: 'GitHub',
    url: 'https://mcp.openai.com/github',
    description: 'Interact with GitHub repositories and issues',
    provider: 'openai',
    authType: MCPAuthType.API_KEY,
    icon: 'Github',
    category: 'development',
  },
];

/**
 * Third-party MCP server examples
 */
export const thirdPartyMCPServers: MCPServer[] = [
  {
    id: 'mcp-rube',
    name: 'Rube MCP',
    url: 'https://rube.app/mcp',
    description: 'Universal MCP router for 500+ applications',
    provider: 'third-party',
    authType: MCPAuthType.API_KEY,
    icon: 'Plug',
    category: 'other',
  },
  {
    id: 'mcp-composio',
    name: 'Composio MCP',
    url: 'https://api.composio.dev/mcp',
    description: 'MCP integration for Composio tools',
    provider: 'third-party',
    authType: MCPAuthType.API_KEY,
    icon: 'Boxes',
    category: 'other',
  },
];

export interface CustomMCPServer extends Omit<MCPServer, 'id' | 'provider'> {
  apiKey?: string;
  customHeaders?: Record<string, string>;
}

export const getMCPServerById = (id: string): MCPServer | undefined => {
  return [...openAIMCPServers, ...thirdPartyMCPServers].find(
    (server) => server.id === id
  );
};

export const getMCPServersByCategory = (category: string): MCPServer[] => {
  return [...openAIMCPServers, ...thirdPartyMCPServers].filter(
    (server) => server.category === category
  );
};

export const createCustomMCPServer = (
  config: CustomMCPServer
): MCPServer & { apiKey?: string; customHeaders?: Record<string, string> } => {
  return {
    ...config,
    id: `custom-${Date.now()}`,
    provider: 'custom',
  };
};
