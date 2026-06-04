import {
  MCP_LOGO,
  ICON_DISCOVER, ICON_CONNECT, ICON_GOVERN,
  ICON_ZOOM_SM, ICON_JIRA_SM, ICON_CONFLUENCE_SM,
  ICON_SLACK_SM, ICON_GITHUB_SM, ICON_FIGMA_SM, ICON_SERVICENOW_SM,
} from '../assets';
import { CONNECTORS } from '../data';

/**
 * Home / landing page view.
 *
 * Sections:
 *   hero           — tagline with typewriter target, CTA buttons, floating graphic
 *   tools-strip    — logos of integrated tools
 *   feature-cards  — Discover / Connect / Govern
 *
 * The typewriter animation is started in mcp-app.ts bindEvents()
 * by targeting #typewriter-target after this HTML is injected.
 */
export function homeView(): string {
  return `
    <mcp-navbar active-page="home"></mcp-navbar>
    ${hero()}
    ${toolsStrip()}
    ${featureCards()}`;
}

// ── Sections ───────────────────────────────────────────────────────────────────

function hero(): string {
  return `
    <div class="hero page-enter">
      <div class="hero__content">
        <h1 class="hero__title">
          MCP connectors <br/>
          <span id="typewriter-target"><span class="cursor-blink">|</span></span>
        </h1>
        <p class="hero__desc">
          Browse trusted MCP connectors, link the tools your teams already use,
          and deploy governed integrations across every AI surface at WBD.
        </p>
        <div class="hero__ctas">
          <button class="hero__cta-primary" data-action="goto-connectors">
            Explore ${CONNECTORS.length} Connectors →
          </button>
          <button class="hero__cta-secondary">Publish Connector</button>
        </div>
        <div class="hero__trust">
          <div class="hero__trust-dot">✓</div>
          Verified by WBD Security
        </div>
      </div>
      <div class="hero__graphic">
        <div class="hero__graphic-inner">
          <div class="hero__graphic-radial"></div>
          <svg class="hero__glow-svg" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle class="hero__glow-track" cx="150" cy="150" r="138"/>
            <circle id="hero-glow-line" class="hero__glow-line" cx="150" cy="150" r="138"/>
          </svg>
          <img src="${MCP_LOGO}" alt="MCP" />
        </div>
      </div>
    </div>`;
}

function toolsStrip(): string {
  const logos: [string, string][] = [
    [ICON_ZOOM_SM, 'Zoom'], [ICON_JIRA_SM, 'Jira'], [ICON_CONFLUENCE_SM, 'Confluence'],
    [ICON_SLACK_SM, 'Slack'], [ICON_GITHUB_SM, 'Github'], [ICON_FIGMA_SM, 'Figma'],
    [ICON_SERVICENOW_SM, 'ServiceNow'],
  ];

  return `
    <div class="tools-strip">
      <div class="tools-strip__label">CONNECT TO THE TOOLS YOUR TEAMS ALREADY USE</div>
      <div class="tools-strip__logos">
        ${logos.map(([src, name]) => `
          <div class="tools-strip__logo-item">
            <img src="${src}" alt="${name}" />
            ${name}
          </div>`).join('')}
      </div>
    </div>`;
}

function featureCards(): string {
  const cards: [string, string, string, string][] = [
    [ICON_DISCOVER, '#e0e7ff', 'Discover',
     'Browse the marketplace by AI surface, business unit, or category. Open a connector to see its tools, owners, and data classification.'],
    [ICON_CONNECT,  '#eff6ff', 'Connect',
     'Authorize once with OAuth. Download a config file for Claude, Cursor, or Copilot and you\'re live in a minute.'],
    [ICON_GOVERN,   '#dcfce7', 'Govern',
     'Every connector goes through review for permissions, data class, and audit logging before it can be published.'],
  ];

  return `
    <div class="feature-cards">
      <p class="feature-cards__heading">One portal. Every governed connector.</p>
      <p class="feature-cards__subheading">
        From discovery to deployment, the platform keeps connectors safe to ship
        without slowing teams down.
      </p>
      <div class="feature-cards__grid">
        ${cards.map(([icon, bg, title, desc]) => `
          <div class="feature-card">
            <div class="feature-card__icon" style="background:${bg}">
              <img src="${icon}" alt="${title}" />
            </div>
            <div class="feature-card__title">${title}</div>
            <div class="feature-card__desc">${desc}</div>
          </div>`).join('')}
      </div>
    </div>`;
}
