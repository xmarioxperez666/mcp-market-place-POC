import './wbd-card';
import './wbd-filter-sidebar';

import { CONNECTORS, AI_SURFACE_FILTERS, type Connector } from '../data';
import { filterChip } from './ui/badges';

export interface FilterState {
  surface: string;
  categories: Set<string>;
  permission: string;
  search: string;
  open: boolean;
}

/**
 * Marketplace / catalog page view.
 *
 * Composes native Web Components:
 *   <wbd-filter-sidebar>   — left-hand filter drawer
 *   <wbd-card>             — each connector card in the grid
 *
 * The <wbd-filter-sidebar> dispatches `wbd:search` custom events for live
 * search — handled in mcp-app.ts. All other filter interactions use
 * data-action attributes handled by mcp-app.ts click delegation.
 */
export function marketplaceView(state: FilterState): string {
  const visible    = applyFilters(state);
  const chips      = buildChips(state);
  const activeCount = state.categories.size + (state.surface !== 'all' ? 1 : 0);
  const countLabel  = visible.length === 0
    ? 'No connectors match'
    : `Showing ${visible.length} of ${CONNECTORS.length} connectors`;

  const badgePill = activeCount > 0
    ? `<span style="background:#4f46e5;color:white;border-radius:999px;
                    padding:1px 7px;font-size:10px;margin-left:4px">${activeCount}</span>`
    : '';

  return `
    <mcp-navbar active-page="connectors"></mcp-navbar>
    <div class="page-body page-enter">

      <!-- Mobile overlay — tap to close sidebar drawer -->
      <div class="sidebar-overlay ${state.open ? 'open' : ''}"
           data-action="close-sidebar"></div>

      <!-- Mobile filter toggle -->
      <button class="filter-toggle-btn" data-action="toggle-sidebar">
        ⚙ Filters ${badgePill}
      </button>

      <div class="marketplace-layout">

        <!-- ── Sidebar Web Component ── -->
        <wbd-filter-sidebar
          surface="${state.surface}"
          categories="${[...state.categories].join(',')}"
          permission="${state.permission}"
          search="${esc(state.search)}"
          ${state.open ? 'open' : ''}
        ></wbd-filter-sidebar>

        <!-- ── Catalog area ── -->
        <div class="catalog-area">

          ${catalogHeader()}

          <!-- Active filter chips -->
          ${chips.length > 0 ? `<div class="active-filters">${chips.join('')}</div>` : ''}

          <!-- Toolbar -->
          <div class="catalog-toolbar">
            <span class="showing">${countLabel}</span>
            <select class="sort-select">
              <option>Sort: Most installed</option>
              <option>Sort: A–Z</option>
              <option>Sort: Newest</option>
            </select>
          </div>

          <!-- Grid of <wbd-card> elements or empty state -->
          ${visible.length === 0 ? emptyState() : grid(visible)}

        </div>
      </div>
    </div>`;
}

// ── Private helpers ────────────────────────────────────────────────────────────

function applyFilters(state: FilterState): Connector[] {
  const q = state.search.trim().toLowerCase();
  return CONNECTORS.filter((c) => {
    if (state.surface !== 'all' && !c.surfaces.includes(state.surface))       return false;
    if (state.categories.size > 0 && !state.categories.has(c.category))       return false;
    if (q &&
        !c.name.toLowerCase().includes(q) &&
        !c.description.toLowerCase().includes(q) &&
        !c.category.toLowerCase().includes(q))                                 return false;
    return true;
  });
}

function buildChips(state: FilterState): string[] {
  const chips: string[] = [];
  const q = state.search.trim();
  if (state.surface !== 'all') {
    const label = AI_SURFACE_FILTERS.find((f) => f.id === state.surface)?.label ?? state.surface;
    chips.push(filterChip(label, 'clear-surface'));
  }
  state.categories.forEach((cat) => chips.push(filterChip(cat, 'remove-cat', cat)));
  if (q) chips.push(filterChip(`"${q}"`, 'clear-search'));
  return chips;
}

function grid(connectors: Connector[]): string {
  const cards = connectors.map((c) => `<wbd-card connector-id="${c.id}"></wbd-card>`).join('');
  return `<div class="connector-grid">${cards}</div>`;
}

function catalogHeader(): string {
  return `
    <div class="catalog-header">
      <div>
        <div style="font-size:11px;font-weight:600;color:#64748b;
                    letter-spacing:1.5px;text-transform:uppercase;margin-bottom:4px">
          MARKETPLACE
          <span style="color:#22c55e;margin-left:4px">●</span>
          <span style="font-weight:400;text-transform:none;letter-spacing:0">
            ${CONNECTORS.length} connectors live
          </span>
        </div>
        <h1>MCP Catalog</h1>
        <p>Discover trusted MCP connectors across enterprise systems,
           business units, and internal platforms.</p>
      </div>
    </div>`;
}

function emptyState(): string {
  return `
    <div class="empty-state">
      <div class="empty-state__icon">🔍</div>
      <div class="empty-state__title">No connectors match your filters</div>
      <div class="empty-state__desc">Try clearing the search or selecting a different category.</div>
      <button class="btn btn--primary" data-action="clear-filters"
              style="width:auto;margin-top:8px;padding:8px 20px">
        Clear all filters
      </button>
    </div>`;
}

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}
