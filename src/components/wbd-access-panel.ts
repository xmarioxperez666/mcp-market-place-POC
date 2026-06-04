import { CONNECTORS } from '../data';
import { ICON_LOCK } from '../assets';

/**
 * <wbd-access-panel connector-id="zoom" state="restricted">
 *
 * The right-side panel on a connector detail page.
 * The host element becomes the .side-panel container.
 *
 * Observed attributes:
 *   connector-id  — id of the connector (required)
 *   state         — access state: "open" | "restricted" | "pending" | "connected"
 *
 * Usage:
 *   <wbd-access-panel connector-id="zoom" state="open"></wbd-access-panel>
 */
export class WbdAccessPanel extends HTMLElement {
  static get observedAttributes() { return ['connector-id', 'state']; }

  connectedCallback()        { this.upgrade(); }
  attributeChangedCallback() { if (this.isConnected) this.upgrade(); }

  private upgrade() {
    const id = this.getAttribute('connector-id') ?? '';
    const c  = CONNECTORS.find((x) => x.id === id);
    if (!c) return;

    const state = this.getAttribute('state') ?? c.access;

    this.classList.add('side-panel');
    this.innerHTML = this.bodyFor(c.id, state);
  }

  // ── State-specific bodies ─────────────────────────────────────────────────────

  private bodyFor(id: string, state: string): string {
    const url = `https://mcp.wbd.com/v1/connectors/${id}`;
    switch (state) {
      case 'open':       return this.openBody(url);
      case 'restricted': return this.restrictedBody(id);
      case 'pending':    return this.pendingBody(id);
      case 'connected':  return this.connectedBody();
      default:           return '';
    }
  }

  private openBody(url: string): string {
    return `
      <div class="side-panel__label" style="color:#64748b">INSTALL URL</div>

      <div class="install-url-box">
        <span>${url}</span>
        <button data-action="copy-url" data-url="${url}" title="Copy URL">⧉</button>
      </div>

      <button class="btn btn--primary" data-action="copy-url" data-url="${url}">
        Copy install URL
      </button>
      <button class="btn btn--secondary">⤓ Download config (JSON)</button>

      <p style="font-size:11px;color:#64748b;line-height:1.5">
        Paste this URL into your AI surface (Claude, Cursor, Copilot 365) to install.
        Read scopes are read-only.
      </p>`;
  }

  private restrictedBody(id: string): string {
    return `
      <div class="side-panel__label" style="color:#f59e0b">ACCESS</div>

      <div class="access-warning">
        <span class="access-warning__icon">⚠</span>
        <div>
          <div class="access-warning__title">Restricted access</div>
          <div class="access-warning__desc">
            This connector handles confidential data.
            Approval typically lands within 1 business day.
          </div>
        </div>
      </div>

      <button class="btn btn--request" data-action="open-modal" data-id="${id}">
        <img src="${ICON_LOCK}" alt="" style="width:11px;height:11px" />
        Request access
      </button>`;
  }

  private pendingBody(id: string): string {
    return `
      <div class="side-panel__label" style="color:#1e40af">ACCESS</div>

      <div class="access-pending">
        <div class="access-pending__title">Access request pending</div>
        <div class="access-pending__desc">
          Submitted 4 hours ago.
          Owner reviews requests within 1 business day.
        </div>
      </div>

      <div class="request-id">
        <div class="request-id__label">REQUEST ID</div>
        <div class="request-id__value">REQ-2026-02841</div>
      </div>

      <button class="btn btn--secondary" data-action="cancel-request" data-id="${id}">
        Cancel request
      </button>`;
  }

  private connectedBody(): string {
    return `
      <div class="side-panel__label side-panel__label--success">STATUS</div>
      <div class="access-connected">Connected to your AI surface</div>
      <button class="btn btn--primary">Manage permissions</button>
      <button class="btn btn--secondary">View activity</button>`;
  }
}

customElements.define('wbd-access-panel', WbdAccessPanel);
