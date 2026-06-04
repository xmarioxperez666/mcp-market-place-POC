import './mcp-navbar';
import './wbd-modal';      // registers <wbd-modal>
import './wbd-card';       // registers <wbd-card>
import './wbd-filter-sidebar'; // registers <wbd-filter-sidebar>
import './wbd-access-panel';   // registers <wbd-access-panel>

import { CONNECTORS } from '../data';
import { homeView }        from './home-view';
import { marketplaceView, type FilterState } from './marketplace-view';
import { detailView, restrictedPageView, notFoundView } from './detail-view';

// ─── Typewriter ────────────────────────────────────────────────────────────────
function startTypewriter(el: HTMLElement) {
  const full = 'for your daily work.';
  let i = 0;
  el.textContent = '';

  const tick = () => {
    if (i <= full.length) {
      el.innerHTML = full.slice(0, i) + '<span class="cursor-blink">|</span>';
      i++;
      setTimeout(tick, i > full.length ? 2200 : 55);
    } else {
      i = 0;
      setTimeout(tick, 500);
    }
  };
  tick();
}

// ─── App state ─────────────────────────────────────────────────────────────────
interface AppState extends FilterState {
  modalConnectorId: string | null;
}

// ─── <mcp-app> ─────────────────────────────────────────────────────────────────
/**
 * Root custom element — owns routing and application state.
 *
 * What it does:
 *   1. Hash-based routing  → calls the right view function
 *   2. Injects the returned HTML string via innerHTML
 *   3. Owns filter / modal state
 *   4. Delegates clicks via data-action attributes
 *   5. Listens for custom events fired by child Web Components:
 *        wbd:search  → emitted by <wbd-filter-sidebar>
 *
 * What it does NOT do:
 *   Visual HTML — all markup lives in:
 *     home-view · marketplace-view · detail-view
 *     <wbd-card> · <wbd-filter-sidebar> · <wbd-access-panel> · <wbd-modal>
 */
export class McpApp extends HTMLElement {
  private state: AppState = {
    surface: 'all',
    categories: new Set<string>(),
    permission: 'any',
    search: '',
    open: false,
    modalConnectorId: null,
  };

  connectedCallback() {
    window.addEventListener('hashchange', () => {
      this.state.open = false;
      this.render();
    });

    // Live search forwarded from <wbd-filter-sidebar>
    this.addEventListener('wbd:search', (e: Event) => {
      this.state.search = (e as CustomEvent<{ value: string }>).detail.value;
      this.render();
    });

    this.render();
  }

  // ── Routing ──────────────────────────────────────────────────────────────────

  private getRoute(): string {
    return (window.location.hash || '#/').replace('#', '') || '/';
  }

  private render() {
    const route = this.getRoute();
    let html    = this.routeToView(route);

    if (this.state.modalConnectorId) {
      html += `<wbd-modal connector-id="${this.state.modalConnectorId}"></wbd-modal>`;
    }

    this.innerHTML = html;
    this.bindEvents();
  }

  private routeToView(route: string): string {
    if (route === '/' || route === '')                   return homeView();
    if (route === '/connectors')                         return marketplaceView(this.state);
    if (route === '/connectors/zoom')                    return detailView('zoom', 'open');
    if (route === '/connectors/zoom/connected')          return detailView('zoom', 'connected');
    if (route === '/connectors/microsoft-teams')         return detailView('microsoft-teams', 'restricted');
    if (route === '/connectors/microsoft-teams/pending') return detailView('microsoft-teams', 'pending');
    if (route === '/restricted')                         return restrictedPageView();
    if (route.startsWith('/connectors/'))                return detailView(route.replace('/connectors/', ''));
    return notFoundView();
  }

  // ── Post-render wiring ────────────────────────────────────────────────────────

  private bindEvents() {
    // Modal form validation (wired after modal HTML is present in the DOM)
    const textarea  = this.querySelector<HTMLTextAreaElement>('#access-reason');
    const checkbox  = this.querySelector<HTMLInputElement>('#ack-checkbox');
    const submitBtn = this.querySelector<HTMLButtonElement>('#submit-btn');
    const charNeed  = this.querySelector<HTMLElement>('#char-need');
    const charCount = this.querySelector<HTMLElement>('#char-count');

    const validateModal = () => {
      if (!textarea || !checkbox || !submitBtn) return;
      const len       = textarea.value.length;
      const remaining = Math.max(0, 20 - len);
      if (charCount) charCount.textContent = `· ${len}/500`;
      if (charNeed) {
        charNeed.textContent = remaining > 0 ? `${remaining} more characters needed` : '✓ Good to go';
        charNeed.style.color = remaining > 0 ? 'var(--color-text-error)' : 'var(--color-success)';
      }
      submitBtn.classList.toggle('btn--disabled', !(len >= 20 && checkbox.checked));
    };

    textarea?.addEventListener('input', validateModal);
    checkbox?.addEventListener('change', validateModal);

    // Typewriter on home page
    const twEl = this.querySelector<HTMLElement>('#typewriter-target');
    if (twEl) startTypewriter(twEl);

    // Racing line glow animation on MCP logo
    const heroGlow = this.querySelector<SVGCircleElement>('#hero-glow-line');
    if (heroGlow) {
      const totalLength = heroGlow.getTotalLength();
      const trailLength = 72;
      heroGlow.style.strokeDasharray = `${trailLength} ${totalLength - trailLength}`;
      heroGlow.style.strokeDashoffset = '0';
      heroGlow.animate(
        [{ strokeDashoffset: '0' }, { strokeDashoffset: `${-totalLength}` }],
        { duration: 4000, iterations: Infinity, easing: 'linear' }
      );
    }

    // Click delegation
    this.addEventListener('click', this.handleClick.bind(this), { once: true });
  }

  // ── Click delegation ──────────────────────────────────────────────────────────

  private handleClick(e: Event) {
    const target = (e.target as HTMLElement).closest<HTMLElement>('[data-action]');

    if (!target) {
      this.addEventListener('click', this.handleClick.bind(this), { once: true });
      return;
    }

    const action = target.dataset['action']!;
    const id     = target.dataset['id'] ?? '';

    switch (action) {

      // Navigation
      case 'goto-connectors':
        window.location.hash = '#/connectors';
        break;

      case 'open-connector': {
        const hash = id === 'zoom'             ? '#/connectors/zoom'
                   : id === 'microsoft-teams'   ? '#/connectors/microsoft-teams'
                   : `#/connectors/${id}`;
        window.location.hash = hash;
        break;
      }

      // Filters
      case 'filter-surface':
        this.state.surface = id;
        this.render();
        break;

      case 'filter-cat': {
        const cb = target as HTMLInputElement;
        cb.checked ? this.state.categories.add(id) : this.state.categories.delete(id);
        this.render();
        break;
      }

      case 'filter-perm':
        this.state.permission = id;
        this.render();
        break;

      case 'clear-filters':
        Object.assign(this.state, { surface: 'all', permission: 'any', search: '' });
        this.state.categories.clear();
        this.render();
        break;

      case 'clear-surface':
        this.state.surface = 'all';
        this.render();
        break;

      case 'remove-cat':
        this.state.categories.delete(id);
        this.render();
        break;

      case 'clear-search':
        this.state.search = '';
        this.render();
        break;

      // Sidebar drawer (mobile)
      case 'toggle-sidebar':
        this.state.open = !this.state.open;
        this.render();
        break;

      case 'close-sidebar':
        this.state.open = false;
        this.render();
        break;

      // Modal
      case 'open-modal':
      case 'request-access':
        this.state.modalConnectorId = id;
        this.render();
        break;

      case 'close-modal':
        this.state.modalConnectorId = null;
        this.render();
        break;

      case 'submit-request':
        this.state.modalConnectorId = null;
        if (id === 'microsoft-teams') window.location.hash = '#/connectors/microsoft-teams/pending';
        else this.render();
        break;

      case 'cancel-request':
        window.location.hash = id === 'microsoft-teams'
          ? '#/connectors/microsoft-teams'
          : '#/connectors';
        break;

      // Clipboard
      case 'copy-url': {
        const url = target.dataset['url'] ?? '';
        navigator.clipboard?.writeText(url).catch(() => {});
        this.showToast('Install URL copied to clipboard');
        break;
      }

      default:
        this.addEventListener('click', this.handleClick.bind(this), { once: true });
    }
  }

  // ── Toast ─────────────────────────────────────────────────────────────────────
  private showToast(message: string) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }
}

customElements.define('mcp-app', McpApp);
