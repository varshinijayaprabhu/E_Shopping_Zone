const fs = require('fs');
const path = require('path');
const { Resvg } = require('@resvg/resvg-js');

const DOCS_DIR = path.resolve(__dirname, '..', 'docs', 'architecture');
const ARTIFACT_DIR = 'C:/Users/varshj/.gemini/antigravity/brain/904670ac-c030-4234-9f25-2735a5b5c619';

function buildSimpleUMLSvg() {
  const w = 1500;
  const h = 1050;

  function esc(s) {
    if (!s) return '';
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function renderStickFigure(x, y, name, role = '') {
    return `
      <g id="actor-${name.replace(/[^a-zA-Z0-9]/g, '_')}">
        <!-- Head -->
        <circle cx="${x}" cy="${y}" r="18" fill="#ffffff" stroke="#111827" stroke-width="2.2"/>
        <!-- Torso -->
        <line x1="${x}" y1="${y + 18}" x2="${x}" y2="${y + 60}" stroke="#111827" stroke-width="2.2"/>
        <!-- Arms -->
        <line x1="${x - 28}" y1="${y + 32}" x2="${x + 28}" y2="${y + 32}" stroke="#111827" stroke-width="2.2"/>
        <!-- Legs -->
        <line x1="${x}" y1="${y + 60}" x2="${x - 22}" y2="${y + 95}" stroke="#111827" stroke-width="2.2"/>
        <line x1="${x}" y1="${y + 60}" x2="${x + 22}" y2="${y + 95}" stroke="#111827" stroke-width="2.2"/>
        <!-- Label -->
        <text x="${x}" y="${y + 120}" fill="#111827" font-size="16" font-weight="bold" font-family="'Segoe UI', Arial, sans-serif" text-anchor="middle">${esc(name)}</text>
        ${role ? `<text x="${x}" y="${y + 138}" fill="#4b5563" font-size="12" font-family="'Segoe UI', Arial, sans-serif" text-anchor="middle">${esc(role)}</text>` : ''}
      </g>
    `;
  }

  function renderSystemActor(x, y, name, role = '') {
    return `
      <g id="actor-${name.replace(/[^a-zA-Z0-9]/g, '_')}">
        <rect x="${x - 45}" y="${y}" width="90" height="60" rx="4" fill="#ffffff" stroke="#111827" stroke-width="2"/>
        <line x1="${x - 45}" y1="${y + 15}" x2="${x + 45}" y2="${y + 15}" stroke="#111827" stroke-width="1.5"/>
        <line x1="${x - 45}" y1="${y + 30}" x2="${x + 45}" y2="${y + 30}" stroke="#111827" stroke-width="1.5"/>
        <circle cx="${x + 30}" cy="${y + 45}" r="4" fill="#111827"/>
        <text x="${x}" y="${y + 85}" fill="#111827" font-size="15" font-weight="bold" font-family="'Segoe UI', Arial, sans-serif" text-anchor="middle">&lt;&lt;system&gt;&gt;</text>
        <text x="${x}" y="${y + 105}" fill="#111827" font-size="16" font-weight="bold" font-family="'Segoe UI', Arial, sans-serif" text-anchor="middle">${esc(name)}</text>
        ${role ? `<text x="${x}" y="${y + 125}" fill="#4b5563" font-size="12" font-family="'Segoe UI', Arial, sans-serif" text-anchor="middle">${esc(role)}</text>` : ''}
      </g>
    `;
  }

  function renderOval(cx, cy, rx, ry, text, subtext = '') {
    return `
      <g>
        <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#ffffff" stroke="#1f2937" stroke-width="1.8"/>
        <text x="${cx}" y="${subtext ? cy - 5 : cy + 5}" fill="#111827" font-size="14.5" font-weight="600" font-family="'Segoe UI', Arial, sans-serif" text-anchor="middle">${esc(text)}</text>
        ${subtext ? `<text x="${cx}" y="${cy + 15}" fill="#6b7280" font-size="11.5" font-family="'Segoe UI', Arial, sans-serif" text-anchor="middle">${esc(subtext)}</text>` : ''}
      </g>
    `;
  }

  function renderLine(x1, y1, x2, y2, type = 'solid', label = '') {
    let stroke = '#1f2937';
    let dash = '';
    let marker = '';

    if (type === 'include' || type === 'extend') {
      dash = 'stroke-dasharray="5,4"';
      marker = 'marker-end="url(#arrow)"';
    }

    let labelSvg = '';
    if (label) {
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2;
      const w = label.length * 7.5 + 10;
      labelSvg = `
        <rect x="${mx - w / 2}" y="${my - 10}" width="${w}" height="20" fill="#ffffff"/>
        <text x="${mx}" y="${my + 4}" fill="#1f2937" font-size="11.5" font-family="'Segoe UI', Arial, sans-serif" font-style="italic" text-anchor="middle">${label}</text>
      `;
    }

    return `
      <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="1.5" ${dash} ${marker}/>
      ${labelSvg}
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="background-color:#ffffff;font-family:'Segoe UI',Arial,sans-serif;">
    <defs>
      <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#1f2937"/>
      </marker>
    </defs>

    <!-- Clean White Background -->
    <rect width="${w}" height="${h}" fill="#ffffff"/>

    <!-- Header Title -->
    <text x="750" y="45" fill="#111827" font-size="24" font-weight="bold" font-family="'Segoe UI', Arial, sans-serif" text-anchor="middle">E-ShoppingZone — Use Case Diagram</text>
    <text x="750" y="70" fill="#6b7280" font-size="13.5" font-family="'Segoe UI', Arial, sans-serif" text-anchor="middle">Standard UML Functional Decomposition (Capgemini Case Study Specification)</text>

    <!-- ==================== SYSTEM BOUNDARY BOX ==================== -->
    <rect x="260" y="90" width="980" height="920" fill="#fcfcfd" stroke="#1f2937" stroke-width="2"/>
    <rect x="260" y="90" width="280" height="32" fill="#f3f4f6" stroke="#1f2937" stroke-width="1.5"/>
    <text x="275" y="112" fill="#111827" font-size="14" font-weight="bold" font-family="'Segoe UI', Arial, sans-serif">E-ShoppingZone System</text>

    <!-- ==================== ACTORS (CLEAN STICK FIGURES) ==================== -->
    <!-- Left Actors: Customer & Merchant -->
    ${renderStickFigure(120, 260, 'Customer', '(Shopper)')}
    ${renderStickFigure(120, 720, 'Merchant', '(Seller)')}

    <!-- Right Actors: Administrator & External Systems -->
    ${renderStickFigure(1380, 240, 'Administrator', '(Platform Admin)')}
    ${renderSystemActor(1380, 520, 'Payment Gateway', '(Razorpay / Wallet)')}
    ${renderSystemActor(1380, 780, 'GitHub OAuth', '(Social SSO Provider)')}

    <!-- ==================== USE CASE OVALS (CLEAN WHITE OVALS WITH BLACK BORDER) ==================== -->
    <!-- COLUMN 1: Customer & Core Shopping Use Cases (cx = 530) -->
    ${renderOval(530, 160, 140, 28, 'Search & Browse Products', 'Public / Category filter')}
    ${renderOval(530, 240, 140, 28, 'Registration & Login')}
    ${renderOval(530, 320, 135, 28, 'Manage Shopping Cart', 'Add, update quantity, remove')}
    ${renderOval(530, 410, 135, 28, 'Checkout & Place Order')}
    ${renderOval(530, 500, 140, 28, 'Track Order & History')}
    ${renderOval(530, 590, 135, 28, 'Cancel Placed Order')}
    ${renderOval(530, 680, 140, 28, 'Manage Digital Wallet', 'Check balance, deposit funds')}
    ${renderOval(530, 770, 135, 28, 'View & Update Profile')}
    ${renderOval(530, 860, 140, 28, 'Raise Order Dispute Ticket')}

    <!-- COLUMN 2: Merchant, Payment & Governance Use Cases (cx = 970) -->
    ${renderOval(970, 240, 145, 28, 'Review & Approve Merchants')}
    ${renderOval(970, 330, 145, 28, 'View Platform Reports / KPIs', 'Revenue, orders, user metrics')}
    ${renderOval(970, 410, 130, 28, 'Make Payment', 'Wallet / COD / Razorpay')}
    ${renderOval(970, 500, 130, 28, 'Refund Payment', 'Automated compensation')}
    ${renderOval(970, 610, 145, 28, 'Manage Products & Stock', 'Create, update, delete catalog')}
    ${renderOval(970, 700, 140, 28, 'View Merchant Orders', 'Fulfillment & item status')}
    ${renderOval(970, 800, 145, 28, 'Respond & Resolve Disputes', 'Accept refund or escalate')}
    ${renderOval(970, 920, 140, 28, 'Inspect System Audit Logs')}

    <!-- ==================== ASSOCIATIONS (SOLID STRAIGHT CLEAN LINES) ==================== -->
    <!-- Customer Associations -->
    ${renderLine(150, 300, 390, 160)} <!-- Customer -> Search & Browse -->
    ${renderLine(150, 310, 390, 240)} <!-- Customer -> Register & Login -->
    ${renderLine(150, 320, 395, 320)} <!-- Customer -> Manage Cart -->
    ${renderLine(150, 330, 395, 410)} <!-- Customer -> Place Order -->
    ${renderLine(150, 340, 390, 500)} <!-- Customer -> Track Order -->
    ${renderLine(150, 350, 395, 590)} <!-- Customer -> Cancel Order -->
    ${renderLine(150, 360, 390, 680)} <!-- Customer -> Manage Wallet -->
    ${renderLine(150, 370, 395, 770)} <!-- Customer -> Profile -->
    ${renderLine(150, 380, 390, 860)} <!-- Customer -> Raise Dispute -->

    <!-- Merchant Associations -->
    ${renderLine(150, 760, 390, 240)} <!-- Merchant -> Register & Login -->
    ${renderLine(150, 770, 825, 610)} <!-- Merchant -> Manage Products -->
    ${renderLine(150, 780, 830, 700)} <!-- Merchant -> View Orders -->
    ${renderLine(150, 790, 825, 800)} <!-- Merchant -> Resolve Disputes -->
    ${renderLine(150, 800, 395, 770)} <!-- Merchant -> Profile -->

    <!-- Administrator Associations -->
    ${renderLine(1350, 280, 1115, 240)} <!-- Admin -> Approve Merchants -->
    ${renderLine(1350, 290, 1115, 330)} <!-- Admin -> View Reports -->
    ${renderLine(1350, 310, 1115, 800)} <!-- Admin -> Arbitrate Disputes -->
    ${renderLine(1350, 320, 1110, 920)} <!-- Admin -> Inspect Audit Logs -->
    ${renderLine(1350, 270, 670, 240)}  <!-- Admin -> Login -->

    <!-- External Systems Associations -->
    ${renderLine(1335, 550, 1100, 410)} <!-- Payment Gateway -> Make Payment -->
    ${renderLine(1335, 570, 1100, 500)} <!-- Payment Gateway -> Refund Payment -->
    ${renderLine(1335, 810, 670, 240)}  <!-- GitHub OAuth -> Register & Login -->

    <!-- ==================== <<include>> & <<extend>> RELATIONSHIPS ==================== -->
    <!-- Checkout Place Order <<include>> Make Payment (Direct horizontal line!) -->
    ${renderLine(665, 410, 840, 410, 'include', '&lt;&lt;include&gt;&gt;')}

    <!-- Cancel Order <<include>> Refund Payment -->
    ${renderLine(665, 590, 840, 500, 'include', '&lt;&lt;include&gt;&gt;')}

    <!-- Dispute Ticket <<extend>> Resolve Dispute -->
    ${renderLine(670, 860, 825, 800, 'extend', '&lt;&lt;extend&gt;&gt;')}

    <!-- ==================== CLEAN UML LEGEND ==================== -->
    <g transform="translate(300, 955)">
      <rect width="900" height="42" fill="#ffffff" stroke="#9ca3af" stroke-width="1" rx="4"/>
      <text x="20" y="26" fill="#374151" font-size="12" font-weight="bold">UML Legend:</text>
      
      <line x1="120" y1="21" x2="170" y2="21" stroke="#1f2937" stroke-width="1.5"/>
      <text x="180" y="25" fill="#374151" font-size="12">Association</text>

      <line x1="300" y1="21" x2="350" y2="21" stroke="#1f2937" stroke-width="1.5" stroke-dasharray="5,4" marker-end="url(#arrow)"/>
      <text x="360" y="25" fill="#374151" font-size="12"><b>&lt;&lt;include&gt;&gt;</b> (Mandatory)</text>

      <line x1="520" y1="21" x2="570" y2="21" stroke="#1f2937" stroke-width="1.5" stroke-dasharray="5,4" marker-end="url(#arrow)"/>
      <text x="580" y="25" fill="#374151" font-size="12"><b>&lt;&lt;extend&gt;&gt;</b> (Optional / Event-driven)</text>

      <ellipse cx="760" cy="21" rx="18" ry="10" fill="#ffffff" stroke="#1f2937" stroke-width="1.2"/>
      <text x="790" y="25" fill="#374151" font-size="12">Use Case</text>
    </g>
  </svg>`;
}

async function run() {
  console.log('Generating Clean, Simple, Standard UML Use Case Diagram...');

  const svgContent = buildSimpleUMLSvg();
  const svgPathDocs = path.join(DOCS_DIR, 'usecase_diagram.svg');
  const pngPathDocs = path.join(DOCS_DIR, 'usecase_diagram.png');
  const svgPathArtifact = path.join(ARTIFACT_DIR, 'usecase_diagram.svg');
  const pngPathArtifact = path.join(ARTIFACT_DIR, 'usecase_diagram.png');

  fs.writeFileSync(svgPathDocs, svgContent);

  const resvg = new Resvg(svgContent, {
    fitTo: { mode: 'width', value: 2400 }
  });
  const pngBuffer = resvg.render().asPng();

  fs.writeFileSync(pngPathDocs, pngBuffer);

  try {
    fs.writeFileSync(svgPathArtifact, svgContent);
  } catch(e) {
    console.warn('Artifact SVG write skipped:', e.message);
  }

  try {
    fs.writeFileSync(pngPathArtifact, pngBuffer);
  } catch(e) {
    console.warn('Artifact PNG write skipped (locked):', e.message);
  }

  console.log(`Rendered: usecase_diagram.png (${(pngBuffer.length / 1024).toFixed(1)} KB) - Clean Standard White UML.`);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
