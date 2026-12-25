const fs = require('fs');
const path = require('path');
const { Resvg } = require('@resvg/resvg-js');

const DOCS_DIR = path.resolve(__dirname, '..', 'docs', 'architecture');
const ARTIFACT_DIR = 'C:/Users/varshj/.gemini/antigravity/brain/8bf52615-4824-4459-8635-b650a5086033';

function buildUsecaseSvg() {
  const w = 3400;
  const h = 2500;

  function xmlEscape(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  // Render Human or System Actor
  function renderActor(x, y, title, subtitle, color, iconType, isAbstract = false) {
    const boxW = 270;
    const boxH = 175;
    const centerX = x + boxW / 2;

    let graphic = '';
    if (iconType === 'system') {
      graphic = `
        <rect x="${centerX - 35}" y="${y + 18}" width="70" height="48" rx="8" fill="#18181b" stroke="${color}" stroke-width="2.5"/>
        <line x1="${centerX - 24}" y1="${y + 32}" x2="${centerX + 24}" y2="${y + 32}" stroke="${color}" stroke-width="2"/>
        <line x1="${centerX - 24}" y1="${y + 46}" x2="${centerX + 24}" y2="${y + 46}" stroke="${color}" stroke-width="2"/>
        <circle cx="${centerX + 18}" cy="${y + 32}" r="3" fill="#22c55e"/>
        <circle cx="${centerX + 18}" cy="${y + 46}" r="3" fill="#22c55e"/>
      `;
    } else {
      graphic = `
        <!-- Head -->
        <circle cx="${centerX}" cy="${y + 30}" r="17" fill="#18181b" stroke="${color}" stroke-width="2.8"/>
        <!-- Torso -->
        <line x1="${centerX}" y1="${y + 47}" x2="${centerX}" y2="${y + 84}" stroke="${color}" stroke-width="2.8"/>
        <!-- Arms -->
        <line x1="${centerX - 30}" y1="${y + 60}" x2="${centerX + 30}" y2="${y + 60}" stroke="${color}" stroke-width="2.8"/>
        <!-- Legs -->
        <line x1="${centerX}" y1="${y + 84}" x2="${centerX - 22}" y2="${y + 114}" stroke="${color}" stroke-width="2.8"/>
        <line x1="${centerX}" y1="${y + 84}" x2="${centerX + 22}" y2="${y + 114}" stroke="${color}" stroke-width="2.8"/>
      `;
    }

    return `
      <g id="actor-${title.replace(/[^a-zA-Z0-9]/g, '_')}">
        <rect x="${x}" y="${y}" width="${boxW}" height="${boxH}" rx="12" fill="#18181b" stroke="${color}" stroke-width="2.2" filter="drop-shadow(0 6px 14px rgba(0,0,0,0.5))"/>
        ${isAbstract ? `<text x="${centerX}" y="${y + 16}" fill="#a1a1aa" font-size="12" font-style="italic" text-anchor="middle">&lt;&lt;abstract actor&gt;&gt;</text>` : ''}
        ${graphic}
        <text x="${centerX}" y="${y + 138}" fill="#ffffff" font-size="19" font-weight="bold" text-anchor="middle">${xmlEscape(title)}</text>
        <text x="${centerX}" y="${y + 160}" fill="#94a3b8" font-size="13" font-weight="600" text-anchor="middle">${xmlEscape(subtitle)}</text>
      </g>
    `;
  }

  // Render UML Use Case Oval
  function renderUseCase(cx, cy, rx, ry, id, title, subline = '', color = '#38bdf8', bg = '#181f2c') {
    return `
      <g id="uc-${id}">
        <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${bg}" stroke="${color}" stroke-width="2.2" filter="drop-shadow(0 3px 6px rgba(0,0,0,0.4))"/>
        <text x="${cx}" y="${subline ? cy - 7 : cy + 6}" fill="#f8fafc" font-size="15" font-weight="bold" text-anchor="middle">${xmlEscape(title)}</text>
        ${subline ? `<text x="${cx}" y="${cy + 15}" fill="#94a3b8" font-size="12" font-weight="500" text-anchor="middle">${xmlEscape(subline)}</text>` : ''}
        <rect x="${cx - rx + 12}" y="${cy - ry - 11}" width="64" height="22" rx="4" fill="#090d16" stroke="${color}" stroke-width="1.2"/>
        <text x="${cx - rx + 44}" y="${cy - ry + 4}" fill="${color}" font-size="11.5" font-weight="bold" text-anchor="middle">${xmlEscape(id)}</text>
      </g>
    `;
  }

  // Render Subsystem Package Box
  function renderSubsystemBox(x, y, w, h, title, serviceBadge) {
    return `
      <g>
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#13161f" stroke="#334155" stroke-width="1.8"/>
        <!-- Header tab -->
        <rect x="${x}" y="${y}" width="${w}" height="42" rx="10" fill="#1e2433"/>
        <line x1="${x}" y1="${y + 42}" x2="${x + w}" y2="${y + 42}" stroke="#334155" stroke-width="1.5"/>
        <text x="${x + 20}" y="${y + 27}" fill="#f1f5f9" font-size="17" font-weight="bold">${xmlEscape(title)}</text>
        <rect x="${x + w - 190}" y="${y + 8}" width="175" height="26" rx="6" fill="#0b0e17" stroke="#475569" stroke-width="1"/>
        <text x="${x + w - 102}" y="${y + 25}" fill="#38bdf8" font-size="12.5" font-weight="600" text-anchor="middle">${xmlEscape(serviceBadge)}</text>
      </g>
    `;
  }

  // Render Relationship Line
  function renderRelationship(x1, y1, x2, y2, type = 'solid', label = '', labelX = null, labelY = null) {
    const mx = labelX !== null ? labelX : (x1 + x2) / 2;
    const my = labelY !== null ? labelY : (y1 + y2) / 2;

    let stroke = '#64748b';
    let dasharray = '';
    let markerEnd = '';

    if (type === 'include') {
      stroke = '#10b981';
      dasharray = 'stroke-dasharray="6,4"';
      markerEnd = 'marker-end="url(#arrow-include)"';
    } else if (type === 'extend') {
      stroke = '#f59e0b';
      dasharray = 'stroke-dasharray="6,4"';
      markerEnd = 'marker-end="url(#arrow-extend)"';
    } else if (type === 'generalization') {
      stroke = '#e2e8f0';
      markerEnd = 'marker-end="url(#triangle-gen)"';
    } else if (type === 'solid') {
      stroke = '#94a3b8';
    }

    let labelSvg = '';
    if (label) {
      const safeLabel = xmlEscape(label);
      const boxW = label.length * 8.2 + 20;
      labelSvg = `
        <rect x="${mx - boxW / 2}" y="${my - 13}" width="${boxW}" height="24" rx="5" fill="#090d16" stroke="${stroke}" stroke-width="1.2"/>
        <text x="${mx}" y="${my + 4}" fill="${stroke}" font-size="12" font-weight="bold" text-anchor="middle">${safeLabel}</text>
      `;
    }

    return `
      <g>
        <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="2" ${dasharray} ${markerEnd}/>
        ${labelSvg}
      </g>
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="background-color:#0b0d13;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;">
    <defs>
      <!-- <<include>> arrowhead (filled green) -->
      <marker id="arrow-include" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981"/>
      </marker>
      <!-- <<extend>> arrowhead (filled amber) -->
      <marker id="arrow-extend" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b"/>
      </marker>
      <!-- Generalization hollow closed triangle -->
      <marker id="triangle-gen" viewBox="0 0 14 14" refX="12" refY="7" markerWidth="9" markerHeight="9" orient="auto-start-reverse">
        <polygon points="0,1 12,7 0,13" fill="#18181b" stroke="#e2e8f0" stroke-width="1.8"/>
      </marker>
    </defs>

    <rect width="${w}" height="${h}" fill="#0b0d13"/>

    <!-- ==================== DIAGRAM HEADER ==================== -->
    <rect x="60" y="24" width="3280" height="85" rx="12" fill="#141824" stroke="#1e293b" stroke-width="2"/>
    <text x="100" y="62" fill="#ffffff" font-size="28" font-weight="bold" letter-spacing="0.5">E-ShoppingZone — Master UML Use Case Architecture Diagram</text>
    <text x="100" y="90" fill="#94a3b8" font-size="16">Complete Functional Decomposition: Actors, Generalization Hierarchy, 6 Microservice Boundaries, &lt;&lt;include&gt;&gt; &amp; &lt;&lt;extend&gt;&gt; Relationships</text>
    <rect x="2960" y="44" width="340" height="42" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>
    <text x="3130" y="70" fill="#38bdf8" font-size="15" font-weight="bold" text-anchor="middle">Capgemini Specification Compliant</text>

    <!-- ==================== SYSTEM BOUNDARY BOX ==================== -->
    <rect x="420" y="130" width="2560" height="2320" rx="16" fill="#0d1017" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="14,8"/>
    <rect x="450" y="145" width="460" height="36" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>
    <text x="680" y="169" fill="#f8fafc" font-size="16" font-weight="bold" text-anchor="middle">System Boundary: E-ShoppingZone Microservices Platform</text>

    <!-- ==================== PRIMARY ACTORS (LEFT) ==================== -->
    ${renderActor(80, 200, 'Guest / Visitor', 'Public Anonymous User', '#94a3b8', 'guest')}
    ${renderActor(80, 560, 'Registered User', 'Base User Account', '#a78bfa', 'customer', true)}
    ${renderActor(80, 1020, 'Customer', 'ROLE_CUSTOMER (Shopper)', '#38bdf8', 'customer')}
    ${renderActor(80, 1500, 'Merchant', 'ROLE_MERCHANT (Vendor)', '#10b981', 'merchant')}
    ${renderActor(80, 1980, 'Administrator', 'ROLE_ADMIN (Governance)', '#f43f5e', 'admin')}

    <!-- Actor Generalization Hierarchies (Inheritance) -->
    <!-- Customer specializes Registered User -->
    ${renderRelationship(215, 1020, 215, 735, 'generalization')}
    <!-- Merchant specializes Registered User -->
    ${renderRelationship(215, 1500, 215, 735, 'generalization')}

    <!-- ==================== SECONDARY EXTERNAL ACTORS (RIGHT) ==================== -->
    ${renderActor(3040, 310, 'GitHub OAuth 2.0', 'Social Identity Provider', '#c084fc', 'system')}
    ${renderActor(3040, 960, 'Razorpay Gateway', 'Financial Payment Processor', '#06b6d4', 'system')}
    ${renderActor(3040, 1660, 'Dispute SLA Daemon', 'Scheduled Background Timer', '#eab308', 'system')}

    <!-- ==================== ROW 1: SUBSYSTEM 1 (IDENTITY) & SUBSYSTEM 3 (CART) ==================== -->
    <!-- SUBSYSTEM 1: IDENTITY & PROFILE -->
    ${renderSubsystemBox(460, 200, 1200, 430, '1. Identity & Profile Subsystem', 'Profile Service (:8081)')}
    ${renderUseCase(710, 290, 185, 38, 'UC-01', 'Browse & Search Catalog', 'Public access without login', '#38bdf8')}
    ${renderUseCase(1210, 290, 180, 38, 'UC-02', 'Register Account', 'Customer / Merchant role', '#38bdf8')}
    ${renderUseCase(710, 410, 185, 38, 'UC-03', 'Login with Password', 'Issues JWT & RTR Cookie', '#38bdf8')}
    ${renderUseCase(1210, 410, 180, 38, 'UC-04', 'Login via GitHub OAuth', 'Social SSO Authorization', '#c084fc')}
    ${renderUseCase(710, 540, 185, 38, 'UC-05', 'View & Update Profile', 'Name, Email, Phone, Address', '#a78bfa')}
    ${renderUseCase(1210, 540, 180, 38, 'UC-06', 'Logout Session', 'Revoke Refresh Token Hash', '#a78bfa')}

    <!-- SUBSYSTEM 3: SHOPPING CART -->
    ${renderSubsystemBox(1720, 200, 1200, 430, '3. Shopping Cart Subsystem', 'Cart Service (:8083)')}
    ${renderUseCase(1970, 290, 185, 38, 'UC-07', 'Add Item to Cart', 'Persists customer items', '#38bdf8')}
    ${renderUseCase(2540, 290, 190, 38, 'UC-08', 'Update Qty / Remove Item', 'Increment, decrement, remove', '#38bdf8')}
    ${renderUseCase(1970, 430, 185, 38, 'UC-09', 'View Cart & Total', 'BigDecimal subtotal calculation', '#38bdf8')}
    ${renderUseCase(2540, 430, 200, 40, 'UC-10', 'Verify Live Price & Stock', 'Dynamic inter-service call', '#e2e8f0', '#1f2937')}
    ${renderUseCase(2250, 550, 190, 38, 'UC-11', 'Clear Cart on Checkout', 'Triggered post-order', '#e2e8f0', '#1f2937')}

    <!-- ==================== ROW 2: SUBSYSTEM 2 (PRODUCT) & SUBSYSTEM 4 (ORDER & SAGA) ==================== -->
    <!-- SUBSYSTEM 2: PRODUCT CATALOG & INVENTORY -->
    ${renderSubsystemBox(460, 660, 1200, 600, '2. Product Catalog & Inventory Subsystem', 'Product Service (:8082)')}
    ${renderUseCase(710, 750, 190, 38, 'UC-12', 'Filter Category & Price', 'Electronics, Books, Apparel...', '#38bdf8')}
    ${renderUseCase(1210, 750, 180, 38, 'UC-13', 'Create New Product', 'Title, Price, Stock & Image', '#10b981')}
    ${renderUseCase(710, 890, 190, 38, 'UC-14', 'Update Product & Stock', 'Anti-IDOR Ownership Enforced', '#10b981')}
    ${renderUseCase(1210, 890, 180, 38, 'UC-15', 'Deactivate / Delete Item', 'Soft-delete catalog product', '#10b981')}
    ${renderUseCase(960, 1030, 215, 40, 'UC-16', 'Reserve Stock Inventory', 'Hibernate Optimistic Locking', '#e2e8f0', '#1f2937')}
    ${renderUseCase(960, 1170, 215, 40, 'UC-17', 'Release Reserved Stock', 'Saga Compensating Rollback', '#f43f5e', '#291418')}

    <!-- SUBSYSTEM 4: ORDER & SAGA CHECKOUT -->
    ${renderSubsystemBox(1720, 660, 1200, 600, '4. Order Processing & Distributed Saga Subsystem', 'Order Service (:8084)')}
    ${renderUseCase(1970, 750, 195, 40, 'UC-18', 'Checkout & Place Order', 'Orchestrates Distributed Saga', '#38bdf8')}
    ${renderUseCase(2550, 750, 195, 40, 'UC-19', 'Process Payment Channel', 'Wallet, Razorpay, or COD', '#38bdf8')}
    ${renderUseCase(2150, 870, 170, 36, 'UC-20', 'Pay via Digital Wallet', 'Pre-authorized debit', '#38bdf8')}
    ${renderUseCase(2550, 870, 175, 36, 'UC-21', 'Pay via Razorpay Gateway', 'HMAC-SHA256 signature', '#06b6d4')}
    ${renderUseCase(2150, 970, 170, 36, 'UC-22', 'Pay Cash on Delivery (COD)', 'Instant order creation', '#38bdf8')}
    ${renderUseCase(2550, 970, 175, 36, 'UC-23', 'View Order History & Status', 'Live tracking / Snapshots', '#38bdf8')}
    ${renderUseCase(1970, 1090, 185, 38, 'UC-24', 'Cancel Placed Order', 'Customer order cancellation', '#38bdf8')}
    ${renderUseCase(2550, 1090, 205, 40, 'UC-25', 'Compensating Saga Rollback', 'Restores stock & refunds wallet', '#f43f5e', '#291418')}
    ${renderUseCase(2260, 1200, 210, 38, 'UC-26', 'View Merchant Orders', 'Orders containing seller items', '#10b981')}

    <!-- ==================== ROW 3: SUBSYSTEM 5 (WALLET) & SUBSYSTEM 6 (GOVERNANCE) ==================== -->
    <!-- SUBSYSTEM 5: DIGITAL WALLET & LEDGER -->
    ${renderSubsystemBox(460, 1290, 1200, 610, '5. Digital Wallet & Ledger Subsystem', 'Wallet Service (:8085)')}
    ${renderUseCase(710, 1380, 190, 38, 'UC-27', 'Check Wallet Balance', 'Real-time ledger summary', '#38bdf8')}
    ${renderUseCase(1210, 1380, 190, 38, 'UC-28', 'Deposit Funds into Wallet', 'Simulated deposit / Top-up', '#38bdf8')}
    ${renderUseCase(710, 1510, 200, 40, 'UC-29', 'Execute Pessimistic Debit', 'PESSIMISTIC_WRITE lock', '#e2e8f0', '#1f2937')}
    ${renderUseCase(1210, 1510, 200, 40, 'UC-30', 'Credit Refund to Ledger', 'Ledger before/after audit', '#e2e8f0', '#1f2937')}
    ${renderUseCase(960, 1640, 210, 38, 'UC-31', 'View Transaction Ledger', 'Immutable chronological audit', '#38bdf8')}
    ${renderUseCase(960, 1780, 210, 38, 'UC-32', 'Anti-Double-Spend Check', 'Idempotency key enforcement', '#e2e8f0', '#1f2937')}

    <!-- SUBSYSTEM 6: PLATFORM GOVERNANCE & DISPUTES -->
    ${renderSubsystemBox(1720, 1290, 1200, 610, '6. Platform Governance, Disputes & Audit', 'Admin Service (:8086)')}
    ${renderUseCase(1970, 1380, 195, 40, 'UC-33', 'Raise Order Dispute Ticket', 'Damaged/missing product', '#38bdf8')}
    ${renderUseCase(2550, 1380, 195, 40, 'UC-34', 'Merchant Dispute Response', 'Accept (Refund) or Reject', '#10b981')}
    ${renderUseCase(2260, 1490, 210, 40, 'UC-35', 'Auto-Escalate on SLA Timeout', 'Triggered after 2-min expiry', '#eab308', '#2e2305')}
    ${renderUseCase(2550, 1590, 200, 40, 'UC-36', 'Arbitrate & Resolve Dispute', 'Admin final resolution', '#f43f5e')}
    ${renderUseCase(1970, 1590, 195, 40, 'UC-37', 'Review Merchant Status', 'Approve, suspend, or ban', '#f43f5e')}
    ${renderUseCase(1970, 1710, 195, 40, 'UC-38', 'Executive KPI Dashboard', 'Orders, GMV & active users', '#f43f5e')}
    ${renderUseCase(2550, 1710, 200, 40, 'UC-39', 'Inspect System Audit Logs', 'Chronological admin action trail', '#f43f5e')}
    ${renderUseCase(2260, 1830, 210, 38, 'UC-40', 'Saga Reconciliation Trigger', 'Recovers stuck checkout sagas', '#f43f5e')}

    <!-- ==================== ASSOCIATIONS (ACTOR -> USE CASE) ==================== -->
    <!-- Guest Associations -->
    ${renderRelationship(350, 260, 525, 290, 'solid')} <!-- Guest -> UC-01 -->
    ${renderRelationship(350, 280, 1030, 290, 'solid')} <!-- Guest -> UC-02 -->
    ${renderRelationship(350, 310, 520, 750, 'solid')} <!-- Guest -> UC-12 -->

    <!-- Registered User (Base Actor) Associations -->
    ${renderRelationship(350, 610, 525, 410, 'solid')} <!-- RegUser -> UC-03 Login -->
    ${renderRelationship(350, 640, 525, 540, 'solid')} <!-- RegUser -> UC-05 Profile -->
    ${renderRelationship(350, 660, 1030, 540, 'solid')} <!-- RegUser -> UC-06 Logout -->

    <!-- Customer Associations -->
    ${renderRelationship(350, 1060, 1785, 290, 'solid')} <!-- Customer -> UC-07 Add Cart -->
    ${renderRelationship(350, 1070, 2350, 290, 'solid')} <!-- Customer -> UC-08 Update Cart -->
    ${renderRelationship(350, 1080, 1785, 430, 'solid')} <!-- Customer -> UC-09 View Cart -->
    ${renderRelationship(350, 1090, 1775, 750, 'solid')} <!-- Customer -> UC-18 Checkout -->
    ${renderRelationship(350, 1100, 2375, 970, 'solid')} <!-- Customer -> UC-23 Order History -->
    ${renderRelationship(350, 1110, 1785, 1090, 'solid')} <!-- Customer -> UC-24 Cancel Order -->
    ${renderRelationship(350, 1130, 520, 1380, 'solid')} <!-- Customer -> UC-27 Check Wallet -->
    ${renderRelationship(350, 1140, 1020, 1380, 'solid')} <!-- Customer -> UC-28 Deposit Wallet -->
    ${renderRelationship(350, 1150, 750, 1640, 'solid')} <!-- Customer -> UC-31 Ledger -->
    ${renderRelationship(350, 1160, 1775, 1380, 'solid')} <!-- Customer -> UC-33 Raise Dispute -->

    <!-- Merchant Associations -->
    ${renderRelationship(350, 1550, 1030, 750, 'solid')} <!-- Merchant -> UC-13 Create Product -->
    ${renderRelationship(350, 1570, 520, 890, 'solid')} <!-- Merchant -> UC-14 Update Product -->
    ${renderRelationship(350, 1590, 1030, 890, 'solid')} <!-- Merchant -> UC-15 Delete Product -->
    ${renderRelationship(350, 1610, 2050, 1200, 'solid')} <!-- Merchant -> UC-26 Merchant Orders -->
    ${renderRelationship(350, 1630, 2355, 1380, 'solid')} <!-- Merchant -> UC-34 Respond Dispute -->

    <!-- Administrator Associations -->
    ${renderRelationship(350, 2030, 525, 410, 'solid')} <!-- Admin -> UC-03 Login -->
    ${renderRelationship(350, 2050, 1775, 1590, 'solid')} <!-- Admin -> UC-37 Review Merchant -->
    ${renderRelationship(350, 2070, 2350, 1590, 'solid')} <!-- Admin -> UC-36 Arbitrate Dispute -->
    ${renderRelationship(350, 2090, 1775, 1710, 'solid')} <!-- Admin -> UC-38 Dashboard -->
    ${renderRelationship(350, 2110, 2350, 1710, 'solid')} <!-- Admin -> UC-39 Audit Logs -->
    ${renderRelationship(350, 2130, 2050, 1830, 'solid')} <!-- Admin -> UC-40 Reconcile Sagas -->

    <!-- Secondary External Actor Associations -->
    ${renderRelationship(3040, 390, 1390, 410, 'solid')} <!-- GitHub -> UC-04 -->
    ${renderRelationship(3040, 1040, 2725, 870, 'solid')} <!-- Razorpay -> UC-21 -->
    ${renderRelationship(3040, 1740, 2470, 1490, 'solid')} <!-- Dispute SLA Timer -> UC-35 -->

    <!-- ==================== <<include>> & <<extend>> DEPENDENCIES ==================== -->
    <!-- Login extends GitHub OAuth -->
    ${renderRelationship(895, 410, 1030, 410, 'extend', '<<extend>>')}

    <!-- Cart includes Verify Price/Stock -->
    ${renderRelationship(2045, 325, 2360, 410, 'include', '<<include>>')}
    ${renderRelationship(2460, 325, 2520, 390, 'include', '<<include>>')}

    <!-- Checkout includes: Stock Reservation, Payment, Cart Clear -->
    ${renderRelationship(1880, 788, 1175, 1030, 'include', '<<include>>', 1480, 920)} <!-- Checkout -> Reserve Stock -->
    ${renderRelationship(2165, 750, 2355, 750, 'include', '<<include>>')} <!-- Checkout -> Process Payment -->
    ${renderRelationship(1970, 710, 2150, 580, 'include', '<<include>>', 2040, 640)} <!-- Checkout -> Clear Cart -->

    <!-- Process Payment extends Payment Channels -->
    ${renderRelationship(2450, 788, 2240, 835, 'extend', '<<extend>>')} <!-- Process Payment -> Wallet Pay -->
    ${renderRelationship(2550, 790, 2550, 832, 'extend', '<<extend>>')} <!-- Process Payment -> Razorpay -->
    ${renderRelationship(2460, 790, 2240, 935, 'extend', '<<extend>>')} <!-- Process Payment -> COD -->

    <!-- Wallet Pay includes Pessimistic Lock Debit -->
    ${renderRelationship(2070, 905, 910, 1510, 'include', '<<include>>', 1450, 1240)}

    <!-- Order Cancellation includes Compensating Saga Rollback -->
    ${renderRelationship(2155, 1090, 2345, 1090, 'include', '<<include>>')}

    <!-- Compensating Rollback includes Wallet Refund & Stock Release -->
    ${renderRelationship(2380, 1128, 1410, 1510, 'include', '<<include>>', 1880, 1340)} <!-- Rollback -> Wallet Refund -->
    ${renderRelationship(2365, 1110, 1175, 1170, 'include', '<<include>>', 1740, 1150)} <!-- Rollback -> Release Stock -->

    <!-- Dispute Extensions & Inclusions -->
    ${renderRelationship(2460, 1418, 2350, 1455, 'extend', '<<extend>> (on 2-min expiry)')} <!-- Merchant Response -> Auto-Escalate -->
    ${renderRelationship(2360, 1528, 2450, 1555, 'extend', '<<extend>> (escalated)')} <!-- Auto-Escalate -> Admin Arbitrate -->

    <!-- ==================== EXECUTIVE UML LEGEND & INTEGRATION FOOTER ==================== -->
    <g transform="translate(460, 1950)">
      <rect width="2460" height="150" rx="10" fill="#141824" stroke="#334155" stroke-width="1.8"/>

      <!-- Legend Row 1: UML Syntactic Notations -->
      <text x="30" y="32" fill="#94a3b8" font-size="14" font-weight="bold">UML NOTATION SPECIFICATION:</text>

      <line x1="280" y1="28" x2="360" y2="28" stroke="#94a3b8" stroke-width="2"/>
      <text x="375" y="32" fill="#cbd5e1" font-size="13.5">Actor-Use Case Association</text>

      <line x1="640" y1="28" x2="720" y2="28" stroke="#e2e8f0" stroke-width="2" marker-end="url(#triangle-gen)"/>
      <text x="735" y="32" fill="#e2e8f0" font-size="13.5" font-weight="bold">Generalization (Inheritance)</text>

      <line x1="1020" y1="28" x2="1100" y2="28" stroke="#10b981" stroke-width="2" stroke-dasharray="6,4" marker-end="url(#arrow-include)"/>
      <text x="1115" y="32" fill="#10b981" font-size="13.5" font-weight="bold">&lt;&lt;include&gt;&gt; Mandatory Base Dependency</text>

      <line x1="1520" y1="28" x2="1600" y2="28" stroke="#f59e0b" stroke-width="2" stroke-dasharray="6,4" marker-end="url(#arrow-extend)"/>
      <text x="1615" y="32" fill="#f59e0b" font-size="13.5" font-weight="bold">&lt;&lt;extend&gt;&gt; Conditional / Optional Extension</text>

      <rect x="2020" y="18" width="22" height="18" rx="4" fill="#0d1017" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="4,2"/>
      <text x="2055" y="32" fill="#38bdf8" font-size="13.5">System Boundary</text>

      <!-- Divider line -->
      <line x1="30" y1="52" x2="2430" y2="52" stroke="#1e293b" stroke-width="1.5"/>

      <!-- Legend Row 2: Microservice Port & Color Reference -->
      <text x="30" y="82" fill="#94a3b8" font-size="14" font-weight="bold">MICROSERVICE SUBSYSTEM MAPPING:</text>

      <rect x="280" y="66" width="28" height="18" rx="4" fill="#181f2c" stroke="#38bdf8" stroke-width="2"/>
      <text x="318" y="80" fill="#f1f5f9" font-size="13"><b>Profile Svc (:8081)</b> — Identity &amp; OAuth</text>

      <rect x="650" y="66" width="28" height="18" rx="4" fill="#181f2c" stroke="#10b981" stroke-width="2"/>
      <text x="688" y="80" fill="#f1f5f9" font-size="13"><b>Product Svc (:8082)</b> — Catalog &amp; Stock</text>

      <rect x="1020" y="66" width="28" height="18" rx="4" fill="#181f2c" stroke="#38bdf8" stroke-width="2"/>
      <text x="1058" y="80" fill="#f1f5f9" font-size="13"><b>Cart Svc (:8083)</b> — Items &amp; Dynamic Price</text>

      <rect x="1440" y="66" width="28" height="18" rx="4" fill="#181f2c" stroke="#06b6d4" stroke-width="2"/>
      <text x="1478" y="80" fill="#f1f5f9" font-size="13"><b>Order Svc (:8084)</b> — Saga State Machine</text>

      <rect x="1870" y="66" width="28" height="18" rx="4" fill="#181f2c" stroke="#38bdf8" stroke-width="2"/>
      <text x="1908" y="80" fill="#f1f5f9" font-size="13"><b>Wallet Svc (:8085)</b> — Concurrency Ledger</text>

      <rect x="280" y="104" width="28" height="18" rx="4" fill="#181f2c" stroke="#f43f5e" stroke-width="2"/>
      <text x="318" y="118" fill="#f1f5f9" font-size="13"><b>Admin Svc (:8086)</b> — Governance &amp; Disputes</text>

      <rect x="650" y="104" width="28" height="18" rx="4" fill="#181f2c" stroke="#c084fc" stroke-width="2"/>
      <text x="688" y="118" fill="#f1f5f9" font-size="13"><b>GitHub OAuth</b> — Identity Provider</text>

      <rect x="1020" y="104" width="28" height="18" rx="4" fill="#181f2c" stroke="#06b6d4" stroke-width="2"/>
      <text x="1058" y="118" fill="#f1f5f9" font-size="13"><b>Razorpay</b> — Payment Gateway API</text>

      <rect x="1440" y="104" width="28" height="18" rx="4" fill="#181f2c" stroke="#eab308" stroke-width="2"/>
      <text x="1478" y="118" fill="#f1f5f9" font-size="13"><b>SLA Timer</b> — 2-Min Merchant Dispute SLA</text>
    </g>
  </svg>`;
}

async function run() {
  console.log('Generating Master UML Use Case Architecture Diagram...');

  const svgContent = buildUsecaseSvg();
  const svgPathDocs = path.join(DOCS_DIR, 'usecase_diagram.svg');
  const pngPathDocs = path.join(DOCS_DIR, 'usecase_diagram.png');
  const svgPathArtifact = path.join(ARTIFACT_DIR, 'usecase_diagram.svg');
  const pngPathArtifact = path.join(ARTIFACT_DIR, 'usecase_diagram.png');

  fs.writeFileSync(svgPathDocs, svgContent);
  fs.writeFileSync(svgPathArtifact, svgContent);

  const resvg = new Resvg(svgContent, {
    fitTo: { mode: 'width', value: 3400 }
  });
  const pngBuffer = resvg.render().asPng();

  fs.writeFileSync(pngPathDocs, pngBuffer);
  fs.writeFileSync(pngPathArtifact, pngBuffer);

  console.log(`Rendered: usecase_diagram.png (${(pngBuffer.length / 1024).toFixed(1)} KB at 3400px width) in docs/architecture and artifact folder.`);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
