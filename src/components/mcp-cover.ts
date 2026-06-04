// Figma source: Cover frame · node 1:5 · 1602×906
// WBD logo asset URL expires in 7 days from Figma MCP fetch
const WBD_LOGO_URL =
  'https://www.figma.com/api/mcp/asset/edd6d489-7261-499e-81c5-cfe64a807fd8';

const template = document.createElement('template');
template.innerHTML = `
  <style>
    :host {
      display: block;
      position: relative;
      width: 1602px;
      height: 906px;
      overflow: hidden;
    }

    /* Layered background — three rectangles from Figma (nodes 1:7, 1:8, 1:9) */
    .bg-layer-1 {
      position: absolute;
      inset: 0;
      background: var(--color-brand-bright, #005fff);
    }

    .bg-layer-2 {
      position: absolute;
      left: 0;
      top: 94px;
      width: 1445px;
      height: 812px;
      background: var(--color-primary, #0023b8);
    }

    .bg-layer-3 {
      position: absolute;
      left: 0;
      top: 151px;
      width: 1338px;
      height: 755px;
      background: var(--color-brand-deep, #060171);
    }

    /* Text — node 1:11 */
    .subtitle {
      position: absolute;
      left: 145px;
      top: 231px;
      width: 1047px;
      font-family: var(--font-family-display, 'Arial Black', sans-serif);
      font-size: var(--font-size-heading-xl, 40px);
      font-weight: var(--font-weight-medium, 500);
      color: var(--color-text-on-dark, #fff);
      line-height: normal;
      word-break: break-word;
    }

    /* Text — node 1:10 */
    .title {
      position: absolute;
      left: 145px;
      top: 300px;
      width: 1047px;
      font-family: var(--font-family-display, 'Arial Black', sans-serif);
      font-size: var(--font-size-display, 104px);
      font-weight: var(--font-weight-bold, 700);
      line-height: var(--line-height-display, 102px);
      color: var(--color-text-on-dark, #fff);
      word-break: break-word;
    }

    /* Logo — node 1:12 */
    .logo {
      position: absolute;
      left: 145px;
      top: 701px;
      width: 354px;
      height: 72px;
    }

    .logo img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      object-position: left center;
    }
  </style>

  <div class="bg-layer-1" aria-hidden="true"></div>
  <div class="bg-layer-2" aria-hidden="true"></div>
  <div class="bg-layer-3" aria-hidden="true"></div>

  <p class="subtitle">AI CoE</p>
  <h1 class="title">DEX - Workflows</h1>

  <div class="logo">
    <img src="${WBD_LOGO_URL}" alt="Warner Bros. Discovery" />
  </div>
`;

export class McpCover extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: 'open' });
    shadow.appendChild(template.content.cloneNode(true));
  }
}

customElements.define('mcp-cover', McpCover);
