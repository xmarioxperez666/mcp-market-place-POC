// Figma source: Project Overview frame · node 5:938 · 686×996
// Renders all sections internally; sections share the Light DOM
// mcp-overview-section component for consistent structure.

import './mcp-overview-section';

const template = document.createElement('template');
template.innerHTML = `
  <style>
    :host {
      display: flex;
      flex-direction: column;
      gap: var(--space-300, 24px);
      padding: var(--space-400, 32px);
      background: var(--color-surface, #fff);
      width: 686px;
    }

    /* Header — node 5:972 */
    .panel-header {
      display: flex;
      align-items: center;
      padding: var(--space-150, 12px) var(--space-200, 16px);
      background: var(--color-primary, #0023b8);
      width: 100%;
    }

    .panel-header h2 {
      font-family: var(--font-family-display, 'Arial Black', sans-serif);
      font-size: var(--font-size-heading-lg, 18px);
      font-weight: var(--font-weight-bold, 700);
      color: var(--color-text-on-dark, #fff);
      line-height: normal;
      flex: 1;
    }

    /* Sections slot */
    ::slotted(mcp-overview-section) {
      display: flex;
      flex-direction: column;
      gap: var(--space-100, 8px);
      width: 100%;
    }
  </style>

  <div class="panel-header">
    <h2>Project Overview</h2>
  </div>

  <slot></slot>
`;

export class McpProjectOverview extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: 'open' });
    shadow.appendChild(template.content.cloneNode(true));
  }
}

customElements.define('mcp-project-overview', McpProjectOverview);
