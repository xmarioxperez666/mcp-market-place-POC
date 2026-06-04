import { AI_SURFACES } from '../../data';

/**
 * Renders a small colored badge for a single AI surface.
 * e.g. surfaceTag('claude') → <span class="surface-tag surface-tag--claude">Claude</span>
 */
export function surfaceTag(surface: string): string {
  const def = AI_SURFACES[surface];
  if (!def) return '';
  return `<span class="surface-tag ${def.cls}">${def.label}</span>`;
}

/** Renders all surface tags for a connector. */
export function surfaceTags(surfaces: string[]): string {
  return surfaces.map(surfaceTag).join('');
}

/**
 * Renders a monospace tool pill.
 * type 'locked' blurs the pill (restricted connector preview).
 */
export function toolTag(name: string, type: 'read' | 'write' | 'locked'): string {
  return `<span class="tool-tag tool-tag--${type}">${name}</span>`;
}
