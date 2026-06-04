import { CATEGORIES, AI_SURFACE_FILTERS, BUSINESS_UNITS } from '../data';

/**
 * <wbd-filter-sidebar>
 *
 * The host element becomes the sidebar container — `sidebar` CSS class is applied
 * to the host so globals.scss styles work with no wrapper div.
 *
 * Observed attributes:
 *   surface     — active AI surface filter id (default "all")
 *   categories  — comma-separated active category ids (default "")
 *   permission  — active permission toggle id (default "any")
 *   search      — current search string (default "")
 *   open        — boolean attribute; presence = drawer is open (mobile)
 *
 * Dispatches a custom event for live search so the parent can update state:
 *   wbd:search   → CustomEvent<{ value: string }>
 *
 * All other interactions use data-action attributes handled by <mcp-app>
 * event delegation (filter-surface, filter-cat, filter-perm, close-sidebar, …).
 *
 * Usage:
 *   <wbd-filter-sidebar surface="claude" categories="CRM" permission="any" search="zoom">
 *   </wbd-filter-sidebar>
 */
export class WbdFilterSidebar extends HTMLElement {
  static get observedAttributes() {
    return ['surface', 'categories', 'permission', 'search', 'open'];
  }

  connectedCallback()              { this.upgrade(); }
  attributeChangedCallback()       { if (this.isConnected) this.upgrade(); }

  private upgrade() {
    // Host IS the sidebar container
    this.classList.add('sidebar');
    this.classList.toggle('open', this.hasAttribute('open'));

    const surface    = this.getAttribute('surface')    ?? 'all';
    const categories = new Set((this.getAttribute('categories') ?? '').split(',').filter(Boolean));
    const permission = this.getAttribute('permission') ?? 'any';
    const search     = this.getAttribute('search')     ?? '';

    this.innerHTML = this.template(surface, categories, permission, search);
    this.bindSearch();
  }

  // ── Template ──────────────────────────────────────────────────────────────────

  private template(
    surface: string,
    categories: Set<string>,
    permission: string,
    search: string,
  ): string {
    return `
      <!-- Mobile-only close header -->
      <div class="sidebar-header">
        Filters
        <button data-action="close-sidebar" aria-label="Close">✕</button>
      </div>

      <!-- Search input -->
      <input
        id="search-input"
        type="text"
        placeholder="Search connectors…"
        value="${esc(search)}"
        autocomplete="off"
      />

      ${this.section('AI SURFACE',     this.aiSurfaceRadios(surface))}
      ${this.section('PERMISSIONS',    this.permissionToggles(permission))}
      ${this.section('CATEGORY',       this.categoryCheckboxes(categories))}
      ${this.section('BUSINESS UNIT',  this.businessUnitCheckboxes())}
    `;
  }

  // ── Section wrapper ───────────────────────────────────────────────────────────

  private section(label: string, body: string): string {
    return `
      <div class="sidebar-section">
        <div class="sidebar-section__label">${label}</div>
        ${body}
      </div>`;
  }

  // ── Filter controls ───────────────────────────────────────────────────────────

  private aiSurfaceRadios(active: string): string {
    return AI_SURFACE_FILTERS.map((f) => `
      <div class="filter-radio ${active === f.id ? 'filter-radio--active' : ''}"
           data-action="filter-surface"
           data-id="${f.id}">
        <span class="filter-radio__name">${f.label}</span>
        <span class="filter-radio__count">${f.count}</span>
      </div>`).join('');
  }

  private permissionToggles(active: string): string {
    return `
      <div class="permission-toggles">
        ${['Any', 'Read', 'Write'].map((p) => `
          <button
            class="${active === p.toLowerCase() ? 'active' : ''}"
            data-action="filter-perm"
            data-id="${p.toLowerCase()}">${p}</button>`
        ).join('')}
      </div>`;
  }

  private categoryCheckboxes(selected: Set<string>): string {
    return CATEGORIES.map((cat) => `
      <label class="filter-checkbox">
        <input
          type="checkbox"
          data-action="filter-cat"
          data-id="${cat.id}"
          ${selected.has(cat.id) ? 'checked' : ''} />
        <span class="filter-checkbox__name">${cat.id}</span>
        <span class="filter-checkbox__count">${cat.count}</span>
      </label>`).join('');
  }

  private businessUnitCheckboxes(): string {
    return BUSINESS_UNITS.map((b) => `
      <label class="filter-checkbox">
        <input type="checkbox" data-action="filter-bu" data-id="${b.id}" />
        <span class="filter-checkbox__name">${b.label}</span>
        <span class="filter-checkbox__count">${b.count}</span>
      </label>`).join('');
  }

  // ── Search binding ────────────────────────────────────────────────────────────

  private bindSearch() {
    const input = this.querySelector<HTMLInputElement>('#search-input');
    if (!input) return;

    // Restore cursor position when the parent re-renders
    const currentSearch = this.getAttribute('search') ?? '';
    if (document.activeElement === input || currentSearch.length > 0) {
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    }

    input.addEventListener('input', () => {
      this.dispatchEvent(new CustomEvent('wbd:search', {
        detail: { value: input.value },
        bubbles: true,
      }));
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.dispatchEvent(new CustomEvent('wbd:search', {
          detail: { value: '' },
          bubbles: true,
        }));
      }
    });
  }
}

customElements.define('wbd-filter-sidebar', WbdFilterSidebar);

// ── Utility ───────────────────────────────────────────────────────────────────
function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}
