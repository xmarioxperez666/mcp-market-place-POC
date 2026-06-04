// Figma MCP asset URLs — valid for 7 days from fetch date (2026-06-04)
// Replace with permanent URLs before production deployment.

const BASE = 'https://www.figma.com/api/mcp/asset/';
const url = (id: string) => `${BASE}${id}`;

// ── Brand ──────────────────────────────────────────────────────────────────────
export const WBD_LOGO    = url('0716ae9e-e8dd-4656-9d28-be4e20a96430');
export const AVATAR      = url('3c227507-0b6b-4116-90c5-b2ffb334b3e3');
export const MCP_LOGO    = url('f3116d96-b047-4beb-af76-47596eb29913');

// ── Connector logos ────────────────────────────────────────────────────────────
export const LOGO_ZOOM        = url('2cd3899d-7749-4306-a89c-f8b3237c0215');
export const LOGO_JIRA        = url('da6d5528-3230-4930-9080-153ff5665233');
export const LOGO_CONFLUENCE  = url('1989b982-c5e8-497f-8c63-46d91ba6fc31');
export const LOGO_SLACK       = url('900cd456-5013-4f66-a164-c18e43471d72');
export const LOGO_GITHUB      = url('79f01bae-8c1b-4c70-a4c5-db8296f3e22d');
export const LOGO_FIGMA       = url('55d68569-c5db-41e7-a44c-73c8d77b4e6f');
export const LOGO_TEAMS       = url('4e30dd23-b57b-4323-804c-c0f7f0feee7a');
export const LOGO_MIRO        = url('d7f75751-e933-4aa6-b317-86e06e4fcbf1');
export const LOGO_M365        = url('54da2e51-96d2-4164-9068-938c8ed27562');

// ── Tool strip logos (small) ───────────────────────────────────────────────────
export const ICON_ZOOM_SM       = url('b8c28bdb-491c-4890-b8c0-26a429dcc2dc');
export const ICON_JIRA_SM       = url('6c77bd42-637e-40ec-8825-eb3521b4a438');
export const ICON_CONFLUENCE_SM = url('0678e9c0-d62d-4bd6-8f6a-18db8c481944');
export const ICON_SLACK_SM      = url('263885a6-ef06-4d25-a19f-d2c842d53da9');
export const ICON_GITHUB_SM     = url('cf58fe9b-df5a-43f1-a044-4940bcd9e291');
export const ICON_FIGMA_SM      = url('41af02b0-1c45-4f2a-a01a-32f891f8da2b');
export const ICON_SERVICENOW_SM = url('261e171f-6797-4fcc-b638-28817363164f');

// ── Feature icons ──────────────────────────────────────────────────────────────
export const ICON_DISCOVER = url('b4b0e65b-6500-4da9-a9d8-03cf15ab9069'); // assistant_navigation
export const ICON_CONNECT  = url('1e5b1446-765d-429a-9390-64cdc889c0b5'); // key
export const ICON_GOVERN   = url('726eb052-b412-4111-9960-d7582b46080a'); // gpp_maybe

// ── UI icons ───────────────────────────────────────────────────────────────────
export const ICON_LOCK     = url('1c06b195-6691-4948-968e-1259ba6237cc');
export const ICON_LOCK_PG  = url('f61cbea0-1f39-4300-ae66-551783e194f0'); // restricted page
export const ICON_USERS    = url('f76e704c-9150-49ca-9e41-2903245d3b7f'); // group / users
