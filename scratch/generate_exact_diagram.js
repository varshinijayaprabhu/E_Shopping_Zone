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
  constructor(id, name, width = 1300, height = 980) {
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
    <mxGraphModel dx="1200" dy="800" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="${this.width}" pageHeight="${this.height}" background="#121214" math="0" shadow="0">
      <root>
        <mxCell id="0" />
        <mxCell id="1" parent="0" />
${this.cells.join('\n')}
      </root>
    </mxGraphModel>
  </diagram>`;
  }
}

function buildExactDiagram() {
  const d = new DiagramBuilder('exact_architecture_diagram', 'E-ShoppingZone Architecture', 1300, 960);

  // Styles matching the screenshot
  const sUsers = 'rounded=1;whiteSpace=wrap;html=1;fillColor=#2A1E4A;strokeColor=#5B21B6;fontColor=#EDE9FE;fontStyle=1;fontSize=12;shadow=0;arcSize=10;';
  const sFrontend = 'rounded=1;whiteSpace=wrap;html=1;fillColor=#1E293B;strokeColor=#38BDF8;fontColor=#F0F9FF;fontStyle=1;fontSize=12;shadow=0;arcSize=10;';
  const sContainer = 'rounded=1;whiteSpace=wrap;html=1;fillColor=#18181B;strokeColor=#3F3F46;fontColor=#A1A1AA;fontSize=11;align=left;verticalAlign=top;spacingLeft=12;spacingTop=8;arcSize=8;dashed=0;';
  const sGateway = 'rounded=1;whiteSpace=wrap;html=1;fillColor=#262329;strokeColor=#F59E0B;fontColor=#FEF3C7;fontStyle=1;fontSize=12;shadow=0;arcSize=10;';
  const sEureka = 'rounded=1;whiteSpace=wrap;html=1;fillColor=#251E2E;strokeColor=#D946EF;fontColor=#FDF4FF;fontStyle=1;fontSize=12;shadow=0;arcSize=10;';
  const sService = 'rounded=1;whiteSpace=wrap;html=1;fillColor=#1F2024;strokeColor=#374151;fontColor=#F9FAFB;fontSize=11;fontStyle=1;shadow=0;arcSize=8;';
  const sDB = 'shape=cylinder3;whiteSpace=wrap;html=1;boundedLbl=1;backgroundOutline=1;size=10;fillColor=#1E2128;strokeColor=#374151;fontColor=#F3F4F6;fontSize=11;fontStyle=1;shadow=0;';
  const sEdge = 'edgeStyle=orthogonalEdgeStyle;rounded=1;orthogonalLoop=1;jettySize=auto;html=1;strokeWidth=1.5;strokeColor=#71717A;fontColor=#D4D4D8;fontSize=10;';

  // 1. Users Box (Top)
  const users = d.addVertex({
    id: 'users',
    value: `👥 Users (Customer / Merchant / Admin)`,
    style: sUsers,
    x: 500, y: 35, width: 260, height: 42
  });

  // 2. Frontend Web App
  const frontend = d.addVertex({
    id: 'frontend',
    value: `💻 Frontend Web App<br/><span style="font-weight:normal;font-size:11px;color:#94A3B8;">(React 18 • Port 5173)</span>`,
    style: sFrontend,
    x: 530, y: 125, width: 200, height: 55
  });

  // 3. Traffic & Routing Container
  const trafficBox = d.addVertex({
    id: 'traffic_box',
    value: `Traffic &amp; Routing`,
    style: sContainer,
    x: 420, y: 285, width: 420, height: 275
  });

  // API Gateway
  const gateway = d.addVertex({
    id: 'gateway',
    value: `🚪 API Gateway (Port 8080)<br/><span style="font-weight:normal;font-size:11px;color:#CBD5E1;">Single Entry Point &amp; Security</span>`,
    style: sGateway,
    x: 450, y: 330, width: 230, height: 60
  });

  // Eureka Server
  const eureka = d.addVertex({
    id: 'eureka',
    value: `📍 Eureka Server (Port 8761)<br/><span style="font-weight:normal;font-size:11px;color:#CBD5E1;">Service Registry</span>`,
    style: sEureka,
    x: 570, y: 470, width: 230, height: 60
  });

  // 4. Backend Microservices Container
  const microBox = d.addVertex({
    id: 'micro_box',
    value: `Backend Microservices (Spring Boot • Java 8)`,
    style: sContainer,
    x: 40, y: 615, width: 1180, height: 110
  });

  // 6 Services
  const svcList = [
    { id: 'svc_profile', val: `👤 Profile Service (:8081)<br/><span style="font-weight:normal;font-size:11px;color:#9CA3AF;">Login &amp; Users</span>`, x: 55 },
    { id: 'svc_product', val: `📦 Product Service (:8082)<br/><span style="font-weight:normal;font-size:11px;color:#9CA3AF;">Catalog &amp; Stock</span>`, x: 250 },
    { id: 'svc_cart',    val: `🛒 Cart Service (:8083)<br/><span style="font-weight:normal;font-size:11px;color:#9CA3AF;">Shopping Cart</span>`, x: 445 },
    { id: 'svc_order',   val: `📋 Order Service (:8084)<br/><span style="font-weight:normal;font-size:11px;color:#9CA3AF;">Checkout &amp; Orders</span>`, x: 640 },
    { id: 'svc_wallet',  val: `💳 Wallet Service (:8085)<br/><span style="font-weight:normal;font-size:11px;color:#9CA3AF;">Payments &amp; Balance</span>`, x: 835 },
    { id: 'svc_admin',   val: `🛡️ Admin Service (:8086)<br/><span style="font-weight:normal;font-size:11px;color:#9CA3AF;">Disputes &amp; Governance</span>`, x: 1030 }
  ];

  svcList.forEach(s => {
    d.addVertex({
      id: s.id,
      value: s.val,
      style: sService,
      x: s.x, y: 650, width: 175, height: 55
    });
  });

  // 5. Database Tier Container
  const dbBox = d.addVertex({
    id: 'db_box',
    value: `Database Tier (MySQL 8.4)`,
    style: sContainer,
    x: 170, y: 770, width: 920, height: 115
  });

  // 6 Databases
  const dbList = [
    { id: 'db_profile', name: 'profile_db', x: 190 },
    { id: 'db_product', name: 'product_db', x: 340 },
    { id: 'db_cart',    name: 'cart_db',    x: 490 },
    { id: 'db_order',   name: 'order_db',   x: 640 },
    { id: 'db_wallet',  name: 'wallet_db',  x: 790 },
    { id: 'db_admin',   name: 'admin_db',   x: 940 }
  ];

  dbList.forEach(db => {
    d.addVertex({
      id: db.id,
      value: db.name,
      style: sDB,
      x: db.x, y: 805, width: 110, height: 60
    });
  });

  // ---------------- CONNECTORS ----------------
  // Users -> Frontend
  d.addEdge({
    id: 'edge_users_fe',
    style: sEdge,
    source: 'users',
    target: 'frontend'
  });

  // Frontend -> API Gateway (with REST APIs label)
  d.addEdge({
    id: 'edge_fe_gw',
    value: 'REST APIs',
    style: `${sEdge}labelBackgroundColor=#18181B;`,
    source: 'frontend',
    target: 'gateway'
  });

  // Gateway <-> Eureka (Find Services)
  d.addEdge({
    id: 'edge_gw_eureka',
    value: 'Find Services',
    style: `${sEdge}labelBackgroundColor=#18181B;`,
    source: 'gateway',
    target: 'eureka',
    waypoints: [{ x: 685, y: 420 }]
  });

  // Gateway -> 6 Microservices (Fanning out exactly like the image)
  // 1. Profile Service
  d.addEdge({
    id: 'edge_gw_profile',
    style: sEdge,
    source: 'gateway',
    target: 'svc_profile',
    waypoints: [{ x: 470, y: 410 }, { x: 140, y: 410 }]
  });

  // 2. Product Service
  d.addEdge({
    id: 'edge_gw_product',
    style: sEdge,
    source: 'gateway',
    target: 'svc_product',
    waypoints: [{ x: 490, y: 425 }, { x: 335, y: 425 }]
  });

  // 3. Cart Service
  d.addEdge({
    id: 'edge_gw_cart',
    style: sEdge,
    source: 'gateway',
    target: 'svc_cart',
    waypoints: [{ x: 510, y: 440 }, { x: 530, y: 440 }]
  });

  // 4. Order Service
  d.addEdge({
    id: 'edge_gw_order',
    style: sEdge,
    source: 'gateway',
    target: 'svc_order',
    waypoints: [{ x: 530, y: 440 }, { x: 725, y: 440 }]
  });

  // 5. Wallet Service
  d.addEdge({
    id: 'edge_gw_wallet',
    style: sEdge,
    source: 'gateway',
    target: 'svc_wallet',
    waypoints: [{ x: 550, y: 425 }, { x: 920, y: 425 }]
  });

  // 6. Admin Service
  d.addEdge({
    id: 'edge_gw_admin',
    style: sEdge,
    source: 'gateway',
    target: 'svc_admin',
    waypoints: [{ x: 570, y: 410 }, { x: 1115, y: 410 }]
  });

  // Microservices -> Databases
  const sEdgeDb = 'edgeStyle=orthogonalEdgeStyle;rounded=1;orthogonalLoop=1;jettySize=auto;html=1;strokeWidth=1.5;strokeColor=#52525B;';
  
  d.addEdge({ id: 'edge_svc_db_1', style: sEdgeDb, source: 'svc_profile', target: 'db_profile', waypoints: [{ x: 140, y: 740 }, { x: 245, y: 740 }] });
  d.addEdge({ id: 'edge_svc_db_2', style: sEdgeDb, source: 'svc_product', target: 'db_product', waypoints: [{ x: 335, y: 740 }, { x: 395, y: 740 }] });
  d.addEdge({ id: 'edge_svc_db_3', style: sEdgeDb, source: 'svc_cart', target: 'db_cart', waypoints: [{ x: 530, y: 740 }, { x: 545, y: 740 }] });
  d.addEdge({ id: 'edge_svc_db_4', style: sEdgeDb, source: 'svc_order', target: 'db_order', waypoints: [{ x: 725, y: 740 }, { x: 695, y: 740 }] });
  d.addEdge({ id: 'edge_svc_db_5', style: sEdgeDb, source: 'svc_wallet', target: 'db_wallet', waypoints: [{ x: 920, y: 740 }, { x: 845, y: 740 }] });
  d.addEdge({ id: 'edge_svc_db_6', style: sEdgeDb, source: 'svc_admin', target: 'db_admin', waypoints: [{ x: 1115, y: 740 }, { x: 995, y: 740 }] });

  return d;
}

function run() {
  const d = buildExactDiagram();
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<mxfile host="app.diagrams.net" modified="${new Date().toISOString()}" agent="Antigravity Architecture Exporter" version="24.7.5" type="device">
${d.toXml()}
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

  console.log('Successfully written exact diagram matching the image!');
}

run();
