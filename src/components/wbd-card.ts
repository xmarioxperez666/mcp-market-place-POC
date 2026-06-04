import { CONNECTORS } from '../data';
import { ICON_USERS } from '../assets';
import { surfaceTags } from './ui/tags';

/**
 * <wbd-card connector-id="zoom">
 *
 * A self-rendering connector card. The element itself becomes the card container:
 * the CSS class `connector-card` is applied to the host so globals.scss styles
 * apply directly — no wrapper div needed.
 *
 * The host element receives `data-action="open-connector"` and `data-id` so the
 * existing click-delegation in <mcp-app> handles navigation without extra code.
 *
 * Usage:
 *   <wbd-card connector-id="zoom"></wbd-card>
 */
export class WbdCard extends HTMLElement {
  static get observedAttributes() { return ['connector-id']; }

  connectedCallback()                          { this.upgrade(); }
  attributeChangedCallback()                   { if (this.isConnected) this.upgrade(); }

  private upgrade() {
    const id = this.getAttribute('connector-id') ?? '';
    const c  = CONNECTORS.find((x) => x.id === id);
    if (!c) { this.textContent = ''; return; }

    // Make the host the card container
    this.classList.add('connector-card');
    this.dataset['action'] = 'open-connector';
    this.dataset['id']     = id;

    const shownSkills = [...c.readTools.slice(0, 2), ...c.writeTools.slice(0, 1)];
    const extraCount  = c.readTools.length + c.writeTools.length - shownSkills.length;

    const pendingCta = c.access === 'pending'
      ? `<span class="badge-pending-request"
               data-action="request-access"
               data-id="${id}">⧉ Request</span>`
      : '';

    this.innerHTML = `
      <div class="connector-card__header">
        <div class="connector-card__logo">
          <img src="${c.logo}" alt="${c.name}" />
        </div>
        <div class="connector-card__meta">
          <div class="connector-card__name">${c.name}</div>
          <div class="connector-card__category">${c.category}</div>
        </div>
        ${c.locked ? '<span class="connector-card__lock">🔒</span>' : ''}
      </div>

      <div class="connector-card__desc">${c.description}</div>

      <div class="connector-card__surfaces">
        <div class="connector-card__surface-label">AI surface:</div>
        <div class="connector-card__surface-tags">${surfaceTags(c.surfaces)}</div>
      </div>

      <div class="connector-card__skills">
        ${shownSkills.map((t) => `<div>${t}</div>`).join('')}
        ${extraCount > 0 ? `<div style="color:#94a3b8">+${extraCount} more</div>` : ''}
      </div>

      <div class="connector-card__footer">
        <div class="connector-card__user">
          <div class="connector-card__avatar">UN</div>
          <div>
            <div>UserName</div>
            <div style="font-size:9px;opacity:0.6">WBD</div>
          </div>
        </div>
        <div class="connector-card__installs">
          <img src="${ICON_USERS}" alt="" style="width:12px;height:12px;opacity:0.5" />
          ${c.installs}
          ${pendingCta}
        </div>
      </div>
    `;
  }
}

customElements.define('wbd-card', WbdCard);
