const fs = require('fs');
const path = require('path');

function escapeXml(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

class DiagramBuilder {
  constructor(id, name, width = 1600, height = 1100) {
    this.id = id;
    this.name = name;
    this.width = width;
    this.height = height;
    this.cells = [];
    this.cellId = 2;
  }

  nextId() {
    return 'cell_' + (this.cellId++);
  }

  addVertex({ id, value, style, x, y, width, height, parent = '1' }) {
    const cid = id || this.nextId();
    const cell = `        <mxCell id="${cid}" value="${escapeXml(value)}" style="${style}" vertex="1" parent="${parent}">
          <mxGeometry x="${x}" y="${y}" width="${width}" height="${height}" as="geometry" />
        </mxCell>`;
    this.cells.push(cell);
    return cid;
  }

  addEdge({ id, value = '', style, source, target, parent = '1', waypoints = [] }) {
    const cid = id || this.nextId();
    let geometry = `<mxGeometry relative="1" as="geometry" />`;
    if (waypoints && waypoints.length > 0) {
      const pts = waypoints.map(pt => `<mxPoint x="${pt.x}" y="${pt.y}" />`).join('\n              ');
      geometry = `<mxGeometry relative="1" as="geometry">
            <Array as="points">
              ${pts}
            </Array>
          </mxGeometry>`;
    }
    const cell = `        <mxCell id="${cid}" value="${escapeXml(value)}" style="${style}" edge="1" parent="${parent}" source="${source}" target="${target}">
          ${geometry}
        </mxCell>`;
    this.cells.push(cell);
    return cid;
  }

  toXml() {
    return `  <diagram id="${this.id}" name="${escapeXml(this.name)}">
    <mxGraphModel dx="1200" dy="800" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="${this.width}" pageHeight="${this.height}" background="#FFFFFF" math="0" shadow="0">
      <root>
        <mxCell id="0" />
        <mxCell id="1" parent="0" />
${this.cells.join('\n')}
      </root>
    </mxGraphModel>
  </diagram>`;
  }
}

// =========================================================================
// TAB 1: SIMPLE & CLEAN SYSTEM ARCHITECTURE
// =========================================================================
function buildSimpleArchitecture() {
  const d = new DiagramBuilder('page_simple_architecture', 'System Architecture (Simple)', 1600, 1050);

  // Modern clean styles
  const sTitle = 'fillColor=#1E293B;strokeColor=none;fontColor=#FFFFFF;fontStyle=1;fontSize=18;rounded=1;shadow=1;';
  const sActor = 'fillColor=#EEF2FF;strokeColor=#6366F1;fontColor=#1E1B4B;fontStyle=1;fontSize=13;rounded=1;shadow=1;';
  const sFrontend = 'fillColor=#F0FDFA;strokeColor=#0D9488;fontColor=#134E4A;fontStyle=1;fontSize=14;rounded=1;shadow=1;';
  const sGateway = 'fillColor=#EFF6FF;strokeColor=#2563EB;fontColor=#1E3A8A;fontStyle=1;fontSize=14;rounded=1;shadow=1;';
  const sEureka = 'fillColor=#FAF5FF;strokeColor=#9333EA;fontColor=#581C87;fontStyle=1;fontSize=13;rounded=1;shadow=1;';
  const sService = 'fillColor=#FFFFFF;strokeColor=#94A3B8;strokeWidth=2;fontColor=#0F172A;rounded=1;shadow=1;';
  const sDB = 'shape=cylinder3;whiteSpace=wrap;html=1;boundedLbl=1;backgroundOutline=1;size=10;fillColor=#F8FAFC;strokeColor=#475569;strokeWidth=1.5;fontColor=#0F172A;shadow=1;';
  const sEdge = 'edgeStyle=orthogonalEdgeStyle;rounded=1;orthogonalLoop=1;jettySize=auto;html=1;strokeWidth=2;strokeColor=#64748B;fontSize=11;fontColor=#475569;';

  // Title
  d.addVertex({
    id: 'title',
    value: `<b>E-SHOPPING ZONE — SYSTEM ARCHITECTURE</b><br/><span style="font-size:12px;font-weight:normal;opacity:0.85;">React 18 Frontend • Spring Boot 2.7 Microservices • MySQL 8.4</span>`,
    style: sTitle,
    x: 50, y: 30, width: 1500, height: 60
  });

  // Layer 1: Users
  const userCustomer = d.addVertex({
    id: 'user_customer',
    value: `<b>Customer</b><br/><span style="font-size:11px;color:#6366F1;">Browse &amp; Shop</span>`,
    style: sActor,
    x: 200, y: 120, width: 220, height: 50
  });

  const userMerchant = d.addVertex({
    id: 'user_merchant',
    value: `<b>Merchant</b><br/><span style="font-size:11px;color:#6366F1;">Manage Products</span>`,
    style: sActor,
    x: 690, y: 120, width: 220, height: 50
  });

  const userAdmin = d.addVertex({
    id: 'user_admin',
    value: `<b>Admin</b><br/><span style="font-size:11px;color:#6366F1;">Disputes &amp; Governance</span>`,
    style: sActor,
    x: 1180, y: 120, width: 220, height: 50
  });

  // Layer 2: Frontend
  const frontend = d.addVertex({
    id: 'frontend',
    value: `<b>Frontend Web Application (React 18 + Vite)</b><br/><span style="font-size:12px;font-weight:normal;color:#0F766E;">Port 5173 • Single Page Application • Tailwind CSS • Axios</span>`,
    style: sFrontend,
    x: 100, y: 210, width: 1400, height: 60
  });

  // Layer 3: API Gateway & Eureka
  const gateway = d.addVertex({
    id: 'gateway',
    value: `<b>API Gateway (Spring Cloud Gateway)</b><br/><span style="font-size:12px;font-weight:normal;color:#1D4ED8;">Port 8080 • Single Entry Point • Routes Requests • JWT Security &amp; CORS</span>`,
    style: sGateway,
    x: 100, y: 310, width: 1000, height: 70
  });

  const eureka = d.addVertex({
    id: 'eureka',
    value: `<b>Eureka Discovery Server</b><br/><span style="font-size:12px;font-weight:normal;color:#7E22CE;">Port 8761 • Service Registry</span>`,
    style: sEureka,
    x: 1160, y: 310, width: 340, height: 70
  });

  // Layer 4: Microservices (6 Services)
  // X coordinates for 6 boxes across 1400 width:
  // Box width: 220, spacing: 16 -> total: 6 * 220 + 5 * 16 = 1320 + 80 = 1400
  const services = [
    { id: 'svc_profile', name: 'Profile Service', port: '8081', desc: 'Login, Register,<br/>JWT &amp; GitHub OAuth', color: '#2563EB', db: 'profile_db', dbTables: 'users, roles, tokens' },
    { id: 'svc_product', name: 'Product Service', port: '8082', desc: 'Products, Categories,<br/>Inventory Stock', color: '#059669', db: 'product_db', dbTables: 'products, inventory' },
    { id: 'svc_cart',    name: 'Cart Service',    port: '8083', desc: 'Shopping Cart,<br/>Items &amp; Subtotals', color: '#D97706', db: 'cart_db', dbTables: 'carts, cart_items' },
    { id: 'svc_order',   name: 'Order Service',   port: '8084', desc: 'Checkout Saga,<br/>Orders &amp; History', color: '#DC2626', db: 'order_db', dbTables: 'orders, order_items' },
    { id: 'svc_wallet',  name: 'Wallet Service',  port: '8085', desc: 'Wallet Balance,<br/>Payments &amp; Ledger', color: '#D97706', db: 'wallet_db', dbTables: 'wallets, transactions' },
    { id: 'svc_admin',   name: 'Admin Service',   port: '8086', desc: 'Disputes, Approvals<br/>&amp; Audit Logs', color: '#7C3AED', db: 'admin_db', dbTables: 'disputes, audit_logs' }
  ];

  const svcY = 460;
  const dbY = 700;
  const cardW = 215;
  const gap = 22;
  const startX = 100;

  services.forEach((s, i) => {
    const x = startX + i * (cardW + gap);

    // Microservice Box
    const sBox = d.addVertex({
      id: s.id,
      value: `<b style="font-size:14px;color:${s.color};">${s.name}</b><br/><span style="font-size:11px;background:#F1F5F9;padding:2px 6px;border-radius:4px;font-weight:bold;">Port ${s.port}</span><br/><br/><span style="font-size:11px;color:#475569;">${s.desc}</span>`,
      style: sService,
      x: x, y: svcY, width: cardW, height: 140
    });

    // Database Cylinder
    const dbBox = d.addVertex({
      id: 'db_' + s.id,
      value: `<b>${s.db}</b><br/><span style="font-size:10px;color:#64748B;">MySQL 8.4<br/>(${s.dbTables})</span>`,
      style: sDB,
      x: x + 15, y: dbY, width: cardW - 30, height: 110
    });

    // Gateway to Service
    d.addEdge({
      value: '',
      style: `${sEdge}strokeColor=${s.color};`,
      source: gateway,
      target: sBox
    });

    // Service to Database
    d.addEdge({
      value: 'JPA / JDBC',
      style: `${sEdge}strokeColor=#64748B;fontSize=10;`,
      source: sBox,
      target: dbBox
    });
  });

  // Connect Users -> Frontend
  d.addEdge({ value: '', style: `${sEdge}strokeColor=#6366F1;`, source: userCustomer, target: frontend });
  d.addEdge({ value: '', style: `${sEdge}strokeColor=#6366F1;`, source: userMerchant, target: frontend });
  d.addEdge({ value: '', style: `${sEdge}strokeColor=#6366F1;`, source: userAdmin, target: frontend });

  // Frontend -> Gateway
  d.addEdge({
    value: 'REST API Calls (JSON / Bearer Token)',
    style: `${sEdge}strokeColor=#2563EB;strokeWidth=3;fontColor=#1D4ED8;fontSize=12;fontStyle=1;`,
    source: frontend,
    target: gateway
  });

  // Eureka <-> Gateway
  d.addEdge({
    value: 'Service Lookup',
    style: `${sEdge}strokeColor=#9333EA;dashed=1;fontColor=#7E22CE;`,
    source: gateway,
    target: eureka
  });

  // Inter-service Key Links (Saga Flow)
  // Order -> Cart
  d.addEdge({
    value: '1. Get Cart',
    style: 'edgeStyle=orthogonalEdgeStyle;rounded=1;strokeColor=#D97706;strokeWidth=2;fontSize=10;fontColor=#B45309;',
    source: 'svc_order',
    target: 'svc_cart',
    waypoints: [{ x: 800, y: 620 }, { x: 650, y: 620 }]
  });

  // Order -> Product
  d.addEdge({
    value: '2. Reserve Stock',
    style: 'edgeStyle=orthogonalEdgeStyle;rounded=1;strokeColor=#059669;strokeWidth=2;fontSize=10;fontColor=#047857;',
    source: 'svc_order',
    target: 'svc_product',
    waypoints: [{ x: 820, y: 640 }, { x: 440, y: 640 }]
  });

  // Order -> Wallet
  d.addEdge({
    value: '3. Pay Wallet',
    style: 'edgeStyle=orthogonalEdgeStyle;rounded=1;strokeColor=#DC2626;strokeWidth=2;fontSize=10;fontColor=#B91C1C;',
    source: 'svc_order',
    target: 'svc_wallet'
  });

  // Legend box at the bottom
  d.addVertex({
    id: 'legend',
    value: `<b>Quick Summary:</b> <b>React Frontend (:5173)</b> sends all requests to <b>API Gateway (:8080)</b>. The Gateway looks up routes in <b>Eureka (:8761)</b> and forwards calls to the respective microservice. Each microservice owns its own isolated <b>MySQL database schema</b>.`,
    style: 'fillColor=#F8FAFC;strokeColor=#E2E8F0;fontColor=#475569;fontSize=12;rounded=1;align=center;',
    x: 100, y: 880, width: 1400, height: 50
  });

  return d;
}

// =========================================================================
// TAB 2: SIMPLE CHECKOUT FLOW (5 EASY STEPS)
// =========================================================================
function buildSimpleCheckout() {
  const d = new DiagramBuilder('page_simple_checkout', 'Checkout Flow (Simple)', 1400, 750);

  // Title
  d.addVertex({
    id: 'title2',
    value: `<b>HOW CHECKOUT WORKS (5 SIMPLE STEPS)</b><br/><span style="font-size:12px;font-weight:normal;opacity:0.85;">Distributed Transaction without complex locks (Saga Pattern)</span>`,
    style: 'fillColor=#1E293B;strokeColor=none;fontColor=#FFFFFF;fontStyle=1;fontSize=18;rounded=1;shadow=1;',
    x: 50, y: 30, width: 1300, height: 60
  });

  const stepStyle = 'fillColor=#FFFFFF;strokeColor=#2563EB;strokeWidth=2;fontColor=#0F172A;rounded=1;shadow=1;align=center;';
  const arrowStyle = 'edgeStyle=orthogonalEdgeStyle;rounded=1;strokeWidth=3;strokeColor=#2563EB;fontSize=12;fontColor=#1D4ED8;fontStyle=1;';

  const s1 = d.addVertex({
    id: 'step1',
    value: `<b style="font-size:15px;color:#2563EB;">Step 1: Click Checkout</b><br/><br/><span style="font-size:11px;color:#475569;">Customer submits order.<br/><b>Order Service</b> starts Saga.</span>`,
    style: stepStyle,
    x: 70, y: 150, width: 210, height: 110
  });

  const s2 = d.addVertex({
    id: 'step2',
    value: `<b style="font-size:15px;color:#D97706;">Step 2: Check Cart</b><br/><br/><span style="font-size:11px;color:#475569;"><b>Cart Service</b> validates items,<br/>quantities &amp; prices.</span>`,
    style: 'fillColor=#FFFFFF;strokeColor=#D97706;strokeWidth=2;fontColor=#0F172A;rounded=1;shadow=1;align=center;',
    x: 330, y: 150, width: 210, height: 110
  });

  const s3 = d.addVertex({
    id: 'step3',
    value: `<b style="font-size:15px;color:#059669;">Step 3: Reserve Stock</b><br/><br/><span style="font-size:11px;color:#475569;"><b>Product Service</b> reserves items.<br/><i>(Prevents overselling)</i></span>`,
    style: 'fillColor=#FFFFFF;strokeColor=#059669;strokeWidth=2;fontColor=#0F172A;rounded=1;shadow=1;align=center;',
    x: 590, y: 150, width: 210, height: 110
  });

  const s4 = d.addVertex({
    id: 'step4',
    value: `<b style="font-size:15px;color:#DC2626;">Step 4: Deduct Payment</b><br/><br/><span style="font-size:11px;color:#475569;"><b>Wallet Service</b> debits balance<br/><i>(or marks COD Pending)</i></span>`,
    style: 'fillColor=#FFFFFF;strokeColor=#DC2626;strokeWidth=2;fontColor=#0F172A;rounded=1;shadow=1;align=center;',
    x: 850, y: 150, width: 210, height: 110
  });

  const s5 = d.addVertex({
    id: 'step5',
    value: `<b style="font-size:15px;color:#059669;">Step 5: Order Placed!</b><br/><br/><span style="font-size:11px;color:#475569;">Order saved in database.<br/>Cart is cleared. Success! 🎉</span>`,
    style: 'fillColor=#ECFDF5;strokeColor=#059669;strokeWidth=2;fontColor=#064E3B;rounded=1;shadow=1;align=center;',
    x: 1110, y: 150, width: 210, height: 110
  });

  d.addEdge({ value: '', style: arrowStyle, source: s1, target: s2 });
  d.addEdge({ value: '', style: arrowStyle, source: s2, target: s3 });
  d.addEdge({ value: '', style: arrowStyle, source: s3, target: s4 });
  d.addEdge({ value: '', style: arrowStyle, source: s4, target: s5 });

  // Rollback branch
  const rollback = d.addVertex({
    id: 'rollback_box',
    value: `<b style="color:#DC2626;font-size:14px;">What if Payment Fails? (Compensating Rollback)</b><br/><br/><span style="font-size:12px;color:#475569;">If wallet balance is low, <b>Order Service automatically tells Product Service to release the reserved stock</b> and marks order <b>CANCELLED</b>. No money lost, no stock wasted.</span>`,
    style: 'fillColor=#FEF2F2;strokeColor=#F87171;strokeWidth=1.5;fontColor=#7F1D1D;rounded=1;align=center;shadow=1;',
    x: 330, y: 350, width: 730, height: 90
  });

  d.addEdge({
    value: 'If Low Balance',
    style: 'edgeStyle=orthogonalEdgeStyle;rounded=1;strokeWidth=2;strokeColor=#DC2626;dashed=1;fontSize=11;fontColor=#DC2626;',
    source: s4,
    target: rollback
  });

  return d;
}

// =========================================================================
// MAIN RUNNER
// =========================================================================
function generate() {
  const p1 = buildSimpleArchitecture();
  const p2 = buildSimpleCheckout();

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<mxfile host="app.diagrams.net" modified="${new Date().toISOString()}" agent="Antigravity Clean Generator" version="24.7.5" type="device">
${p1.toXml()}
${p2.toXml()}
</mxfile>`;

  const rootDir = path.resolve(__dirname, '..');
  const drawioPath = path.join(rootDir, 'E_Shopping_Zone_Architecture.drawio');
  const xmlPath = path.join(rootDir, 'E_Shopping_Zone_Architecture.xml');
  const docsPath = path.join(rootDir, 'docs', 'architecture', 'E_Shopping_Zone_Architecture.drawio');

  fs.writeFileSync(drawioPath, xml, 'utf8');
  fs.writeFileSync(xmlPath, xml, 'utf8');
  if (fs.existsSync(path.join(rootDir, 'docs', 'architecture'))) {
    fs.writeFileSync(docsPath, xml, 'utf8');
  }

  console.log('Successfully written simple drawio files!');
}

generate();
