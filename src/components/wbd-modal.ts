import { CONNECTORS } from '../data';

/**
 * <wbd-modal connector-id="zoom">
 *
 * Full-screen access-request modal overlay.
 * The host element becomes the `.modal-backdrop` — it is fixed-positioned and
 * covers the full viewport, sitting above the page on z-index 100.
 *
 * Closing:
 *   • Clicking the backdrop (host) fires data-action="close-modal" → <mcp-app> removes this element.
 *   • The inner .modal has data-stop-propagation so clicks inside don't bubble to the backdrop.
 *
 * Form validation is wired by <mcp-app> bindEvents() after render
 * via #access-reason and #ack-checkbox.
 *
 * Observed attributes:
 *   connector-id  — id of the connector being requested
 *
 * Usage:
 *   <wbd-modal connector-id="microsoft-teams"></wbd-modal>
 */
export class WbdModal extends HTMLElement {
  static get observedAttributes() { return ['connector-id']; }

  connectedCallback()        { this.upgrade(); }
  attributeChangedCallback() { if (this.isConnected) this.upgrade(); }

  private upgrade() {
    const id = this.getAttribute('connector-id') ?? '';
    const c  = CONNECTORS.find((x) => x.id === id);
    if (!c) return;

    // Host is the modal backdrop
    this.classList.add('modal-backdrop');
    this.dataset['action'] = 'close-modal';

    this.innerHTML = `
      <div class="modal" data-stop-propagation>

        <!-- Header -->
        <div class="modal__header">
          <div class="modal__connector-logo">
            <img src="${c.logo}" alt="${c.name}" />
          </div>
          <div class="modal__connector-info">
            <div class="modal__connector-name">${c.name}</div>
            <div class="modal__connector-cat">${c.category}</div>
          </div>
          <button class="modal__close" data-action="close-modal" aria-label="Close">✕</button>
        </div>

        <h2 class="modal__title">Request access</h2>
        <p class="modal__desc">
          Tell the connector owner why you need access.
          Approvals usually land within 1 business day.
        </p>

        <!-- Compliance warning -->
        <div class="access-warning">
          <span class="access-warning__icon">⚠</span>
          <div>
            <div class="access-warning__desc">
              This connector handles confidential data.
              Approvals are logged for compliance review.
            </div>
          </div>
        </div>

        <!-- Reason -->
        <div class="modal__field">
          <div class="modal__field-label">
            Why do you need access?
            <span class="required">*</span>
          </div>
          <textarea
            id="access-reason"
            class="modal__textarea"
            placeholder="Describe how you'll use this connector and which AI workflows it powers."
            maxlength="500"
          ></textarea>
          <div class="modal__char-row">
            <span class="needs-more" id="char-need">20 more characters needed</span>
            <span class="count"      id="char-count">· 0/500</span>
          </div>
        </div>

        <!-- Selects -->
        <div class="modal__selects">
          <div class="modal__select-group">
            <label for="urgency-select">Urgency</label>
            <select id="urgency-select">
              <option>Low</option>
              <option selected>Medium – within 1 day</option>
              <option>High – within 4 hours</option>
              <option>Critical</option>
            </select>
          </div>
          <div class="modal__select-group">
            <label for="surface-select">Primary AI surface</label>
            <select id="surface-select">
              <option value="">Where will you use it?</option>
              <option>Claude</option>
              <option>Cursor</option>
              <option>Copilot 365</option>
              <option>WBD Chat</option>
            </select>
          </div>
        </div>

        <!-- Acknowledgement -->
        <div class="modal__checkbox-row">
          <input type="checkbox" id="ack-checkbox" />
          <label for="ack-checkbox">
            I understand this connector exposes confidential data and I will only
            use it for approved business purposes.
          </label>
        </div>

        <!-- Actions -->
        <div class="modal__actions">
          <button class="btn btn--ghost" data-action="close-modal">Cancel</button>
          <button
            id="submit-btn"
            class="btn btn--primary btn--disabled"
            data-action="submit-request"
            data-id="${id}"
            style="width:auto;padding:10px 16px"
          >Submit request</button>
        </div>

      </div>
    `;

    // Prevent backdrop close when clicking inside the modal panel
    this.querySelector('[data-stop-propagation]')
      ?.addEventListener('click', (e) => e.stopPropagation());
  }
}

customElements.define('wbd-modal', WbdModal);
