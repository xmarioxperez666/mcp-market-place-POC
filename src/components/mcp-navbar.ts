import { WBD_LOGO, AVATAR } from '../assets';

const STYLE = `
  :host { display: block; width: 100%; position: sticky; top: 0; z-index: 30; }

  nav {
    background: #1f1c2e;
    height: 56px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 24px;
    overflow: visible;
    box-shadow: 0 1px 0 rgba(255,255,255,0.06);
  }

  .left { display: flex; align-items: center; gap: 24px; }

  .brand { display: flex; align-items: center; gap: 10px; cursor: pointer; text-decoration: none; }
  .brand-logo { width: 40px; height: 36px; overflow: hidden; position: relative; flex-shrink: 0; }
  .brand-logo img {
    position: absolute; height: 218.06%; left: -138.7%; top: 0; width: 379.26%; max-width: none;
  }
  .brand-text { display: flex; flex-direction: column; gap: 2px; }
  .brand-name { font-family: 'Inter', sans-serif; font-size: 13px; font-weight: 600; color: white; white-space: nowrap; }
  .brand-sub  { font-family: 'Inter', sans-serif; font-size: 9px; color: rgba(255,255,255,0.5); letter-spacing: 1.62px; }

  .nav-links { display: flex; gap: 2px; }
  .nav-link {
    padding: 6px 12px;
    border-radius: 6px;
    font-family: 'Inter', sans-serif;
    font-size: 13px;
    font-weight: 400;
    color: rgba(255,255,255,0.75);
    cursor: pointer;
    white-space: nowrap;
    background: transparent;
    border: none;
    transition: background 0.15s, color 0.15s;
  }
  .nav-link:hover { background: rgba(255,255,255,0.08); color: white; }
  .nav-link--active { font-weight: 700; color: white; background: rgba(255,255,255,0.08); }

  .right { display: flex; align-items: center; gap: 12px; }

  .role-chip {
    display: flex; align-items: center; gap: 6px;
    background: white; border-radius: 999px;
    padding: 2px 10px; font-size: 11px; font-weight: 500;
    color: #4f46e5; white-space: nowrap; cursor: default;
  }
  .role-dot { width: 6px; height: 6px; border-radius: 50%; background: #4f46e5; }

  .view-as {
    display: flex; align-items: center; gap: 4px;
    background: white; border-radius: 6px; padding: 4px 10px;
    font-size: 11px; color: #4f46e5; white-space: nowrap; cursor: pointer; border: none;
    transition: background 0.15s;
    font-family: 'Inter', sans-serif;
  }
  .view-as:hover { background: #e0e7ff; }

  .avatar-group { display: flex; align-items: center; gap: 8px; }
  .avatar { width: 28px; height: 28px; border-radius: 50%; overflow: hidden; flex-shrink: 0; }
  .avatar img { width: 100%; height: 100%; object-fit: cover; }
  .username { font-size: 13px; color: white; white-space: nowrap; font-family: 'Inter', sans-serif; }
  .sign-out {
    font-size: 13px; font-weight: 700; color: rgba(255,255,255,0.75);
    cursor: pointer; white-space: nowrap; background: none; border: none;
    font-family: 'Inter', sans-serif; transition: color 0.15s;
  }
  .sign-out:hover { color: white; }

  /* Hamburger — hidden on desktop */
  .hamburger {
    display: none;
    flex-direction: column;
    justify-content: center;
    gap: 4px;
    width: 32px;
    height: 32px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 4px;
  }
  .hamburger span {
    display: block; height: 2px; background: white; border-radius: 2px;
    transition: transform 0.25s, opacity 0.25s, width 0.25s;
  }
  .hamburger.open span:nth-child(1) { transform: translateY(6px) rotate(45deg); }
  .hamburger.open span:nth-child(2) { opacity: 0; transform: scaleX(0); }
  .hamburger.open span:nth-child(3) { transform: translateY(-6px) rotate(-45deg); }

  /* Mobile drawer */
  .mobile-menu {
    display: none;
    position: absolute;
    top: 56px;
    left: 0;
    right: 0;
    background: #1f1c2e;
    border-top: 1px solid rgba(255,255,255,0.08);
    flex-direction: column;
    padding: 12px 16px 20px;
    gap: 4px;
    box-shadow: 0 8px 24px rgba(0,0,0,0.3);
    z-index: 30;
    animation: slideDown 0.2s ease both;
  }
  .mobile-menu.open { display: flex; }
  .mobile-menu .nav-link { width: 100%; text-align: left; padding: 10px 12px; font-size: 14px; }
  .mobile-divider { height: 1px; background: rgba(255,255,255,0.08); margin: 8px 0; }
  .mobile-user { display: flex; align-items: center; gap: 8px; padding: 8px 12px; }
  .mobile-username { font-size: 13px; color: rgba(255,255,255,0.7); font-family: 'Inter', sans-serif; }

  @keyframes slideDown {
    from { opacity: 0; transform: translateY(-8px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* Responsive breakpoints */
  @media (max-width: 767px) {
    .nav-links, .right { display: none; }
    .hamburger { display: flex; }
  }

  @media (max-width: 1023px) {
    .view-as, .username { display: none; }
  }
`;

export class McpNavbar extends HTMLElement {
  static get observedAttributes() { return ['active-page']; }
  private menuOpen = false;

  connectedCallback() { this.render(); }
  attributeChangedCallback() { this.render(); }

  private render() {
    const active = this.getAttribute('active-page') ?? 'home';

    if (!this.shadowRoot) this.attachShadow({ mode: 'open' });

    this.shadowRoot!.innerHTML = `
      <style>${STYLE}</style>
      <nav>
        <div class="left">
          <a class="brand" data-nav="home">
            <div class="brand-logo"><img src="${WBD_LOGO}" alt="WBD" /></div>
            <div class="brand-text">
              <span class="brand-name">AI Portal</span>
              <span class="brand-sub">SUBTITLE</span>
            </div>
          </a>
          <div class="nav-links">
            <button class="nav-link ${active === 'home' ? 'nav-link--active' : ''}" data-nav="home">Home</button>
            <button class="nav-link ${active === 'connectors' ? 'nav-link--active' : ''}" data-nav="connectors">Connectors</button>
          </div>
        </div>

        <div class="right">
          <div class="role-chip"><div class="role-dot"></div> End User</div>
          <button class="view-as">View as: End User ▾</button>
          <div class="avatar-group">
            <div class="avatar"><img src="${AVATAR}" alt="" /></div>
            <span class="username">Username</span>
          </div>
          <button class="sign-out">Sign Out</button>
        </div>

        <button class="hamburger ${this.menuOpen ? 'open' : ''}" id="hamburger" aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
      </nav>

      <div class="mobile-menu ${this.menuOpen ? 'open' : ''}">
        <button class="nav-link ${active === 'home' ? 'nav-link--active' : ''}" data-nav="home">Home</button>
        <button class="nav-link ${active === 'connectors' ? 'nav-link--active' : ''}" data-nav="connectors">Connectors</button>
        <div class="mobile-divider"></div>
        <div class="mobile-user">
          <div class="avatar" style="width:24px;height:24px"><img src="${AVATAR}" alt="" /></div>
          <span class="mobile-username">Username &nbsp;·&nbsp; End User</span>
        </div>
        <button class="nav-link" style="color:rgba(255,255,255,0.5)">Sign Out</button>
      </div>
    `;

    this.shadowRoot!.getElementById('hamburger')?.addEventListener('click', () => {
      this.menuOpen = !this.menuOpen;
      this.render();
    });

    this.shadowRoot!.querySelectorAll('[data-nav]').forEach((el) => {
      el.addEventListener('click', () => {
        const target = (el as HTMLElement).dataset['nav'];
        this.menuOpen = false;
        if (target === 'home')       window.location.hash = '#/';
        else if (target === 'connectors') window.location.hash = '#/connectors';
      });
    });
  }
}

customElements.define('mcp-navbar', McpNavbar);
