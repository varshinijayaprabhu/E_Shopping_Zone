const fs = require('fs');
const path = require('path');
const { Resvg } = require('@resvg/resvg-js');

const DOCS_DIR = path.resolve(__dirname, '..', 'docs', 'architecture');
const ARTIFACT_DIR = 'C:/Users/varshj/.gemini/antigravity/brain/b1b02e67-d7fc-4171-857a-01da5a40fe8f';

// Clean, simple, minimalist Mermaid-style Architecture SVG (matches user's dark theme)
function buildCleanArchitectureSvg() {
  const width = 1200;
  const height = 980;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" style="background-color:#1c1c1f;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Oxygen,Ubuntu,Cantarell,'Open Sans','Helvetica Neue',sans-serif;">
  <defs>
    <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#8e8e93"/>
    </marker>
  </defs>

  <!-- ==================== SUBGRAPH 1: CLIENT LAYER ==================== -->
  <rect x="40" y="30" width="1120" height="110" rx="6" fill="#222226" stroke="#3f3f46" stroke-width="1.2"/>
  <text x="55" y="52" fill="#a1a1aa" font-size="12" font-weight="600" letter-spacing="0.5">Client Layer</text>

  <!-- SPA Box -->
  <rect x="180" y="60" width="380" height="60" rx="5" fill="#2c2c30" stroke="#52525b" stroke-width="1.2"/>
  <text x="370" y="85" fill="#f4f4f5" font-size="13" font-weight="600" text-anchor="middle">React 18 + TypeScript SPA</text>
  <text x="370" y="105" fill="#a1a1aa" font-size="11" text-anchor="middle">(Port: 5173)</text>

  <!-- Postman Box -->
  <rect x="640" y="60" width="380" height="60" rx="5" fill="#2c2c30" stroke="#52525b" stroke-width="1.2"/>
  <text x="830" y="85" fill="#f4f4f5" font-size="13" font-weight="600" text-anchor="middle">Postman / Newman API Client</text>
  <text x="830" y="105" fill="#a1a1aa" font-size="11" text-anchor="middle">(Automated 37 Acceptance Tests)</text>

  <!-- Downward Line from Clients to Gateway -->
  <line x1="370" y1="120" x2="370" y2="185" stroke="#8e8e93" stroke-width="1.5" marker-end="url(#arrow)"/>
  <rect x="300" y="142" width="140" height="20" rx="3" fill="#222226" stroke="#3f3f46" stroke-width="1"/>
  <text x="370" y="156" fill="#d4d4d8" font-size="10" text-anchor="middle">HTTP REST / Cookies</text>

  <line x1="830" y1="120" x2="830" y2="185" stroke="#8e8e93" stroke-width="1.5" marker-end="url(#arrow)"/>
  <rect x="760" y="142" width="140" height="20" rx="3" fill="#222226" stroke="#3f3f46" stroke-width="1"/>
  <text x="830" y="156" fill="#d4d4d8" font-size="10" text-anchor="middle">HTTP REST / Bearer</text>

  <!-- ==================== SUBGRAPH 2: PERIMETER & DISCOVERY LAYER ==================== -->
  <rect x="40" y="185" width="1120" height="150" rx="6" fill="#222226" stroke="#3f3f46" stroke-width="1.2"/>
  <text x="55" y="207" fill="#a1a1aa" font-size="12" font-weight="600" letter-spacing="0.5">Edge &amp; Discovery Layer</text>

  <!-- API Gateway Box -->
  <rect x="80" y="220" width="600" height="95" rx="5" fill="#2c2c30" stroke="#52525b" stroke-width="1.2"/>
  <text x="380" y="244" fill="#f4f4f5" font-size="14" font-weight="600" text-anchor="middle">Spring Cloud Gateway (Port: 8080)</text>
  <text x="380" y="268" fill="#a1a1aa" font-size="12" text-anchor="middle">• Perimeter JWT Validation &amp; Token Relay (X-User-Id, X-User-Role)</text>
  <text x="380" y="288" fill="#a1a1aa" font-size="12" text-anchor="middle">• CORS Centralized Header Handling • Request Routing (lb://SERVICE-NAME)</text>
  <text x="380" y="306" fill="#a1a1aa" font-size="11" text-anchor="middle">• Distributed Tracing (X-Correlation-Id Injection)</text>

  <!-- Eureka Discovery Server Box -->
  <rect x="740" y="220" width="380" height="95" rx="5" fill="#2c2c30" stroke="#52525b" stroke-width="1.2"/>
  <text x="930" y="244" fill="#f4f4f5" font-size="14" font-weight="600" text-anchor="middle">Eureka Discovery Server (Port: 8761)</text>
  <text x="930" y="268" fill="#a1a1aa" font-size="12" text-anchor="middle">• Dynamic Instance Registration &amp; Heartbeats (30s)</text>
  <text x="930" y="288" fill="#a1a1aa" font-size="12" text-anchor="middle">• 90s Dead Node Eviction &amp; Self-Preservation Mode</text>
  <text x="930" y="306" fill="#a1a1aa" font-size="11" text-anchor="middle">• Cluster Dashboard on http://localhost:8761</text>

  <!-- Lookup Arrow between Gateway and Eureka -->
  <line x1="680" y1="267" x2="740" y2="267" stroke="#8e8e93" stroke-width="1.5" stroke-dasharray="4,3" marker-end="url(#arrow)"/>
  <rect x="688" y="255" width="44" height="18" rx="3" fill="#222226" stroke="#3f3f46" stroke-width="1"/>
  <text x="710" y="268" fill="#d4d4d8" font-size="9" text-anchor="middle">lookup</text>

  <!-- Connection: Gateway Down to Core Services -->
  <line x1="600" y1="335" x2="600" y2="390" stroke="#8e8e93" stroke-width="1.5" marker-end="url(#arrow)"/>
  <rect x="500" y="352" width="200" height="20" rx="3" fill="#222226" stroke="#3f3f46" stroke-width="1"/>
  <text x="600" y="366" fill="#d4d4d8" font-size="10" text-anchor="middle">Forward to lb://SERVICE-NAME</text>

  <!-- ==================== SUBGRAPH 3: CORE SERVICES LAYER ==================== -->
  <rect x="40" y="390" width="1120" height="290" rx="6" fill="#222226" stroke="#3f3f46" stroke-width="1.2"/>
  <text x="55" y="412" fill="#a1a1aa" font-size="12" font-weight="600" letter-spacing="0.5">Core Microservices Layer (Java 8 / Spring Boot 2.7)</text>

  <!-- Service 1: Profile Service -->
  <g transform="translate(60, 425)">
    <rect width="170" height="235" rx="5" fill="#2c2c30" stroke="#52525b" stroke-width="1.2"/>
    <text x="85" y="25" fill="#f4f4f5" font-size="12" font-weight="600" text-anchor="middle">Profile Service</text>
    <text x="85" y="42" fill="#a1a1aa" font-size="11" text-anchor="middle">(Port: 8081)</text>
    <line x1="10" y1="52" x2="160" y2="52" stroke="#3f3f46" stroke-width="1"/>
    <text x="14" y="72" fill="#d4d4d8" font-size="10">• User Registration</text>
    <text x="14" y="90" fill="#d4d4d8" font-size="10">• BCrypt Password</text>
    <text x="14" y="108" fill="#d4d4d8" font-size="10">• JWT Access Token</text>
    <text x="14" y="126" fill="#d4d4d8" font-size="10">• Refresh Token (RTR)</text>
    <text x="14" y="144" fill="#d4d4d8" font-size="10">• Replay Detection</text>
    <text x="14" y="162" fill="#d4d4d8" font-size="10">• GitHub OAuth 2.0</text>
    <text x="14" y="180" fill="#d4d4d8" font-size="10">• Profile CRUD</text>
    <rect x="10" y="198" width="150" height="26" rx="4" fill="#1c1c1f"/>
    <text x="85" y="214" fill="#a1a1aa" font-size="9" text-anchor="middle">/api/auth/**, /profile</text>
  </g>

  <!-- Service 2: Product Service -->
  <g transform="translate(245, 425)">
    <rect width="170" height="235" rx="5" fill="#2c2c30" stroke="#52525b" stroke-width="1.2"/>
    <text x="85" y="25" fill="#f4f4f5" font-size="12" font-weight="600" text-anchor="middle">Product Service</text>
    <text x="85" y="42" fill="#a1a1aa" font-size="11" text-anchor="middle">(Port: 8082)</text>
    <line x1="10" y1="52" x2="160" y2="52" stroke="#3f3f46" stroke-width="1"/>
    <text x="14" y="72" fill="#d4d4d8" font-size="10">• Catalog Browsing</text>
    <text x="14" y="90" fill="#d4d4d8" font-size="10">• Keyword Search</text>
    <text x="14" y="108" fill="#d4d4d8" font-size="10">• Category Filter</text>
    <text x="14" y="126" fill="#d4d4d8" font-size="10">• Merchant IDOR</text>
    <text x="14" y="144" fill="#d4d4d8" font-size="10">• Stock Reservation</text>
    <text x="14" y="162" fill="#d4d4d8" font-size="10">• Compensate Release</text>
    <text x="14" y="180" fill="#d4d4d8" font-size="10">• @Version Optimistic</text>
    <rect x="10" y="198" width="150" height="26" rx="4" fill="#1c1c1f"/>
    <text x="85" y="214" fill="#a1a1aa" font-size="9" text-anchor="middle">/api/products/**</text>
  </g>

  <!-- Service 3: Cart Service -->
  <g transform="translate(430, 425)">
    <rect width="170" height="235" rx="5" fill="#2c2c30" stroke="#52525b" stroke-width="1.2"/>
    <text x="85" y="25" fill="#f4f4f5" font-size="12" font-weight="600" text-anchor="middle">Cart Service</text>
    <text x="85" y="42" fill="#a1a1aa" font-size="11" text-anchor="middle">(Port: 8083)</text>
    <line x1="10" y1="52" x2="160" y2="52" stroke="#3f3f46" stroke-width="1"/>
    <text x="14" y="72" fill="#d4d4d8" font-size="10">• Customer Basket</text>
    <text x="14" y="90" fill="#d4d4d8" font-size="10">• Live Price Verify</text>
    <text x="14" y="108" fill="#d4d4d8" font-size="10">• Rejects Fake Prices</text>
    <text x="14" y="126" fill="#d4d4d8" font-size="10">• Quantity Updates</text>
    <text x="14" y="144" fill="#d4d4d8" font-size="10">• Line Subtotals</text>
    <text x="14" y="162" fill="#d4d4d8" font-size="10">• Total Calculation</text>
    <text x="14" y="180" fill="#d4d4d8" font-size="10">• Post-Order Clear</text>
    <rect x="10" y="198" width="150" height="26" rx="4" fill="#1c1c1f"/>
    <text x="85" y="214" fill="#a1a1aa" font-size="9" text-anchor="middle">/api/cart/**</text>
  </g>

  <!-- Service 4: Order Service -->
  <g transform="translate(615, 425)">
    <rect width="170" height="235" rx="5" fill="#2c2c30" stroke="#52525b" stroke-width="1.2"/>
    <text x="85" y="25" fill="#f4f4f5" font-size="12" font-weight="600" text-anchor="middle">Order Service</text>
    <text x="85" y="42" fill="#a1a1aa" font-size="11" text-anchor="middle">(Port: 8084)</text>
    <line x1="10" y1="52" x2="160" y2="52" stroke="#3f3f46" stroke-width="1"/>
    <text x="14" y="72" fill="#d4d4d8" font-size="10">• Pre-Persist Saga</text>
    <text x="14" y="90" fill="#d4d4d8" font-size="10">• PAYMENT_PENDING</text>
    <text x="14" y="108" fill="#d4d4d8" font-size="10">• Idempotent Dedupe</text>
    <text x="14" y="126" fill="#d4d4d8" font-size="10">• Price Snapshots</text>
    <text x="14" y="144" fill="#d4d4d8" font-size="10">• Razorpay HMAC</text>
    <text x="14" y="162" fill="#d4d4d8" font-size="10">• Background Worker</text>
    <text x="14" y="180" fill="#d4d4d8" font-size="10">• Status Lifecycle</text>
    <rect x="10" y="198" width="150" height="26" rx="4" fill="#1c1c1f"/>
    <text x="85" y="214" fill="#a1a1aa" font-size="9" text-anchor="middle">/api/orders/**</text>
  </g>

  <!-- Service 5: Wallet Service -->
  <g transform="translate(800, 425)">
    <rect width="170" height="235" rx="5" fill="#2c2c30" stroke="#52525b" stroke-width="1.2"/>
    <text x="85" y="25" fill="#f4f4f5" font-size="12" font-weight="600" text-anchor="middle">Wallet Service</text>
    <text x="85" y="42" fill="#a1a1aa" font-size="11" text-anchor="middle">(Port: 8085)</text>
    <line x1="10" y1="52" x2="160" y2="52" stroke="#3f3f46" stroke-width="1"/>
    <text x="14" y="72" fill="#d4d4d8" font-size="10">• Digital Ledger</text>
    <text x="14" y="90" fill="#d4d4d8" font-size="10">• SELECT FOR UPDATE</text>
    <text x="14" y="108" fill="#d4d4d8" font-size="10">• Zero Double-Spend</text>
    <text x="14" y="126" fill="#d4d4d8" font-size="10">• Balance Top-up</text>
    <text x="14" y="144" fill="#d4d4d8" font-size="10">• Bank Withdrawal</text>
    <text x="14" y="162" fill="#d4d4d8" font-size="10">• Idempotent Debit</text>
    <text x="14" y="180" fill="#d4d4d8" font-size="10">• Compensating Refund</text>
    <rect x="10" y="198" width="150" height="26" rx="4" fill="#1c1c1f"/>
    <text x="85" y="214" fill="#a1a1aa" font-size="9" text-anchor="middle">/api/wallet/**</text>
  </g>

  <!-- Service 6: Admin Service -->
  <g transform="translate(985, 425)">
    <rect width="170" height="235" rx="5" fill="#2c2c30" stroke="#52525b" stroke-width="1.2"/>
    <text x="85" y="25" fill="#f4f4f5" font-size="12" font-weight="600" text-anchor="middle">Admin Service</text>
    <text x="85" y="42" fill="#a1a1aa" font-size="11" text-anchor="middle">(Port: 8086)</text>
    <line x1="10" y1="52" x2="160" y2="52" stroke="#3f3f46" stroke-width="1"/>
    <text x="14" y="72" fill="#d4d4d8" font-size="10">• Platform KPIs</text>
    <text x="14" y="90" fill="#d4d4d8" font-size="10">• Big Numbers Dash</text>
    <text x="14" y="108" fill="#d4d4d8" font-size="10">• Merchant Review</text>
    <text x="14" y="126" fill="#d4d4d8" font-size="10">• Seller Fraud Ban</text>
    <text x="14" y="144" fill="#d4d4d8" font-size="10">• 2-Min Dispute SLA</text>
    <text x="14" y="162" fill="#d4d4d8" font-size="10">• Auto-Escalation</text>
    <text x="14" y="180" fill="#d4d4d8" font-size="10">• Immutable Audit</text>
    <rect x="10" y="198" width="150" height="26" rx="4" fill="#1c1c1f"/>
    <text x="85" y="214" fill="#a1a1aa" font-size="9" text-anchor="middle">/api/admin/**, /disputes</text>
  </g>

  <!-- Inter-service REST Arrows (Simple & clean) -->
  <line x1="430" y1="460" x2="415" y2="460" stroke="#8e8e93" stroke-width="1.2" marker-end="url(#arrow)"/>
  <text x="422" y="452" fill="#a1a1aa" font-size="8" text-anchor="middle">price</text>

  <line x1="615" y1="460" x2="600" y2="460" stroke="#8e8e93" stroke-width="1.2" marker-end="url(#arrow)"/>
  <text x="607" y="452" fill="#a1a1aa" font-size="8" text-anchor="middle">items</text>

  <line x1="785" y1="460" x2="800" y2="460" stroke="#8e8e93" stroke-width="1.2" marker-end="url(#arrow)"/>
  <text x="792" y="452" fill="#a1a1aa" font-size="8" text-anchor="middle">pay</text>

  <!-- ==================== SUBGRAPH 4: DATABASE LAYER ==================== -->
  <rect x="40" y="700" width="1120" height="135" rx="6" fill="#222226" stroke="#3f3f46" stroke-width="1.2"/>
  <text x="55" y="722" fill="#a1a1aa" font-size="12" font-weight="600" letter-spacing="0.5">Database Per Service Layer (MySQL 8.0 — Zero Cross-Database Foreign Keys)</text>

  <!-- DB 1 -->
  <g transform="translate(60, 735)">
    <rect width="170" height="85" rx="5" fill="#2c2c30" stroke="#52525b" stroke-width="1.2"/>
    <text x="85" y="24" fill="#f4f4f5" font-size="12" font-weight="600" text-anchor="middle">[( profile_db )]</text>
    <text x="85" y="44" fill="#a1a1aa" font-size="10" text-anchor="middle">users, user_roles</text>
    <text x="85" y="60" fill="#a1a1aa" font-size="10" text-anchor="middle">refresh_tokens</text>
  </g>
  <line x1="145" y1="660" x2="145" y2="735" stroke="#8e8e93" stroke-width="1.2" marker-end="url(#arrow)"/>

  <!-- DB 2 -->
  <g transform="translate(245, 735)">
    <rect width="170" height="85" rx="5" fill="#2c2c30" stroke="#52525b" stroke-width="1.2"/>
    <text x="85" y="24" fill="#f4f4f5" font-size="12" font-weight="600" text-anchor="middle">[( product_db )]</text>
    <text x="85" y="44" fill="#a1a1aa" font-size="10" text-anchor="middle">categories, products</text>
    <text x="85" y="60" fill="#a1a1aa" font-size="10" text-anchor="middle">inventory (@Version)</text>
  </g>
  <line x1="330" y1="660" x2="330" y2="735" stroke="#8e8e93" stroke-width="1.2" marker-end="url(#arrow)"/>

  <!-- DB 3 -->
  <g transform="translate(430, 735)">
    <rect width="170" height="85" rx="5" fill="#2c2c30" stroke="#52525b" stroke-width="1.2"/>
    <text x="85" y="24" fill="#f4f4f5" font-size="12" font-weight="600" text-anchor="middle">[( cart_db )]</text>
    <text x="85" y="44" fill="#a1a1aa" font-size="10" text-anchor="middle">carts (sessions)</text>
    <text x="85" y="60" fill="#a1a1aa" font-size="10" text-anchor="middle">cart_items</text>
  </g>
  <line x1="515" y1="660" x2="515" y2="735" stroke="#8e8e93" stroke-width="1.2" marker-end="url(#arrow)"/>

  <!-- DB 4 -->
  <g transform="translate(615, 735)">
    <rect width="170" height="85" rx="5" fill="#2c2c30" stroke="#52525b" stroke-width="1.2"/>
    <text x="85" y="24" fill="#f4f4f5" font-size="12" font-weight="600" text-anchor="middle">[( order_db )]</text>
    <text x="85" y="44" fill="#a1a1aa" font-size="10" text-anchor="middle">orders, order_items</text>
    <text x="85" y="60" fill="#a1a1aa" font-size="10" text-anchor="middle">payment_records</text>
  </g>
  <line x1="700" y1="660" x2="700" y2="735" stroke="#8e8e93" stroke-width="1.2" marker-end="url(#arrow)"/>

  <!-- DB 5 -->
  <g transform="translate(800, 735)">
    <rect width="170" height="85" rx="5" fill="#2c2c30" stroke="#52525b" stroke-width="1.2"/>
    <text x="85" y="24" fill="#f4f4f5" font-size="12" font-weight="600" text-anchor="middle">[( wallet_db )]</text>
    <text x="85" y="44" fill="#a1a1aa" font-size="10" text-anchor="middle">wallets (DECIMAL)</text>
    <text x="85" y="60" fill="#a1a1aa" font-size="10" text-anchor="middle">wallet_transactions</text>
  </g>
  <line x1="885" y1="660" x2="885" y2="735" stroke="#8e8e93" stroke-width="1.2" marker-end="url(#arrow)"/>

  <!-- DB 6 -->
  <g transform="translate(985, 735)">
    <rect width="170" height="85" rx="5" fill="#2c2c30" stroke="#52525b" stroke-width="1.2"/>
    <text x="85" y="24" fill="#f4f4f5" font-size="12" font-weight="600" text-anchor="middle">[( admin_db )]</text>
    <text x="85" y="44" fill="#a1a1aa" font-size="10" text-anchor="middle">dispute_tickets (2m)</text>
    <text x="85" y="60" fill="#a1a1aa" font-size="10" text-anchor="middle">admin_audit_logs</text>
  </g>
  <line x1="1070" y1="660" x2="1070" y2="735" stroke="#8e8e93" stroke-width="1.2" marker-end="url(#arrow)"/>

  <!-- ==================== SUBGRAPH 5: EXTERNAL SERVICES ==================== -->
  <rect x="40" y="855" width="1120" height="95" rx="6" fill="#222226" stroke="#3f3f46" stroke-width="1.2"/>
  <text x="55" y="877" fill="#a1a1aa" font-size="12" font-weight="600" letter-spacing="0.5">External Third-Party Integrations</text>

  <!-- Razorpay -->
  <rect x="80" y="888" width="500" height="50" rx="5" fill="#2c2c30" stroke="#52525b" stroke-width="1.2"/>
  <text x="330" y="910" fill="#f4f4f5" font-size="12" font-weight="600" text-anchor="middle">Razorpay Payment Gateway API (https://api.razorpay.com)</text>
  <text x="330" y="926" fill="#a1a1aa" font-size="10" text-anchor="middle">Order Intent • Checkout.js Modal • HMAC-SHA256 Signature Verification</text>

  <!-- GitHub OAuth -->
  <rect x="620" y="888" width="500" height="50" rx="5" fill="#2c2c30" stroke="#52525b" stroke-width="1.2"/>
  <text x="870" y="910" fill="#f4f4f5" font-size="12" font-weight="600" text-anchor="middle">GitHub OAuth 2.0 Social Login (https://github.com/login/oauth)</text>
  <text x="870" y="926" fill="#a1a1aa" font-size="10" text-anchor="middle">Authorization Code Grant • State CSRF Check • Account Linking</text>

  <line x1="700" y1="660" x2="700" y2="700" stroke="#8e8e93" stroke-width="1.2"/>
  <line x1="145" y1="660" x2="145" y2="700" stroke="#8e8e93" stroke-width="1.2"/>
</svg>`;
}

async function run() {
  const svg = buildCleanArchitectureSvg();
  const svgPathDocs = path.join(DOCS_DIR, 'architecture_diagram.svg');
  const pngPathDocs = path.join(DOCS_DIR, 'architecture_diagram.png');
  const svgPathArtifact = path.join(ARTIFACT_DIR, 'architecture_diagram.svg');
  const pngPathArtifact = path.join(ARTIFACT_DIR, 'architecture_diagram.png');

  fs.writeFileSync(svgPathDocs, svg);
  fs.writeFileSync(svgPathArtifact, svg);

  const resvg = new Resvg(svg, { fitTo: { mode: 'width', value: 1600 } });
  const pngBuffer = resvg.render().asPng();

  fs.writeFileSync(pngPathDocs, pngBuffer);
  fs.writeFileSync(pngPathArtifact, pngBuffer);

  console.log(`Clean architecture_diagram.png created successfully (${(pngBuffer.length / 1024).toFixed(1)} KB)!`);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
