/**
 * Renders the correct status badge for a connector's access state.
 * Used on both the card grid and the detail page hero.
 */
export function statusBadge(accessState: string): string {
  switch (accessState) {
    case 'restricted': return `<span class="restricted-badge">Restricted</span>`;
    case 'pending':    return `<span class="pending-badge">Pending review</span>`;
    case 'connected':  return `<span class="connected-badge">Connected</span>`;
    default:           return `<span class="verified-badge">Verified</span>`;
  }
}

/**
 * Renders a removable filter chip for the active-filters row above the grid.
 * clearAction is the data-action string the close button will trigger.
 * id is optional — passed as data-id when we need to identify which chip to remove.
 */
export function filterChip(label: string, clearAction: string, id?: string): string {
  const idAttr = id ? ` data-id="${id}"` : '';
  return `
    <span class="filter-chip">
      ${label}
      <button data-action="${clearAction}"${idAttr} title="Remove filter">✕</button>
    </span>`;
}
