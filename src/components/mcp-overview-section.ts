// Reusable overview section — Light DOM so global styles apply to slotted content.
// Usage: <mcp-overview-section label="Section Title">
//          <p>…</p>  or  <ul><li>…</li></ul>
//        </mcp-overview-section>

export class McpOverviewSection extends HTMLElement {
  static get observedAttributes(): string[] {
    return ['label'];
  }

  connectedCallback(): void {
    this.render();
  }

  attributeChangedCallback(): void {
    this.render();
  }

  private render(): void {
    const label = this.getAttribute('label') ?? '';
    const existingContent = this.querySelector('.section-content');

    // Preserve slotted child nodes — only rebuild scaffolding if needed
    if (!existingContent) {
      const children = Array.from(this.childNodes);
      this.innerHTML = '';

      const labelEl = document.createElement('p');
      labelEl.className = 'section-label';
      labelEl.textContent = label;

      const contentEl = document.createElement('div');
      contentEl.className = 'section-content';
      children.forEach((node) => contentEl.appendChild(node));

      this.appendChild(labelEl);
      this.appendChild(contentEl);
    } else {
      const labelEl = this.querySelector('.section-label');
      if (labelEl) labelEl.textContent = label;
    }
  }
}

customElements.define('mcp-overview-section', McpOverviewSection);
