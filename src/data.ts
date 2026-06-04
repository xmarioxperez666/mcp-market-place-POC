import {
  LOGO_ZOOM, LOGO_JIRA, LOGO_CONFLUENCE, LOGO_SLACK,
  LOGO_GITHUB, LOGO_FIGMA, LOGO_TEAMS, LOGO_MIRO, LOGO_M365,
} from './assets';

export type AccessState = 'open' | 'restricted' | 'pending' | 'connected';

export interface Connector {
  id:          string;
  name:        string;
  category:    string;
  description: string;
  logo:        string;
  surfaces:    string[];
  readTools:   string[];
  writeTools:  string[];
  installs:    number;
  updatedAgo:  string;
  publisher:   string;
  dataClass:   string;
  auth:        string;
  environments:string;
  connectorUrl:string;
  access:      AccessState;
  locked?:     boolean;
}

export const CONNECTORS: Connector[] = [
  {
    id: 'zoom',
    name: 'Zoom MCP Connector',
    category: 'Communication & Messaging',
    description: 'Manage Zoom meetings, recordings, and webinars across all WBD AI surfaces.',
    logo: LOGO_ZOOM,
    surfaces: ['claude'],
    readTools: ['list_meetings', 'get_meeting_details', 'search_recordings', 'list_webinars'],
    writeTools: ['create_meeting', 'update_meeting', 'delete_meeting'],
    installs: 548,
    updatedAgo: '3 days ago',
    publisher: 'Collaboration Platform Team',
    dataClass: 'Internal',
    auth: 'OAuth 2.0',
    environments: 'Staging, Production',
    connectorUrl: 'https://mcp.wbd.com/zoom',
    access: 'open',
  },
  {
    id: 'jira',
    name: 'Jira',
    category: 'Project & Task Management',
    description: 'Search issues, manage sprints, and update workflows across all WBD orgs.',
    logo: LOGO_JIRA,
    surfaces: ['claude', 'm365', 'cursor'],
    readTools: ['jira_search', 'jira_get_issue', 'jira_list_sprints'],
    writeTools: ['jira_create_issue', 'jira_update_issue'],
    installs: 548,
    updatedAgo: '1 week ago',
    publisher: 'Engineering Productivity Team',
    dataClass: 'Internal',
    auth: 'OAuth 2.0',
    environments: 'Production',
    connectorUrl: 'https://mcp.wbd.com/jira',
    access: 'open',
  },
  {
    id: 'confluence',
    name: 'Confluence',
    category: 'Project & Task Management',
    description: 'Search, read, and update Confluence pages and spaces across WBD.',
    logo: LOGO_CONFLUENCE,
    surfaces: ['claude', 'm365'],
    readTools: ['confluence_search', 'confluence_get_page', 'confluence_list_spaces'],
    writeTools: ['confluence_create_page', 'confluence_update_page'],
    installs: 548,
    updatedAgo: '2 weeks ago',
    publisher: 'Engineering Productivity Team',
    dataClass: 'Internal',
    auth: 'OAuth 2.0',
    environments: 'Production',
    connectorUrl: 'https://mcp.wbd.com/confluence',
    access: 'open',
  },
  {
    id: 'slack',
    name: 'Slack',
    category: 'Communication & Messaging',
    description: 'Send messages, search channels, and manage workflows across teams.',
    logo: LOGO_SLACK,
    surfaces: ['m365'],
    readTools: ['slack_search', 'slack_list_channels', 'slack_read_messages'],
    writeTools: ['slack_send_message', 'slack_create_channel'],
    installs: 548,
    updatedAgo: '4 days ago',
    publisher: 'Collaboration Platform Team',
    dataClass: 'Internal',
    auth: 'OAuth 2.0',
    environments: 'Production',
    connectorUrl: 'https://mcp.wbd.com/slack',
    access: 'open',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Development & Engineering',
    description: 'Browse repositories, manage pull requests, and review code across orgs.',
    logo: LOGO_GITHUB,
    surfaces: ['claude', 'cursor'],
    readTools: ['github_search', 'github_get_pr', 'github_list_repos'],
    writeTools: ['github_create_pr', 'github_create_issue'],
    installs: 548,
    updatedAgo: '5 days ago',
    publisher: 'Developer Experience Team',
    dataClass: 'Internal',
    auth: 'OAuth 2.0',
    environments: 'Production',
    connectorUrl: 'https://mcp.wbd.com/github',
    access: 'open',
  },
  {
    id: 'figma',
    name: 'Figma',
    category: 'Development & Engineering',
    description: 'Read design files, sync components, and bridge design ↔ code.',
    logo: LOGO_FIGMA,
    surfaces: ['claude', 'cursor'],
    readTools: ['figma_get_file', 'figma_list_components', 'figma_get_screenshot'],
    writeTools: ['figma_update_component', 'figma_publish_styles'],
    installs: 548,
    updatedAgo: '1 week ago',
    publisher: 'Design Systems Team',
    dataClass: 'Internal',
    auth: 'OAuth 2.0',
    environments: 'Production',
    connectorUrl: 'https://mcp.wbd.com/figma',
    access: 'open',
  },
  {
    id: 'microsoft-teams',
    name: 'Microsoft Teams',
    category: 'Communication & Messaging',
    description: 'Communicate, meet, and collaborate with teams through chat, calls, and shared workspaces.',
    logo: LOGO_TEAMS,
    surfaces: ['claude', 'copilot', 'm365'],
    readTools: ['teams_get_messages', 'teams_get_channels', 'teams_get_team_members', 'teams_search_messages'],
    writeTools: ['teams_send_message', 'teams_create_meeting', 'teams_create_channel'],
    installs: 548,
    updatedAgo: '8 days ago',
    publisher: 'Collaboration Platform Team',
    dataClass: 'Confidential · Tier 2',
    auth: 'OAuth 2.0 + SSO',
    environments: 'Production',
    connectorUrl: 'https://mcp.wbd.com/microsoft-teams',
    access: 'restricted',
    locked: true,
  },
  {
    id: 'miro',
    name: 'Miro',
    category: 'Development & Engineering',
    description: 'Collaborate visually using shared boards to plan, ideate, and map workflows.',
    logo: LOGO_MIRO,
    surfaces: ['claude', 'cursor'],
    readTools: ['miro_get_board', 'miro_list_cards'],
    writeTools: ['miro_create_board', 'miro_add_sticky_notes'],
    installs: 548,
    updatedAgo: '2 weeks ago',
    publisher: 'Developer Experience Team',
    dataClass: 'Internal',
    auth: 'OAuth 2.0',
    environments: 'Production',
    connectorUrl: 'https://mcp.wbd.com/miro',
    access: 'open',
    locked: true,
  },
  {
    id: 'microsoft-365',
    name: 'Microsoft 365',
    category: 'Productivity & Office',
    description: 'Access, create, and collaborate across documents, emails, and meetings in a unified workspace.',
    logo: LOGO_M365,
    surfaces: ['claude', 'copilot', 'm365', 'gemini'],
    readTools: ['outlook_read_email', 'teams_get_messages', 'onedrive_search_files'],
    writeTools: ['outlook_send_email', 'teams_create_meeting', 'onedrive_search_files'],
    installs: 548,
    updatedAgo: '3 days ago',
    publisher: 'Enterprise Productivity Team',
    dataClass: 'Internal',
    auth: 'OAuth 2.0',
    environments: 'Production',
    connectorUrl: 'https://mcp.wbd.com/m365',
    access: 'open',
  },
];

export const AI_SURFACES: Record<string, { label: string; cls: string }> = {
  claude:  { label: 'CLAUDE',          cls: 'surface-tag--claude'  },
  cursor:  { label: 'CURSOR',          cls: 'surface-tag--cursor'  },
  m365:    { label: 'M365 COPILOT CHAT', cls: 'surface-tag--m365' },
  copilot: { label: 'COPILOT COWORK',  cls: 'surface-tag--copilot' },
  gemini:  { label: 'GEMINI',          cls: 'surface-tag--gemini'  },
};

export const CATEGORIES = [
  { id: 'Project & Task Management', count: 2 },
  { id: 'Communication & Messaging', count: 3 },
  { id: 'Development & Engineering', count: 3 },
  { id: 'Productivity & Office',     count: 1 },
];

export const AI_SURFACE_FILTERS = [
  { id: 'all',    label: 'All sources', count: 9 },
  { id: 'claude', label: 'Claude',      count: 7 },
  { id: 'm365',   label: 'Copilot 365', count: 4 },
  { id: 'cursor', label: 'Cursor',      count: 4 },
];

export const BUSINESS_UNITS = [
  { id: 'ad-sales',      label: 'Ad Sales',      count: 1 },
  { id: 'studios',       label: 'Studios',        count: 2 },
  { id: 'wbd-tech',      label: 'WBD Technology', count: 5 },
  { id: 'data-platform', label: 'Data Platform',  count: 1 },
  { id: 'enterprise',    label: 'Enterprise',      count: 1 },
];
