import './wbd-access-panel';

import { CONNECTORS, AI_SURFACES, type Connector } from '../data';
import { ICON_USERS, ICON_LOCK, ICON_LOCK_PG } from '../assets';
import { toolTag } from './ui/tags';
import { statusBadge } from './ui/badges';

/**
 * Connector detail page view.
 *
 * Composes:
 *   <wbd-access-panel>  — right-side access/install panel (Web Component)
 *   statusBadge()       — verified / restricted / pending / connected badge
 *   toolTag()           — read / write / locked tool pill
 *
 * Also exports:
 *   restrictedPageView()  — "Developer only" full-page guard
 *   notFoundView()        — 404 fallback
 */
export function detailView(connectorId: string, accessOverride?: string): string {
  const c = CONNECTORS.find((x) => x.id === connectorId);
  if (!c) return notFoundView();

  const accessState = accessOverride ?? c.access;

  return `
    <mcp-navbar active-page="connectors"></mcp-navbar>
    <div class="page-body page-enter">
      <div class="breadcrumb">
        <a class="breadcrumb__link" data-action="goto-connectors">Connectors</a>
        <span class="breadcrumb__sep">›</span>
        <span class="breadcrumb__current">${c.name}</span>
      </div>
      ${detailHero(c, accessState)}
      <div class="detail-bottom-row">
        ${metadataCard(c)}
        ${linksCard(c)}
      </div>
    </div>`;
}

export function restrictedPageView(): string {
  return `
    <mcp-navbar active-page="connectors"></mcp-navbar>
    <div class="restricted-page page-enter">
      <div class="restricted-page__inner">
        <div class="restricted-page__icon">
          <img src="${ICON_LOCK_PG}" alt="Restricted" />
        </div>
        <h1 class="restricted-page__title">Restricted page</h1>
        <p class="restricted-page__desc">This area is available to Developer users only.</p>
        <button class="btn btn--primary"
                style="width:auto;padding:12px 20px;border-radius:10px"
                data-action="goto-connectors">
          Back to Connectors
        </button>
      </div>
    </div>`;
}

export function notFoundView(): string {
  return `
    <mcp-navbar active-page="home"></mcp-navbar>
    <div class="restricted-page page-enter">
      <div class="restricted-page__inner">
        <h1 class="restricted-page__title">Page not found</h1>
        <button class="btn btn--primary"
                style="width:auto;padding:12px 20px"
                data-action="goto-connectors">
          Back to Connectors
        </button>
      </div>
    </div>`;
}

// ── Detail hero ────────────────────────────────────────────────────────────────

function detailHero(c: Connector, accessState: string): string {
  const isRestricted  = accessState === 'restricted';
  const readToolTags  = c.readTools.map((t)  => toolTag(t, isRestricted ? 'locked' : 'read')).join('');
  const writeToolTags = c.writeTools.map((t) => toolTag(t, isRestricted ? 'locked' : 'write')).join('');

  const previewWarning = isRestricted
    ? `<div class="preview-warning" style="margin:12px 0 0">
        <img src="${ICON_LOCK}" alt="" />
        Preview only — request access to install
       </div>` : '';

  return `
    <div class="detail-hero">
      <div class="detail-hero-inner">

        <!-- Left: logo + connector info + tools -->
        <div class="detail-hero-content">
          <div class="connector-logo-lg">
            <img src="${c.logo}" alt="${c.name}" />
          </div>

          <div class="detail-content">
            <div class="detail-meta">
              <img src="${ICON_USERS}" alt="" style="width:12px;height:12px;opacity:0.5" />
              <span>${c.installs} users</span>
              <span class="dot"></span>
              <span>Updated ${c.updatedAgo}</span>
            </div>

            <div class="detail-title-row">
              <h1>${c.name}</h1>
              ${statusBadge(accessState)}
            </div>

            <div class="detail-category">${c.category}</div>
            <div class="detail-desc">${c.description}</div>

            <div class="tools-section">
              <div class="tools-section__heading">
                Tools (${c.readTools.length + c.writeTools.length})
                <div class="tools-section__count-row">
                  <span class="tool-count tool-count--read">${c.readTools.length} read</span>
                  <span class="tool-count tool-count--write">${c.writeTools.length} write</span>
                </div>
              </div>
              ${previewWarning}
              <div class="tool-section-label">READ</div>
              <div class="tool-tags">${readToolTags}</div>
              <div class="tool-section-label">WRITE</div>
              <div class="tool-tags">${writeToolTags}</div>
            </div>
          </div>
        </div>

        <!-- Right: access/install panel — embedded in hero card -->
        <wbd-access-panel
          connector-id="${c.id}"
          state="${accessState}"
        ></wbd-access-panel>

      </div>
    </div>`;
}

// ── Cards ──────────────────────────────────────────────────────────────────────

function metadataCard(c: Connector): string {
  const fields: [string, string][] = [
    ['PUBLISHED BY',           c.publisher],
    ['PERMISSIONS',            'Read · Write'],
    ['DATA CLASSIFICATION',    c.dataClass],
    ['AUTHENTICATION',         c.auth],
    ['SUPPORTED ENVIRONMENTS', c.environments],
    ['AI SURFACES',            c.surfaces.map((s) => AI_SURFACES[s]?.label ?? s).join(', ')],
  ];

  return `
    <div class="detail-card detail-card--meta">
      <h2>Details</h2>
      <div class="detail-fields">
        ${fields.map(([label, value]) => `
          <div class="detail-field">
            <div class="detail-field__label">${label}</div>
            <div class="detail-field__value">${value}</div>
          </div>`).join('')}
      </div>
      <div class="detail-field detail-field--full">
        <div class="detail-field__label">CONNECTOR URL</div>
        <div class="detail-field__mono">${c.connectorUrl}</div>
      </div>
      <div class="divider"></div>
      <div class="owner-section">
        <div class="owner-section__label">OWNER</div>
        <div class="owner-section__row">
          <div class="owner-section__avatar">UN</div>
          <div>
            <div class="owner-section__name">UserName</div>
            <div class="owner-section__email">Username@wbd.com</div>
          </div>
        </div>
        <a class="owner-section__report">Report an issue →</a>
      </div>
    </div>`;
}

function linksCard(c: Connector): string {
  const links: [string, string][] = [
    ['DOCUMENTATION',  `https://docs.wbd.com/mcp/${c.id}`],
    ['SUPPORT',        `https://support.wbd.com/mcp/${c.id}`],
    ['PRIVACY POLICY', `https://policies.wbd.com/${c.id}-mcp`],
  ];

  return `
    <div class="detail-card detail-card--links">
      <h2>Links</h2>
      ${links.map(([label, href]) => `
        <div class="link-row">
          <div class="link-row__info">
            <div class="link-row__label">${label}</div>
            <div class="link-row__url">${href}</div>
          </div>
          <span class="link-row__arrow">↗</span>
        </div>`).join('')}
    </div>`;
}
