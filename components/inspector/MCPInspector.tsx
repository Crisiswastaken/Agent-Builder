/**
 * MCP Inspector Component
 * Inspector for MCP (Model Context Protocol) server nodes
 */

'use client';

import React, { useState } from 'react';
import { Plus, X, ExternalLink } from 'lucide-react';
import { TextField, TextAreaField } from '../ui/TextField';
import { SelectField } from '../ui/SelectField';
import { FieldGroup } from '../ui/FieldGroup';
import { Button } from '../ui/Button';
import {
  MCPAuthType,
  openAIMCPServers,
  thirdPartyMCPServers,
  type CustomMCPServer,
} from '@/lib/data/mcpServers';
import { cn } from '@/lib/utils';

interface MCPInspectorProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  nodeData: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onUpdate: (field: string, value: any) => void;
}

export function MCPInspector({ nodeData, onUpdate }: MCPInspectorProps) {
  const [showAddServer, setShowAddServer] = useState(false);
  const [customServer, setCustomServer] = useState<Partial<CustomMCPServer>>({
    authType: MCPAuthType.API_KEY,
  });

  const selectedServers: string[] = nodeData.selectedServers || [];
  const customServers: CustomMCPServer[] = nodeData.customServers || [];

  const togglePrebuiltServer = (serverId: string) => {
    const updated = selectedServers.includes(serverId)
      ? selectedServers.filter((id) => id !== serverId)
      : [...selectedServers, serverId];
    onUpdate('selectedServers', updated);
  };

  const addCustomServer = () => {
    if (!customServer.name || !customServer.url) {
      alert('Please fill in required fields');
      return;
    }

    const updated = [...customServers, customServer as CustomMCPServer];
    onUpdate('customServers', updated);
    setCustomServer({ authType: MCPAuthType.API_KEY });
    setShowAddServer(false);
  };

  const removeCustomServer = (index: number) => {
    const updated = [...customServers];
    updated.splice(index, 1);
    onUpdate('customServers', updated);
  };

  return (
    <div className="space-y-4">
      {/* Basic Fields */}
      <TextField
        label="Name"
        value={nodeData.label || 'MCP Server'}
        onChange={(value) => onUpdate('label', value)}
        placeholder="e.g., Rube MCP"
        required
      />

      <TextAreaField
        label="Description"
        value={nodeData.description || ''}
        onChange={(value) => onUpdate('description', value)}
        placeholder="What this MCP server does..."
        rows={2}
      />

      {/* Pre-built OpenAI MCP Servers */}
      <FieldGroup title="OpenAI MCP Servers">
        <div className="space-y-2">
          {openAIMCPServers.map((server) => (
            <label
              key={server.id}
              className={cn(
                'flex items-start gap-3 p-3 rounded-lg border-2 cursor-pointer transition-all',
                selectedServers.includes(server.id)
                  ? 'border-purple-500 bg-purple-50'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              )}
            >
              <input
                type="checkbox"
                checked={selectedServers.includes(server.id)}
                onChange={() => togglePrebuiltServer(server.id)}
                className="mt-1"
              />
              <div className="flex-1">
                <div className="text-sm font-medium text-gray-900">{server.name}</div>
                <div className="text-xs text-gray-500 mt-0.5">{server.description}</div>
              </div>
            </label>
          ))}
        </div>
      </FieldGroup>

      {/* Third-Party MCP Servers */}
      <FieldGroup title="Third-Party Servers">
        <div className="space-y-2">
          {thirdPartyMCPServers.map((server) => (
            <label
              key={server.id}
              className={cn(
                'flex items-start gap-3 p-3 rounded-lg border-2 cursor-pointer transition-all',
                selectedServers.includes(server.id)
                  ? 'border-purple-500 bg-purple-50'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              )}
            >
              <input
                type="checkbox"
                checked={selectedServers.includes(server.id)}
                onChange={() => togglePrebuiltServer(server.id)}
                className="mt-1"
              />
              <div className="flex-1">
                <div className="text-sm font-medium text-gray-900 flex items-center gap-2">
                  {server.name}
                  <ExternalLink className="w-3 h-3 text-gray-400" />
                </div>
                <div className="text-xs text-gray-500 mt-0.5">{server.description}</div>
              </div>
            </label>
          ))}
        </div>
      </FieldGroup>

      {/* Custom Servers */}
      <FieldGroup title="Custom Servers">
        <div className="space-y-2">
          {customServers.map((server, index) => (
            <div
              key={index}
              className="flex items-start gap-2 p-3 bg-blue-50 border border-blue-200 rounded-lg"
            >
              <div className="flex-1">
                <div className="text-sm font-medium text-gray-900">{server.name}</div>
                <div className="text-xs text-gray-600 mt-0.5">{server.url}</div>
                <div className="text-xs text-gray-500 mt-1">
                  Auth: {server.authType === MCPAuthType.NONE ? 'None' : server.authType === MCPAuthType.API_KEY ? 'API Key' : 'Custom Headers'}
                </div>
              </div>
              <button
                onClick={() => removeCustomServer(index)}
                className="p-1 hover:bg-red-100 rounded text-red-500 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}

          {!showAddServer ? (
            <Button
              variant="secondary"
              size="sm"
              icon={<Plus className="w-4 h-4" />}
              onClick={() => setShowAddServer(true)}
              className="w-full"
            >
              Add Custom Server
            </Button>
          ) : (
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-3">
              <TextField
                label="Server Name"
                value={customServer.name || ''}
                onChange={(value) => setCustomServer({ ...customServer, name: value })}
                placeholder="e.g., My Custom MCP"
                required
              />

              <TextField
                label="Server URL"
                value={customServer.url || ''}
                onChange={(value) => setCustomServer({ ...customServer, url: value })}
                placeholder="https://api.example.com/mcp"
                required
              />

              <SelectField
                label="Authentication"
                value={customServer.authType || MCPAuthType.API_KEY}
                onChange={(value) =>
                  setCustomServer({ ...customServer, authType: value as MCPAuthType })
                }
                options={[
                  { value: MCPAuthType.NONE, label: 'No Authentication' },
                  { value: MCPAuthType.API_KEY, label: 'API Key / Auth Token' },
                  { value: MCPAuthType.CUSTOM_HEADERS, label: 'Custom Headers' },
                ]}
              />

              {customServer.authType === MCPAuthType.API_KEY && (
                <TextField
                  label="API Key / Auth Token"
                  value={customServer.apiKey || ''}
                  onChange={(value) => setCustomServer({ ...customServer, apiKey: value })}
                  placeholder="sk_..."
                />
              )}

              <TextAreaField
                label="Description"
                value={customServer.description || ''}
                onChange={(value) => setCustomServer({ ...customServer, description: value })}
                placeholder="What this server provides..."
                rows={2}
              />

              <div className="flex gap-2">
                <Button variant="primary" size="sm" onClick={addCustomServer} className="flex-1">
                  Add Server
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setShowAddServer(false);
                    setCustomServer({ authType: MCPAuthType.API_KEY });
                  }}
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </div>
      </FieldGroup>

      {/* Summary */}
      <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
        <div className="text-xs font-medium text-gray-900 mb-1">
          {selectedServers.length + customServers.length} Servers Configured
        </div>
        <div className="text-xs text-gray-600">
          {selectedServers.length} pre-built, {customServers.length} custom
        </div>
      </div>
    </div>
  );
}
