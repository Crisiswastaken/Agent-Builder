/**
 * Output Format Definitions
 * Available output formats for Agent nodes
 */

export enum OutputFormat {
  TEXT = 'text',
  JSON = 'json',
  WIDGETS = 'widgets',
}

export interface OutputFormatDefinition {
  id: OutputFormat;
  name: string;
  description: string;
  icon: string;
}

export const outputFormats: OutputFormatDefinition[] = [
  {
    id: OutputFormat.TEXT,
    name: 'Text',
    description: 'Plain text response',
    icon: 'FileText',
  },
  {
    id: OutputFormat.JSON,
    name: 'JSON',
    description: 'Structured JSON object',
    icon: 'Braces',
  },
  {
    id: OutputFormat.WIDGETS,
    name: 'Widgets',
    description: 'Interactive UI components',
    icon: 'Layout',
  },
];

export const getOutputFormatById = (id: OutputFormat): OutputFormatDefinition | undefined => {
  return outputFormats.find((format) => format.id === id);
};
