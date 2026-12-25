const fs = require('fs');
const path = require('path');
const { Resvg } = require('@resvg/resvg-js');

const ARTIFACT_DIR = 'C:/Users/varshj/.gemini/antigravity/brain/b1b02e67-d7fc-4171-857a-01da5a40fe8f';
const DOCS_DIR = path.resolve(__dirname, '..', 'docs', 'architecture');

if (!fs.existsSync(DOCS_DIR)) {
  fs.mkdirSync(DOCS_DIR, { recursive: true });
}

// =========================================================================
// 1. ARCHITECTURE DIAGRAM SVG (1920 x 1080)
// =========================================================================
function buildArchitectureSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080" style="background:#0F172A;font-family:'Segoe UI',system-ui,-apple-system,sans-serif;">
  <defs>
    <linearGradient id="bgGlow" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1E293B"/>
      <stop offset="100%" stop-color="#0F172A"/>
    </linearGradient>
    <linearGradient id="blueGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#2563EB"/>
      <stop offset="100%" stop-color="#3B82F6"/>
    </linearGradient>
    <linearGradient id="amberGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#D97706"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
    <linearGradient id="emeraldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#059669"/>
      <stop offset="100%" stop-color="#10B981"/>
    </linearGradient>
    <linearGradient id="indigoGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#4F46E5"/>
      <stop offset="100%" stop-color="#6366F1"/>
    </linearGradient>
    <linearGradient id="roseGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#E11D48"/>
      <stop offset="100%" stop-color="#F43F5E"/>
    </linearGradient>
    <filter id="cardShadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#000000" flood-opacity="0.35"/>
    </filter>
    <marker id="arrowBlue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#3B82F6"/>
    </marker>
    <marker id="arrowEmerald" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#10B981"/>
    </marker>
    <marker id="arrowAmber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#F59E0B"/>
    </marker>
    <marker id="arrowIndigo" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#818CF8"/>
    </marker>
  </defs>

  
  <rect x="0" y="0" width="1920" height="90" fill="#1E293B"/>
  <rect x="0" y="86" width="1920" height="4" fill="url(#blueGrad)"/>
  <text x="60" y="45" fill="#38BDF8" font-size="14" font-weight="bold" letter-spacing="2">SYSTEM TOPOLOGY &amp; SERVICE INTERACTION</text>
  <text x="60" y="74" fill="#FFFFFF" font-size="26" font-weight="bold">E-ShoppingZone High-Level Microservices Architecture</text>
  <text x="1450" y="55" fill="#94A3B8" font-size="15" text-anchor="end">Java 8 • Spring Boot 2.7 • Spring Cloud • MySQL 8.0</text>

  
  <rect x="60" y="115" width="1800" height="110" rx="14" fill="#1E293B" stroke="#334155" stroke-width="1.5" filter="url(#cardShadow)"/>
  <rect x="60" y="115" width="180" height="110" rx="14" fill="#0F172A"/>
  <text x="150" y="165" fill="#64748B" font-size="13" font-weight="bold" text-anchor="middle" letter-spacing="1">TIER 1</text>
  <text x="150" y="190" fill="#94A3B8" font-size="15" font-weight="bold" text-anchor="middle">CLIENTS</text>

  
  <g transform="translate(280, 130)">
    <rect width="680" height="80" rx="10" fill="#0F172A" stroke="#3B82F6" stroke-width="2"/>
    <rect width="680" height="26" rx="10" fill="url(#blueGrad)"/>
    <text x="340" y="18" fill="#FFFFFF" font-size="13" font-weight="bold" text-anchor="middle">React 18 + TypeScript SPA (Vite 5.4, Port: 5173)</text>
    <text x="340" y="48" fill="#E2E8F0" font-size="13" text-anchor="middle">Customer Storefront, Merchant Admin Portal &amp; Live SLA Dispute Dashboard</text>
    <text x="340" y="68" fill="#60A5FA" font-size="11" text-anchor="middle">Axios HTTP Client • Tailwind CSS • Lucide Icons • Razorpay Checkout.js</text>
  </g>

  
  <g transform="translate(1000, 130)">
    <rect width="560" height="80" rx="10" fill="#0F172A" stroke="#64748B" stroke-width="2"/>
    <rect width="560" height="26" rx="10" fill="#334155"/>
    <text x="280" y="18" fill="#FFFFFF" font-size="13" font-weight="bold" text-anchor="middle">Postman &amp; Newman Test Client</text>
    <text x="280" y="48" fill="#CBD5E1" font-size="13" text-anchor="middle">Automated Regression Suites (37 Traceable Acceptance Criteria)</text>
    <text x="280" y="68" fill="#94A3B8" font-size="11" text-anchor="middle">CI/CD Automated API Verification • JWT Bearer Token Injection</text>
  </g>

  
  <line x1="960" y1="225" x2="960" y2="280" stroke="#3B82F6" stroke-width="3" marker-end="url(#arrowBlue)"/>
  <rect x="830" y="238" width="260" height="28" rx="6" fill="#1E293B" stroke="#3B82F6" stroke-width="1.2"/>
  <text x="960" y="257" fill="#60A5FA" font-size="12" font-weight="bold" text-anchor="middle">HTTP REST / JSON (Port 8080)</text>

  
  <rect x="60" y="285" width="1800" height="145" rx="14" fill="#1E293B" stroke="#334155" stroke-width="1.5" filter="url(#cardShadow)"/>
  <rect x="60" y="285" width="180" height="145" rx="14" fill="#0F172A"/>
  <text x="150" y="350" fill="#64748B" font-size="13" font-weight="bold" text-anchor="middle" letter-spacing="1">TIER 2</text>
  <text x="150" y="375" fill="#94A3B8" font-size="15" font-weight="bold" text-anchor="middle">EDGE &amp; REGISTRY</text>

  
  <g transform="translate(280, 300)">
    <rect width="900" height="115" rx="10" fill="#0F172A" stroke="#2563EB" stroke-width="2"/>
    <rect width="900" height="30" rx="10" fill="url(#blueGrad)"/>
    <text x="450" y="21" fill="#FFFFFF" font-size="15" font-weight="bold" text-anchor="middle">Spring Cloud API Gateway (Port: 8080) — Single Edge Ingress</text>
    <text x="450" y="55" fill="#E2E8F0" font-size="13" text-anchor="middle">• Reactive Perimeter JWT Validation Filter (Strips unverified headers, forwards trusted X-User-Id / X-User-Role)</text>
    <text x="450" y="78" fill="#E2E8F0" font-size="13" text-anchor="middle">• Dynamic Eureka Service Discovery Routing (lb://SERVICE-NAME) • Centralized CORS for http://localhost:5173</text>
    <text x="450" y="100" fill="#38BDF8" font-size="12" text-anchor="middle">• Distributed Tracing: Injects unique X-Correlation-Id on every inbound HTTP request</text>
  </g>

  
  <g transform="translate(1220, 300)">
    <rect width="600" height="115" rx="10" fill="#0F172A" stroke="#D97706" stroke-width="2"/>
    <rect width="600" height="30" rx="10" fill="url(#amberGrad)"/>
    <text x="300" y="21" fill="#FFFFFF" font-size="15" font-weight="bold" text-anchor="middle">Netflix Eureka Discovery Server (Port: 8761)</text>
    <text x="300" y="55" fill="#FEF3C7" font-size="13" text-anchor="middle">• Dynamic Microservice Registration &amp; Lookup Phonebook</text>
    <text x="300" y="78" fill="#FEF3C7" font-size="13" text-anchor="middle">• 30s Heartbeat Renewals with 90s Dead Node Eviction</text>
    <text x="300" y="100" fill="#FBBF24" font-size="12" text-anchor="middle">• Interactive Cluster Health Dashboard on http://localhost:8761</text>
  </g>

  
  <line x1="1180" y1="358" x2="1220" y2="358" stroke="#F59E0B" stroke-width="2.5" stroke-dasharray="6,4" marker-end="url(#arrowAmber)"/>
  <text x="1200" y="348" fill="#F59E0B" font-size="10" font-weight="bold" text-anchor="middle">LOOKUP</text>

  
  <line x1="960" y1="430" x2="960" y2="485" stroke="#818CF8" stroke-width="3" marker-end="url(#arrowIndigo)"/>
  <rect x="760" y="445" width="400" height="28" rx="6" fill="#1E293B" stroke="#818CF8" stroke-width="1.2"/>
  <text x="960" y="464" fill="#A5B4FC" font-size="12" font-weight="bold" text-anchor="middle">Dynamic Load-Balanced Routing (lb://SERVICE-NAME)</text>

  
  <rect x="60" y="490" width="1800" height="280" rx="14" fill="#1E293B" stroke="#334155" stroke-width="1.5" filter="url(#cardShadow)"/>
  <rect x="60" y="490" width="180" height="280" rx="14" fill="#0F172A"/>
  <text x="150" y="615" fill="#64748B" font-size="13" font-weight="bold" text-anchor="middle" letter-spacing="1">TIER 3</text>
  <text x="150" y="640" fill="#94A3B8" font-size="15" font-weight="bold" text-anchor="middle">BUSINESS</text>
  <text x="150" y="665" fill="#94A3B8" font-size="15" font-weight="bold" text-anchor="middle">SERVICES</text>

  
  <g transform="translate(260, 505)">
    <rect width="250" height="250" rx="10" fill="#0F172A" stroke="#4F46E5" stroke-width="2"/>
    <rect width="250" height="34" rx="10" fill="url(#indigoGrad)"/>
    <text x="125" y="23" fill="#FFFFFF" font-size="13" font-weight="bold" text-anchor="middle">Profile Svc (:8081)</text>
    <text x="12" y="58" fill="#A5B4FC" font-size="11" font-weight="bold">IDENTITY &amp; AUTH</text>
    <text x="12" y="80" fill="#CBD5E1" font-size="11">• Customer/Merchant Signup</text>
    <text x="12" y="100" fill="#CBD5E1" font-size="11">• BCrypt Password Hashing</text>
    <text x="12" y="120" fill="#CBD5E1" font-size="11">• JWT (15m) + Refresh (7d)</text>
    <text x="12" y="140" fill="#CBD5E1" font-size="11">• Token Rotation (RTR)</text>
    <text x="12" y="160" fill="#CBD5E1" font-size="11">• Replay Detection Session Wipe</text>
    <text x="12" y="180" fill="#CBD5E1" font-size="11">• GitHub OAuth 2.0 Client</text>
    <rect x="12" y="200" width="226" height="38" rx="6" fill="#1E293B"/>
    <text x="125" y="218" fill="#38BDF8" font-size="10" text-anchor="middle">POST /api/auth/login, /refresh</text>
    <text x="125" y="232" fill="#38BDF8" font-size="10" text-anchor="middle">GET, PUT /api/profile</text>
  </g>

  
  <g transform="translate(525, 505)">
    <rect width="250" height="250" rx="10" fill="#0F172A" stroke="#059669" stroke-width="2"/>
    <rect width="250" height="34" rx="10" fill="url(#emeraldGrad)"/>
    <text x="125" y="23" fill="#FFFFFF" font-size="13" font-weight="bold" text-anchor="middle">Product Svc (:8082)</text>
    <text x="12" y="58" fill="#6EE7B7" font-size="11" font-weight="bold">CATALOG &amp; STOCK</text>
    <text x="12" y="80" fill="#CBD5E1" font-size="11">• Unauthenticated Search</text>
    <text x="12" y="100" fill="#CBD5E1" font-size="11">• Category Tree &amp; Filters</text>
    <text x="12" y="120" fill="#CBD5E1" font-size="11">• Merchant Ownership (IDOR)</text>
    <text x="12" y="140" fill="#CBD5E1" font-size="11">• Stock Reservation Endpoint</text>
    <text x="12" y="160" fill="#CBD5E1" font-size="11">• Compensating Stock Release</text>
    <text x="12" y="180" fill="#CBD5E1" font-size="11">• Optimistic Lock (@Version)</text>
    <rect x="12" y="200" width="226" height="38" rx="6" fill="#1E293B"/>
    <text x="125" y="218" fill="#34D399" font-size="10" text-anchor="middle">GET /api/products, /search</text>
    <text x="125" y="232" fill="#34D399" font-size="10" text-anchor="middle">POST /api/products/reserve</text>
  </g>

  
  <g transform="translate(790, 505)">
    <rect width="250" height="250" rx="10" fill="#0F172A" stroke="#2563EB" stroke-width="2"/>
    <rect width="250" height="34" rx="10" fill="url(#blueGrad)"/>
    <text x="125" y="23" fill="#FFFFFF" font-size="13" font-weight="bold" text-anchor="middle">Cart Svc (:8083)</text>
    <text x="12" y="58" fill="#93C5FD" font-size="11" font-weight="bold">BASKET AGGREGATION</text>
    <text x="12" y="80" fill="#CBD5E1" font-size="11">• Customer Session Baskets</text>
    <text x="12" y="100" fill="#CBD5E1" font-size="11">• Live Authoritative Pricing</text>
    <text x="12" y="120" fill="#CBD5E1" font-size="11">• Price Tampering Rejection</text>
    <text x="12" y="140" fill="#CBD5E1" font-size="11">• Line Subtotals &amp; Grand Total</text>
    <text x="12" y="160" fill="#CBD5E1" font-size="11">• Quantity Adjustment</text>
    <text x="12" y="180" fill="#CBD5E1" font-size="11">• Post-Checkout Cart Clearance</text>
    <rect x="12" y="200" width="226" height="38" rx="6" fill="#1E293B"/>
    <text x="125" y="218" fill="#60A5FA" font-size="10" text-anchor="middle">GET, POST, DELETE /api/cart</text>
    <text x="125" y="232" fill="#60A5FA" font-size="10" text-anchor="middle">PUT /api/cart/items/{id}</text>
  </g>

  
  <g transform="translate(1055, 505)">
    <rect width="250" height="250" rx="10" fill="#0F172A" stroke="#D97706" stroke-width="2"/>
    <rect width="250" height="34" rx="10" fill="url(#amberGrad)"/>
    <text x="125" y="23" fill="#FFFFFF" font-size="13" font-weight="bold" text-anchor="middle">Order Svc (:8084)</text>
    <text x="12" y="58" fill="#FCD34D" font-size="11" font-weight="bold">SAGA ORCHESTRATOR</text>
    <text x="12" y="80" fill="#CBD5E1" font-size="11">• Pre-Persistence State Saga</text>
    <text x="12" y="100" fill="#CBD5E1" font-size="11">• PAYMENT_PENDING Safeguard</text>
    <text x="12" y="120" fill="#CBD5E1" font-size="11">• Immutable Price Snapshots</text>
    <text x="12" y="140" fill="#CBD5E1" font-size="11">• Razorpay HMAC Verification</text>
    <text x="12" y="160" fill="#CBD5E1" font-size="11">• Idempotent Deduplication</text>
    <text x="12" y="180" fill="#CBD5E1" font-size="11">• Background Reconciler (60s)</text>
    <rect x="12" y="200" width="226" height="38" rx="6" fill="#1E293B"/>
    <text x="125" y="218" fill="#FBBF24" font-size="10" text-anchor="middle">POST /api/orders/checkout</text>
    <text x="125" y="232" fill="#FBBF24" font-size="10" text-anchor="middle">POST /payment/razorpay/verify</text>
  </g>

  
  <g transform="translate(1320, 505)">
    <rect width="250" height="250" rx="10" fill="#0F172A" stroke="#059669" stroke-width="2"/>
    <rect width="250" height="34" rx="10" fill="url(#emeraldGrad)"/>
    <text x="125" y="23" fill="#FFFFFF" font-size="13" font-weight="bold" text-anchor="middle">Wallet Svc (:8085)</text>
    <text x="12" y="58" fill="#6EE7B7" font-size="11" font-weight="bold">FINANCIAL LEDGER</text>
    <text x="12" y="80" fill="#CBD5E1" font-size="11">• Double-Spend Prevention</text>
    <text x="12" y="100" fill="#CBD5E1" font-size="11">• SELECT ... FOR UPDATE Lock</text>
    <text x="12" y="120" fill="#CBD5E1" font-size="11">• Top-up &amp; Bank Withdrawal</text>
    <text x="12" y="140" fill="#CBD5E1" font-size="11">• Idempotent Payment Debit</text>
    <text x="12" y="160" fill="#CBD5E1" font-size="11">• Compensating Refund Credit</text>
    <text x="12" y="180" fill="#CBD5E1" font-size="11">• BigDecimal Precision Math</text>
    <rect x="12" y="200" width="226" height="38" rx="6" fill="#1E293B"/>
    <text x="125" y="218" fill="#34D399" font-size="10" text-anchor="middle">GET /api/wallet/balance</text>
    <text x="125" y="232" fill="#34D399" font-size="10" text-anchor="middle">POST /payment, /deposit, /refund</text>
  </g>

  
  <g transform="translate(1585, 505)">
    <rect width="250" height="250" rx="10" fill="#0F172A" stroke="#E11D48" stroke-width="2"/>
    <rect width="250" height="34" rx="10" fill="url(#roseGrad)"/>
    <text x="125" y="23" fill="#FFFFFF" font-size="13" font-weight="bold" text-anchor="middle">Admin Svc (:8086)</text>
    <text x="12" y="58" fill="#FDA4AF" font-size="11" font-weight="bold">GOVERNANCE &amp; SLA</text>
    <text x="12" y="80" fill="#CBD5E1" font-size="11">• Platform Big Numbers KPIs</text>
    <text x="12" y="100" fill="#CBD5E1" font-size="11">• Merchant Review &amp; Fraud Ban</text>
    <text x="12" y="120" fill="#CBD5E1" font-size="11">• 2-Minute Dispute SLA Timer</text>
    <text x="12" y="140" fill="#CBD5E1" font-size="11">• Background Auto-Escalation</text>
    <text x="12" y="160" fill="#CBD5E1" font-size="11">• Admin Dispute Refund Override</text>
    <text x="12" y="180" fill="#CBD5E1" font-size="11">• Immutable Audit Trail Logs</text>
    <rect x="12" y="200" width="226" height="38" rx="6" fill="#1E293B"/>
    <text x="125" y="218" fill="#F43F5E" font-size="10" text-anchor="middle">GET /api/admin/metrics</text>
    <text x="125" y="232" fill="#F43F5E" font-size="10" text-anchor="middle">POST /api/disputes/create, /resolve</text>
  </g>

  
  <path d="M 915 505 C 915 470, 650 470, 650 505" fill="none" stroke="#3B82F6" stroke-width="2" stroke-dasharray="4,3" marker-end="url(#arrowBlue)"/>
  <rect x="710" y="460" width="150" height="18" rx="4" fill="#0F172A" stroke="#3B82F6" stroke-width="1"/>
  <text x="785" y="473" fill="#60A5FA" font-size="9" text-anchor="middle">Get Live Price</text>

  <path d="M 1180 505 C 1180 470, 680 470, 680 505" fill="none" stroke="#10B981" stroke-width="2" stroke-dasharray="4,3" marker-end="url(#arrowEmerald)"/>
  <rect x="880" y="460" width="160" height="18" rx="4" fill="#0F172A" stroke="#10B981" stroke-width="1"/>
  <text x="960" y="473" fill="#34D399" font-size="9" text-anchor="middle">Reserve / Release Stock</text>

  <path d="M 1250 505 C 1250 470, 1445 470, 1445 505" fill="none" stroke="#F59E0B" stroke-width="2" stroke-dasharray="4,3" marker-end="url(#arrowAmber)"/>
  <rect x="1300" y="460" width="140" height="18" rx="4" fill="#0F172A" stroke="#F59E0B" stroke-width="1"/>
  <text x="1370" y="473" fill="#FBBF24" font-size="9" text-anchor="middle">Deduct / Refund Funds</text>

  
  <rect x="60" y="790" width="1800" height="130" rx="14" fill="#1E293B" stroke="#334155" stroke-width="1.5" filter="url(#cardShadow)"/>
  <rect x="60" y="790" width="180" height="130" rx="14" fill="#0F172A"/>
  <text x="150" y="850" fill="#64748B" font-size="13" font-weight="bold" text-anchor="middle" letter-spacing="1">TIER 4</text>
  <text x="150" y="875" fill="#94A3B8" font-size="15" font-weight="bold" text-anchor="middle">ISOLATED</text>
  <text x="150" y="900" fill="#94A3B8" font-size="15" font-weight="bold" text-anchor="middle">DATABASES</text>

  
  <g transform="translate(260, 805)">
    <rect width="250" height="100" rx="8" fill="#0F172A" stroke="#10B981" stroke-width="1.5"/>
    <text x="125" y="30" fill="#10B981" font-size="13" font-weight="bold" text-anchor="middle">[( MySQL )] profile_db</text>
    <text x="125" y="55" fill="#E2E8F0" font-size="11" text-anchor="middle">users • user_roles</text>
    <text x="125" y="75" fill="#94A3B8" font-size="11" text-anchor="middle">refresh_tokens</text>
  </g>
  <line x1="385" y1="755" x2="385" y2="805" stroke="#10B981" stroke-width="2" marker-end="url(#arrowEmerald)"/>

  <g transform="translate(525, 805)">
    <rect width="250" height="100" rx="8" fill="#0F172A" stroke="#10B981" stroke-width="1.5"/>
    <text x="125" y="30" fill="#10B981" font-size="13" font-weight="bold" text-anchor="middle">[( MySQL )] product_db</text>
    <text x="125" y="55" fill="#E2E8F0" font-size="11" text-anchor="middle">categories • products</text>
    <text x="125" y="75" fill="#94A3B8" font-size="11" text-anchor="middle">inventory (@Version)</text>
  </g>
  <line x1="650" y1="755" x2="650" y2="805" stroke="#10B981" stroke-width="2" marker-end="url(#arrowEmerald)"/>

  <g transform="translate(790, 805)">
    <rect width="250" height="100" rx="8" fill="#0F172A" stroke="#10B981" stroke-width="1.5"/>
    <text x="125" y="30" fill="#10B981" font-size="13" font-weight="bold" text-anchor="middle">[( MySQL )] cart_db</text>
    <text x="125" y="55" fill="#E2E8F0" font-size="11" text-anchor="middle">carts (customer session)</text>
    <text x="125" y="75" fill="#94A3B8" font-size="11" text-anchor="middle">cart_items</text>
  </g>
  <line x1="915" y1="755" x2="915" y2="805" stroke="#10B981" stroke-width="2" marker-end="url(#arrowEmerald)"/>

  <g transform="translate(1055, 805)">
    <rect width="250" height="100" rx="8" fill="#0F172A" stroke="#10B981" stroke-width="1.5"/>
    <text x="125" y="30" fill="#10B981" font-size="13" font-weight="bold" text-anchor="middle">[( MySQL )] order_db</text>
    <text x="125" y="55" fill="#E2E8F0" font-size="11" text-anchor="middle">orders • order_items</text>
    <text x="125" y="75" fill="#94A3B8" font-size="11" text-anchor="middle">payment_records</text>
  </g>
  <line x1="1180" y1="755" x2="1180" y2="805" stroke="#10B981" stroke-width="2" marker-end="url(#arrowEmerald)"/>

  <g transform="translate(1320, 805)">
    <rect width="250" height="100" rx="8" fill="#0F172A" stroke="#10B981" stroke-width="1.5"/>
    <text x="125" y="30" fill="#10B981" font-size="13" font-weight="bold" text-anchor="middle">[( MySQL )] wallet_db</text>
    <text x="125" y="55" fill="#E2E8F0" font-size="11" text-anchor="middle">wallets (DECIMAL(12,2))</text>
    <text x="125" y="75" fill="#94A3B8" font-size="11" text-anchor="middle">wallet_transactions</text>
  </g>
  <line x1="1445" y1="755" x2="1445" y2="805" stroke="#10B981" stroke-width="2" marker-end="url(#arrowEmerald)"/>

  <g transform="translate(1585, 805)">
    <rect width="250" height="100" rx="8" fill="#0F172A" stroke="#10B981" stroke-width="1.5"/>
    <text x="125" y="30" fill="#10B981" font-size="13" font-weight="bold" text-anchor="middle">[( MySQL )] admin_db</text>
    <text x="125" y="55" fill="#E2E8F0" font-size="11" text-anchor="middle">dispute_tickets (2m SLA)</text>
    <text x="125" y="75" fill="#94A3B8" font-size="11" text-anchor="middle">admin_audit_logs</text>
  </g>
  <line x1="1710" y1="755" x2="1710" y2="805" stroke="#10B981" stroke-width="2" marker-end="url(#arrowEmerald)"/>

  
  <rect x="60" y="935" width="1800" height="95" rx="14" fill="#1E293B" stroke="#334155" stroke-width="1.5" filter="url(#cardShadow)"/>
  <rect x="60" y="935" width="180" height="95" rx="14" fill="#0F172A"/>
  <text x="150" y="980" fill="#64748B" font-size="13" font-weight="bold" text-anchor="middle" letter-spacing="1">TIER 5</text>
  <text x="150" y="1005" fill="#94A3B8" font-size="15" font-weight="bold" text-anchor="middle">EXTERNAL</text>

  
  <g transform="translate(280, 948)">
    <rect width="680" height="70" rx="10" fill="#0F172A" stroke="#3B82F6" stroke-width="2"/>
    <text x="340" y="28" fill="#60A5FA" font-size="15" font-weight="bold" text-anchor="middle">Razorpay Payment Gateway API (https://api.razorpay.com)</text>
    <text x="340" y="52" fill="#CBD5E1" font-size="12" text-anchor="middle">Phase 1: Server Intent • Phase 2: Checkout.js Modal • Phase 3: HMAC-SHA256 Cryptographic Verification</text>
  </g>

  
  <g transform="translate(1000, 948)">
    <rect width="680" height="70" rx="10" fill="#0F172A" stroke="#818CF8" stroke-width="2"/>
    <text x="340" y="28" fill="#A5B4FC" font-size="15" font-weight="bold" text-anchor="middle">GitHub OAuth 2.0 Identity Provider (https://github.com/login/oauth)</text>
    <text x="340" y="52" fill="#CBD5E1" font-size="12" text-anchor="middle">Standard Authorization Code Grant with State Parameter CSRF Verification &amp; Profile Auto-Linking</text>
  </g>

  
  <text x="960" y="1060" fill="#64748B" font-size="12" text-anchor="middle">E-ShoppingZone Enterprise Microservices Platform Architecture • Strict Database-per-Service • Java 8 Baseline • 80%+ Test Coverage Target</text>
</svg>`;
}

// =========================================================================
// 2. ER DIAGRAM SVG (1920 x 1080)
// =========================================================================
function buildErSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080" style="background:#0F172A;font-family:'Segoe UI',system-ui,-apple-system,sans-serif;">
  <defs>
    <linearGradient id="blueGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#2563EB"/>
      <stop offset="100%" stop-color="#3B82F6"/>
    </linearGradient>
    <linearGradient id="emeraldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#059669"/>
      <stop offset="100%" stop-color="#10B981"/>
    </linearGradient>
    <linearGradient id="indigoGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#4F46E5"/>
      <stop offset="100%" stop-color="#6366F1"/>
    </linearGradient>
    <linearGradient id="amberGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#D97706"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
    <linearGradient id="roseGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#E11D48"/>
      <stop offset="100%" stop-color="#F43F5E"/>
    </linearGradient>
    <filter id="shadow" x="-5%" y="-5%" width="110%" height="110%">
      <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#000000" flood-opacity="0.4"/>
    </filter>
    <marker id="crowFoot" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
      <path d="M 0 0 L 10 6 L 0 12 M 10 0 L 10 12" fill="none" stroke="#60A5FA" stroke-width="1.8"/>
    </marker>
  </defs>

  
  <rect x="0" y="0" width="1920" height="85" fill="#1E293B"/>
  <rect x="0" y="81" width="1920" height="4" fill="url(#emeraldGrad)"/>
  <text x="60" y="40" fill="#34D399" font-size="14" font-weight="bold" letter-spacing="2">RELATIONAL DATABASE-PER-SERVICE SCHEMAS</text>
  <text x="60" y="68" fill="#FFFFFF" font-size="24" font-weight="bold">E-ShoppingZone Complete Entity-Relationship (ER) Model</text>
  <text x="1860" y="52" fill="#94A3B8" font-size="14" text-anchor="end">MySQL 8.0 • 6 Isolated Schemas • Zero Cross-Database Foreign Keys</text>

  
  
  <g transform="translate(60, 105)" filter="url(#shadow)">
    <rect width="380" height="235" rx="8" fill="#1E293B" stroke="#4F46E5" stroke-width="2"/>
    <rect width="380" height="34" rx="8" fill="url(#indigoGrad)"/>
    <text x="190" y="22" fill="#FFFFFF" font-size="13" font-weight="bold" text-anchor="middle">USERS  [profile_db]</text>
    <g transform="translate(14, 45)" font-family="Consolas" font-size="12">
      <text y="16" fill="#FBBF24" font-weight="bold">🔑 id</text><text x="180" y="16" fill="#94A3B8">BIGINT [PK, AUTO]</text>
      <text y="38" fill="#38BDF8" font-weight="bold">★ email</text><text x="180" y="38" fill="#94A3B8">VARCHAR(100) [UK]</text>
      <text y="60" fill="#E2E8F0">  password_hash</text><text x="180" y="60" fill="#94A3B8">VARCHAR(255)</text>
      <text y="82" fill="#E2E8F0">  full_name</text><text x="180" y="82" fill="#94A3B8">VARCHAR(100)</text>
      <text y="104" fill="#E2E8F0">  phone_number</text><text x="180" y="104" fill="#94A3B8">VARCHAR(20)</text>
      <text y="126" fill="#E2E8F0">  auth_provider</text><text x="180" y="126" fill="#94A3B8">VARCHAR(20) [LOCAL|GH]</text>
      <text y="148" fill="#E2E8F0">  enabled</text><text x="180" y="148" fill="#94A3B8">BOOLEAN</text>
      <text y="170" fill="#E2E8F0">  created_at</text><text x="180" y="170" fill="#94A3B8">TIMESTAMP</text>
    </g>
  </g>

  
  <g transform="translate(60, 365)" filter="url(#shadow)">
    <rect width="380" height="115" rx="8" fill="#1E293B" stroke="#4F46E5" stroke-width="2"/>
    <rect width="380" height="34" rx="8" fill="url(#indigoGrad)"/>
    <text x="190" y="22" fill="#FFFFFF" font-size="13" font-weight="bold" text-anchor="middle">USER_ROLES  [profile_db]</text>
    <g transform="translate(14, 45)" font-family="Consolas" font-size="12">
      <text y="16" fill="#FBBF24" font-weight="bold">🔑 user_id</text><text x="180" y="16" fill="#94A3B8">BIGINT [PK, FK->users.id]</text>
      <text y="38" fill="#FBBF24" font-weight="bold">🔑 role_name</text><text x="180" y="38" fill="#94A3B8">VARCHAR(50) [PK]</text>
      <text y="58" fill="#94A3B8" font-size="11">   (ROLE_CUSTOMER | ROLE_MERCHANT | ROLE_ADMIN)</text>
    </g>
  </g>

  
  <g transform="translate(60, 505)" filter="url(#shadow)">
    <rect width="380" height="195" rx="8" fill="#1E293B" stroke="#4F46E5" stroke-width="2"/>
    <rect width="380" height="34" rx="8" fill="url(#indigoGrad)"/>
    <text x="190" y="22" fill="#FFFFFF" font-size="13" font-weight="bold" text-anchor="middle">REFRESH_TOKENS  [profile_db]</text>
    <g transform="translate(14, 45)" font-family="Consolas" font-size="12">
      <text y="16" fill="#FBBF24" font-weight="bold">🔑 id</text><text x="180" y="16" fill="#94A3B8">BIGINT [PK, AUTO]</text>
      <text y="38" fill="#60A5FA" font-weight="bold"># user_id</text><text x="180" y="38" fill="#94A3B8">BIGINT [FK->users.id]</text>
      <text y="60" fill="#38BDF8" font-weight="bold">★ token_hash</text><text x="180" y="60" fill="#94A3B8">VARCHAR(64) [UK, SHA-256]</text>
      <text y="82" fill="#E2E8F0">  parent_token_hash</text><text x="180" y="82" fill="#94A3B8">VARCHAR(64)</text>
      <text y="104" fill="#E2E8F0">  expiry_date</text><text x="180" y="104" fill="#94A3B8">TIMESTAMP</text>
      <text y="126" fill="#F43F5E">  revoked</text><text x="180" y="126" fill="#94A3B8">BOOLEAN (Replay detect)</text>
    </g>
  </g>

  
  <g transform="translate(60, 725)" filter="url(#shadow)">
    <rect width="380" height="235" rx="8" fill="#1E293B" stroke="#2563EB" stroke-width="2"/>
    <rect width="380" height="34" rx="8" fill="url(#blueGrad)"/>
    <text x="190" y="22" fill="#FFFFFF" font-size="13" font-weight="bold" text-anchor="middle">CARTS &amp; CART_ITEMS  [cart_db]</text>
    <g transform="translate(14, 45)" font-family="Consolas" font-size="12">
      <text y="16" fill="#38BDF8" font-weight="bold">-- CARTS --</text>
      <text y="36" fill="#FBBF24" font-weight="bold">🔑 id</text><text x="180" y="36" fill="#94A3B8">BIGINT [PK, AUTO]</text>
      <text y="56" fill="#A78BFA" font-weight="bold">🔗 customer_id</text><text x="180" y="56" fill="#94A3B8">BIGINT [UK, Logical Ref]</text>
      <text y="80" fill="#38BDF8" font-weight="bold">-- CART_ITEMS --</text>
      <text y="100" fill="#FBBF24" font-weight="bold">🔑 id</text><text x="180" y="100" fill="#94A3B8">BIGINT [PK, AUTO]</text>
      <text y="120" fill="#60A5FA" font-weight="bold"># cart_id</text><text x="180" y="120" fill="#94A3B8">BIGINT [FK->carts.id]</text>
      <text y="140" fill="#A78BFA" font-weight="bold">🔗 product_id</text><text x="180" y="140" fill="#94A3B8">BIGINT [Logical Ref]</text>
      <text y="160" fill="#E2E8F0">  quantity</text><text x="180" y="160" fill="#94A3B8">INT (&gt; 0)</text>
    </g>
  </g>

  
  
  <g transform="translate(510, 105)" filter="url(#shadow)">
    <rect width="420" height="180" rx="8" fill="#1E293B" stroke="#059669" stroke-width="2"/>
    <rect width="420" height="34" rx="8" fill="url(#emeraldGrad)"/>
    <text x="210" y="22" fill="#FFFFFF" font-size="13" font-weight="bold" text-anchor="middle">CATEGORIES  [product_db]</text>
    <g transform="translate(14, 45)" font-family="Consolas" font-size="12">
      <text y="16" fill="#FBBF24" font-weight="bold">🔑 id</text><text x="190" y="16" fill="#94A3B8">BIGINT [PK, AUTO]</text>
      <text y="38" fill="#38BDF8" font-weight="bold">★ name</text><text x="190" y="38" fill="#94A3B8">VARCHAR(100) [UK]</text>
      <text y="60" fill="#38BDF8" font-weight="bold">★ slug</text><text x="190" y="60" fill="#94A3B8">VARCHAR(100) [UK]</text>
      <text y="82" fill="#E2E8F0">  description</text><text x="190" y="82" fill="#94A3B8">TEXT</text>
      <text y="104" fill="#E2E8F0">  image_url</text><text x="190" y="104" fill="#94A3B8">VARCHAR(255)</text>
    </g>
  </g>

  
  <g transform="translate(510, 315)" filter="url(#shadow)">
    <rect width="420" height="260" rx="8" fill="#1E293B" stroke="#059669" stroke-width="2"/>
    <rect width="420" height="34" rx="8" fill="url(#emeraldGrad)"/>
    <text x="210" y="22" fill="#FFFFFF" font-size="13" font-weight="bold" text-anchor="middle">PRODUCTS  [product_db]</text>
    <g transform="translate(14, 45)" font-family="Consolas" font-size="12">
      <text y="16" fill="#FBBF24" font-weight="bold">🔑 id</text><text x="190" y="16" fill="#94A3B8">BIGINT [PK, AUTO]</text>
      <text y="38" fill="#60A5FA" font-weight="bold"># category_id</text><text x="190" y="38" fill="#94A3B8">BIGINT [FK->categories.id]</text>
      <text y="60" fill="#A78BFA" font-weight="bold">🔗 merchant_id</text><text x="190" y="60" fill="#94A3B8">BIGINT [Logical -> USERS.id]</text>
      <text y="82" fill="#38BDF8" font-weight="bold">★ sku</text><text x="190" y="82" fill="#94A3B8">VARCHAR(50) [UK]</text>
      <text y="104" fill="#E2E8F0">  name</text><text x="190" y="104" fill="#94A3B8">VARCHAR(150)</text>
      <text y="126" fill="#E2E8F0">  description</text><text x="190" y="126" fill="#94A3B8">TEXT</text>
      <text y="148" fill="#34D399" font-weight="bold">  price</text><text x="190" y="148" fill="#34D399">DECIMAL(12, 2)</text>
      <text y="170" fill="#E2E8F0">  image_url</text><text x="190" y="170" fill="#94A3B8">VARCHAR(255)</text>
      <text y="192" fill="#E2E8F0">  active</text><text x="190" y="192" fill="#94A3B8">BOOLEAN</text>
    </g>
  </g>

  
  <g transform="translate(510, 605)" filter="url(#shadow)">
    <rect width="420" height="185" rx="8" fill="#1E293B" stroke="#059669" stroke-width="2"/>
    <rect width="420" height="34" rx="8" fill="url(#emeraldGrad)"/>
    <text x="210" y="22" fill="#FFFFFF" font-size="13" font-weight="bold" text-anchor="middle">INVENTORY  [product_db]</text>
    <g transform="translate(14, 45)" font-family="Consolas" font-size="12">
      <text y="16" fill="#FBBF24" font-weight="bold">🔑 id</text><text x="190" y="16" fill="#94A3B8">BIGINT [PK, AUTO]</text>
      <text y="38" fill="#60A5FA" font-weight="bold">★ product_id</text><text x="190" y="38" fill="#94A3B8">BIGINT [UK, FK->products.id]</text>
      <text y="60" fill="#E2E8F0">  available_stock</text><text x="190" y="60" fill="#94A3B8">INT (&gt;= 0)</text>
      <text y="82" fill="#E2E8F0">  reserved_stock</text><text x="190" y="82" fill="#94A3B8">INT (In Checkout Saga)</text>
      <text y="104" fill="#FBBF24" font-weight="bold">  version</text><text x="190" y="104" fill="#FBBF24">BIGINT [@Version Lock]</text>
    </g>
  </g>

  
  <line x1="720" y1="285" x2="720" y2="315" stroke="#60A5FA" stroke-width="2" marker-end="url(#crowFoot)"/>
  
  <line x1="720" y1="575" x2="720" y2="605" stroke="#10B981" stroke-width="2"/>
  <text x="735" y="595" fill="#10B981" font-size="11" font-weight="bold">1:1</text>

  
  
  <g transform="translate(990, 105)" filter="url(#shadow)">
    <rect width="430" height="315" rx="8" fill="#1E293B" stroke="#D97706" stroke-width="2"/>
    <rect width="430" height="34" rx="8" fill="url(#amberGrad)"/>
    <text x="215" y="22" fill="#FFFFFF" font-size="13" font-weight="bold" text-anchor="middle">ORDERS  [order_db]</text>
    <g transform="translate(14, 45)" font-family="Consolas" font-size="12">
      <text y="16" fill="#FBBF24" font-weight="bold">🔑 id</text><text x="210" y="16" fill="#94A3B8">BIGINT [PK, AUTO]</text>
      <text y="38" fill="#38BDF8" font-weight="bold">★ order_number</text><text x="210" y="38" fill="#94A3B8">VARCHAR(64) [UK]</text>
      <text y="60" fill="#38BDF8" font-weight="bold">★ idempotency_key</text><text x="210" y="60" fill="#94A3B8">VARCHAR(128) [UK, Dedupe]</text>
      <text y="82" fill="#A78BFA" font-weight="bold">🔗 customer_id</text><text x="210" y="82" fill="#94A3B8">BIGINT [Logical -> USERS.id]</text>
      <text y="104" fill="#E2E8F0">  order_status</text><text x="210" y="104" fill="#FBBF24">PAY_PENDING | CONFIRMED...</text>
      <text y="126" fill="#E2E8F0">  payment_method</text><text x="210" y="126" fill="#94A3B8">WALLET | COD | RAZORPAY</text>
      <text y="148" fill="#E2E8F0">  payment_status</text><text x="210" y="148" fill="#94A3B8">PENDING | SUCCESS | REFUND</text>
      <text y="170" fill="#E2E8F0">  subtotal_amount</text><text x="210" y="170" fill="#94A3B8">DECIMAL(12, 2)</text>
      <text y="192" fill="#34D399" font-weight="bold">  total_amount</text><text x="210" y="192" fill="#34D399">DECIMAL(12, 2)</text>
      <text y="214" fill="#E2E8F0">  shipping_address</text><text x="210" y="214" fill="#94A3B8">TEXT</text>
      <text y="236" fill="#E2E8F0">  created_at</text><text x="210" y="236" fill="#94A3B8">TIMESTAMP</text>
    </g>
  </g>

  
  <g transform="translate(990, 450)" filter="url(#shadow)">
    <rect width="430" height="235" rx="8" fill="#1E293B" stroke="#D97706" stroke-width="2"/>
    <rect width="430" height="34" rx="8" fill="url(#amberGrad)"/>
    <text x="215" y="22" fill="#FFFFFF" font-size="13" font-weight="bold" text-anchor="middle">ORDER_ITEMS  [order_db]</text>
    <g transform="translate(14, 45)" font-family="Consolas" font-size="12">
      <text y="16" fill="#FBBF24" font-weight="bold">🔑 id</text><text x="210" y="16" fill="#94A3B8">BIGINT [PK, AUTO]</text>
      <text y="38" fill="#60A5FA" font-weight="bold"># order_id</text><text x="210" y="38" fill="#94A3B8">BIGINT [FK->orders.id]</text>
      <text y="60" fill="#A78BFA" font-weight="bold">🔗 product_id</text><text x="210" y="60" fill="#94A3B8">BIGINT [Logical -> PRODUCTS]</text>
      <text y="82" fill="#A78BFA" font-weight="bold">🔗 merchant_id</text><text x="210" y="82" fill="#94A3B8">BIGINT [Logical -> USERS]</text>
      <text y="104" fill="#38BDF8">  product_name_snapshot</text><text x="210" y="104" fill="#38BDF8">VARCHAR(150) [IMMUTABLE]</text>
      <text y="126" fill="#34D399">  unit_price_snapshot</text><text x="210" y="126" fill="#34D399">DECIMAL(12,2) [IMMUTABLE]</text>
      <text y="148" fill="#E2E8F0">  quantity</text><text x="210" y="148" fill="#94A3B8">INT (&gt; 0)</text>
      <text y="170" fill="#E2E8F0">  subtotal</text><text x="210" y="170" fill="#94A3B8">DECIMAL(12, 2)</text>
    </g>
  </g>

  
  <line x1="1205" y1="420" x2="1205" y2="450" stroke="#F59E0B" stroke-width="2" marker-end="url(#crowFoot)"/>

  
  <g transform="translate(990, 715)" filter="url(#shadow)">
    <rect width="430" height="235" rx="8" fill="#1E293B" stroke="#D97706" stroke-width="2"/>
    <rect width="430" height="34" rx="8" fill="url(#amberGrad)"/>
    <text x="215" y="22" fill="#FFFFFF" font-size="13" font-weight="bold" text-anchor="middle">PAYMENT_RECORDS  [order_db]</text>
    <g transform="translate(14, 45)" font-family="Consolas" font-size="12">
      <text y="16" fill="#FBBF24" font-weight="bold">🔑 id</text><text x="210" y="16" fill="#94A3B8">BIGINT [PK, AUTO]</text>
      <text y="38" fill="#60A5FA" font-weight="bold"># order_id</text><text x="210" y="38" fill="#94A3B8">BIGINT [FK->orders.id]</text>
      <text y="60" fill="#38BDF8" font-weight="bold">★ payment_reference</text><text x="210" y="60" fill="#94A3B8">VARCHAR(100) [UK]</text>
      <text y="82" fill="#E2E8F0">  payment_method</text><text x="210" y="82" fill="#94A3B8">WALLET | RAZORPAY | COD</text>
      <text y="104" fill="#34D399">  amount</text><text x="210" y="104" fill="#34D399">DECIMAL(12, 2)</text>
      <text y="126" fill="#E2E8F0">  status</text><text x="210" y="126" fill="#94A3B8">SUCCESS | FAILED | REFUND</text>
      <text y="148" fill="#E2E8F0">  gateway_response</text><text x="210" y="148" fill="#94A3B8">TEXT (HMAC Signature log)</text>
    </g>
  </g>

  
  
  <g transform="translate(1470, 105)" filter="url(#shadow)">
    <rect width="390" height="280" rx="8" fill="#1E293B" stroke="#059669" stroke-width="2"/>
    <rect width="390" height="34" rx="8" fill="url(#emeraldGrad)"/>
    <text x="195" y="22" fill="#FFFFFF" font-size="13" font-weight="bold" text-anchor="middle">WALLETS &amp; TXNS  [wallet_db]</text>
    <g transform="translate(14, 45)" font-family="Consolas" font-size="12">
      <text y="16" fill="#38BDF8" font-weight="bold">-- WALLETS --</text>
      <text y="36" fill="#FBBF24" font-weight="bold">🔑 id</text><text x="190" y="36" fill="#94A3B8">BIGINT [PK, AUTO]</text>
      <text y="56" fill="#A78BFA" font-weight="bold">🔗 customer_id</text><text x="190" y="56" fill="#94A3B8">BIGINT [UK, Logical Ref]</text>
      <text y="76" fill="#34D399" font-weight="bold">  current_balance</text><text x="190" y="76" fill="#34D399">DECIMAL(12, 2)</text>
      <text y="96" fill="#E2E8F0">  status</text><text x="190" y="96" fill="#94A3B8">ACTIVE | LOCKED</text>
      <text y="116" fill="#FBBF24" font-weight="bold">  version</text><text x="190" y="116" fill="#FBBF24">BIGINT [@Version Lock]</text>
      <text y="140" fill="#38BDF8" font-weight="bold">-- WALLET_TRANSACTIONS --</text>
      <text y="160" fill="#FBBF24" font-weight="bold">🔑 id</text><text x="190" y="160" fill="#94A3B8">BIGINT [PK, AUTO]</text>
      <text y="180" fill="#60A5FA" font-weight="bold"># wallet_id</text><text x="190" y="180" fill="#94A3B8">BIGINT [FK->wallets.id]</text>
      <text y="200" fill="#38BDF8" font-weight="bold">★ transaction_reference</text><text x="190" y="200" fill="#94A3B8">VARCHAR(64) [UK]</text>
      <text y="220" fill="#E2E8F0">  transaction_type</text><text x="190" y="220" fill="#94A3B8">DEPOSIT|PAYMENT|REFUND</text>
    </g>
  </g>

  
  <g transform="translate(1470, 415)" filter="url(#shadow)">
    <rect width="390" height="260" rx="8" fill="#1E293B" stroke="#E11D48" stroke-width="2"/>
    <rect width="390" height="34" rx="8" fill="url(#roseGrad)"/>
    <text x="195" y="22" fill="#FFFFFF" font-size="13" font-weight="bold" text-anchor="middle">DISPUTE_TICKETS  [admin_db]</text>
    <g transform="translate(14, 45)" font-family="Consolas" font-size="12">
      <text y="16" fill="#FBBF24" font-weight="bold">🔑 id</text><text x="190" y="16" fill="#94A3B8">BIGINT [PK, AUTO]</text>
      <text y="38" fill="#A78BFA" font-weight="bold">🔗 order_id</text><text x="190" y="38" fill="#94A3B8">BIGINT [Logical -> ORDERS]</text>
      <text y="60" fill="#A78BFA" font-weight="bold">🔗 customer_id</text><text x="190" y="60" fill="#94A3B8">BIGINT [Logical -> USERS]</text>
      <text y="82" fill="#A78BFA" font-weight="bold">🔗 merchant_id</text><text x="190" y="82" fill="#94A3B8">BIGINT [Logical -> USERS]</text>
      <text y="104" fill="#34D399">  refund_amount</text><text x="190" y="104" fill="#34D399">DECIMAL(12, 2)</text>
      <text y="126" fill="#FBBF24">  status</text><text x="190" y="126" fill="#FBBF24">PENDING_MERCHANT...</text>
      <text y="148" fill="#F43F5E" font-weight="bold">  merchant_deadline</text><text x="190" y="148" fill="#F43F5E">TIMESTAMP (2-min SLA)</text>
      <text y="170" fill="#E2E8F0">  escalated_at</text><text x="190" y="170" fill="#94A3B8">TIMESTAMP (Auto-task)</text>
      <text y="192" fill="#E2E8F0">  resolved_at</text><text x="190" y="192" fill="#94A3B8">TIMESTAMP</text>
    </g>
  </g>

  
  <g transform="translate(1470, 705)" filter="url(#shadow)">
    <rect width="390" height="245" rx="8" fill="#1E293B" stroke="#64748B" stroke-width="2"/>
    <rect width="390" height="34" rx="8" fill="#334155"/>
    <text x="195" y="22" fill="#FFFFFF" font-size="13" font-weight="bold" text-anchor="middle">ADMIN_AUDIT_LOGS  [admin_db]</text>
    <g transform="translate(14, 45)" font-family="Consolas" font-size="12">
      <text y="16" fill="#FBBF24" font-weight="bold">🔑 id</text><text x="190" y="16" fill="#94A3B8">BIGINT [PK, AUTO]</text>
      <text y="38" fill="#A78BFA" font-weight="bold">🔗 admin_id</text><text x="190" y="38" fill="#94A3B8">BIGINT [Logical -> USERS]</text>
      <text y="60" fill="#E2E8F0">  admin_email</text><text x="190" y="60" fill="#94A3B8">VARCHAR(100)</text>
      <text y="82" fill="#E2E8F0">  action_type</text><text x="190" y="82" fill="#38BDF8">MERCHANT_BAN|OVERRIDE</text>
      <text y="104" fill="#E2E8F0">  target_entity_type</text><text x="190" y="104" fill="#94A3B8">VARCHAR(50)</text>
      <text y="126" fill="#E2E8F0">  target_entity_id</text><text x="190" y="126" fill="#94A3B8">BIGINT</text>
      <text y="148" fill="#E2E8F0">  reason</text><text x="190" y="148" fill="#94A3B8">TEXT (Mandatory)</text>
      <text y="170" fill="#E2E8F0">  ip_address</text><text x="190" y="170" fill="#94A3B8">VARCHAR(45)</text>
    </g>
  </g>

  
  <rect x="60" y="980" width="1800" height="50" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.2"/>
  <text x="960" y="1010" fill="#94A3B8" font-size="13" text-anchor="middle">
    <tspan fill="#FBBF24" font-weight="bold">🔑 PK</tspan> Primary Key   •   
    <tspan fill="#60A5FA" font-weight="bold"># FK</tspan> Foreign Key (Same Database)   •   
    <tspan fill="#38BDF8" font-weight="bold">★ UK</tspan> Unique Constraint   •   
    <tspan fill="#A78BFA" font-weight="bold">🔗 Logical Ref</tspan> Cross-Service Scalar Reference (Resolved over REST, Zero Cross-DB Joins)
  </text>
</svg>`;
}

// =========================================================================
// 3. CLASS DIAGRAM SVG (1920 x 1080)
// =========================================================================
function buildClassSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080" style="background:#0F172A;font-family:'Segoe UI',system-ui,-apple-system,sans-serif;">
  <defs>
    <linearGradient id="blueGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#2563EB"/>
      <stop offset="100%" stop-color="#3B82F6"/>
    </linearGradient>
    <linearGradient id="emeraldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#059669"/>
      <stop offset="100%" stop-color="#10B981"/>
    </linearGradient>
    <linearGradient id="indigoGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#4F46E5"/>
      <stop offset="100%" stop-color="#6366F1"/>
    </linearGradient>
    <linearGradient id="amberGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#D97706"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
    <filter id="shadow" x="-5%" y="-5%" width="110%" height="110%">
      <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#000000" flood-opacity="0.4"/>
    </filter>
    <marker id="diamond" viewBox="0 0 16 16" refX="0" refY="8" markerWidth="10" markerHeight="10">
      <polygon points="8,0 16,8 8,16 0,8" fill="#F59E0B"/>
    </marker>
    <marker id="hollowTriangle" viewBox="0 0 16 16" refX="16" refY="8" markerWidth="12" markerHeight="12">
      <polygon points="0,0 16,8 0,16" fill="#0F172A" stroke="#FFFFFF" stroke-width="2"/>
    </marker>
    <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#38BDF8"/>
    </marker>
  </defs>

  
  <rect x="0" y="0" width="1920" height="85" fill="#1E293B"/>
  <rect x="0" y="81" width="1920" height="4" fill="url(#indigoGrad)"/>
  <text x="60" y="40" fill="#818CF8" font-size="14" font-weight="bold" letter-spacing="2">OBJECT-ORIENTED DOMAIN MODEL &amp; DESIGN PATTERNS</text>
  <text x="60" y="68" fill="#FFFFFF" font-size="24" font-weight="bold">E-ShoppingZone Core Domain Class Diagram (UML 2.5)</text>
  <text x="1860" y="52" fill="#94A3B8" font-size="14" text-anchor="end">Saga Orchestrator • Strategy Pattern • Domain Entities • Repository Boundaries</text>

  
  
  <g transform="translate(60, 110)" filter="url(#shadow)">
    <rect width="460" height="250" rx="8" fill="#1E293B" stroke="#4F46E5" stroke-width="2"/>
    <rect width="460" height="34" rx="8" fill="url(#indigoGrad)"/>
    <text x="230" y="22" fill="#FFFFFF" font-size="14" font-weight="bold" text-anchor="middle">CheckoutSagaOrchestrator</text>
    
    <g transform="translate(16, 48)" font-family="Consolas" font-size="12">
      <text y="14" fill="#E2E8F0">- cartClient: CartServiceClient</text>
      <text y="34" fill="#E2E8F0">- productClient: ProductServiceClient</text>
      <text y="54" fill="#E2E8F0">- paymentStrategy: PaymentStrategy</text>
      <text y="74" fill="#E2E8F0">- orderRepository: OrderRepository</text>
      <text y="94" fill="#E2E8F0">- reconciler: OrderReconciliationScheduler</text>
    </g>
    <line x1="0" y1="155" x2="460" y2="155" stroke="#334155" stroke-width="1.5"/>
    
    <g transform="translate(16, 170)" font-family="Consolas" font-size="12">
      <text y="14" fill="#38BDF8">+ executeCheckout(CheckoutRequestDTO req): OrderDTO</text>
      <text y="34" fill="#38BDF8">+ prePersistOrder(CartDTO cart): Order</text>
      <text y="54" fill="#38BDF8">+ compensateFailedCheckout(Order ord, SagaStep s): void</text>
    </g>
  </g>

  
  <line x1="520" y1="210" x2="680" y2="210" stroke="#38BDF8" stroke-width="2" marker-end="url(#arrow)"/>
  <rect x="555" y="195" width="90" height="20" rx="4" fill="#0F172A" stroke="#38BDF8" stroke-width="1"/>
  <text x="600" y="209" fill="#38BDF8" font-size="10" font-weight="bold" text-anchor="middle">delegates to</text>

  
  <g transform="translate(680, 110)" filter="url(#shadow)">
    <rect width="360" height="150" rx="8" fill="#1E293B" stroke="#38BDF8" stroke-width="2"/>
    <rect width="360" height="42" rx="8" fill="#0F172A"/>
    <text x="180" y="18" fill="#94A3B8" font-size="11" font-weight="bold" text-anchor="middle">&lt;&lt;interface&gt;&gt;</text>
    <text x="180" y="34" fill="#38BDF8" font-size="14" font-weight="bold" text-anchor="middle">PaymentStrategy</text>
    <line x1="0" y1="42" x2="360" y2="42" stroke="#334155" stroke-width="1.5"/>
    <g transform="translate(16, 62)" font-family="Consolas" font-size="12">
      <text y="16" fill="#FFFFFF">+ processPayment(Order ord): PaymentResult</text>
      <text y="40" fill="#FFFFFF">+ processRefund(Order ord): RefundResult</text>
      <text y="64" fill="#94A3B8">+ getSupportedMethod(): PaymentMethod</text>
    </g>
  </g>

  
  <g transform="translate(1080, 95)" filter="url(#shadow)">
    <rect width="250" height="105" rx="8" fill="#1E293B" stroke="#059669" stroke-width="2"/>
    <rect width="250" height="28" rx="8" fill="url(#emeraldGrad)"/>
    <text x="125" y="19" fill="#FFFFFF" font-size="12" font-weight="bold" text-anchor="middle">WalletPaymentStrategy</text>
    <g transform="translate(12, 42)" font-family="Consolas" font-size="11">
      <text y="14" fill="#CBD5E1">- walletClient: WalletClient</text>
      <text y="32" fill="#34D399">+ processPayment(): Result</text>
      <text y="50" fill="#34D399">+ processRefund(): Result</text>
    </g>
  </g>

  
  <g transform="translate(1360, 95)" filter="url(#shadow)">
    <rect width="250" height="105" rx="8" fill="#1E293B" stroke="#2563EB" stroke-width="2"/>
    <rect width="250" height="28" rx="8" fill="url(#blueGrad)"/>
    <text x="125" y="19" fill="#FFFFFF" font-size="12" font-weight="bold" text-anchor="middle">RazorpayPaymentStrategy</text>
    <g transform="translate(12, 42)" font-family="Consolas" font-size="11">
      <text y="14" fill="#CBD5E1">- keySecret: String</text>
      <text y="32" fill="#60A5FA">+ verifySignature(HMAC): bool</text>
      <text y="50" fill="#60A5FA">+ processPayment(): Result</text>
    </g>
  </g>

  
  <g transform="translate(1640, 95)" filter="url(#shadow)">
    <rect width="220" height="105" rx="8" fill="#1E293B" stroke="#64748B" stroke-width="2"/>
    <rect width="220" height="28" rx="8" fill="#334155"/>
    <text x="110" y="19" fill="#FFFFFF" font-size="12" font-weight="bold" text-anchor="middle">CodPaymentStrategy</text>
    <g transform="translate(12, 42)" font-family="Consolas" font-size="11">
      <text y="14" fill="#CBD5E1">- fee: BigDecimal</text>
      <text y="32" fill="#E2E8F0">+ processPayment(): Result</text>
      <text y="50" fill="#E2E8F0">+ processRefund(): Result</text>
    </g>
  </g>

  
  <path d="M 1040 185 L 1060 185 L 1060 145 L 1080 145" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-dasharray="5,4" marker-start="url(#hollowTriangle)"/>
  <path d="M 1040 185 L 1340 185 L 1340 145 L 1360 145" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-dasharray="5,4"/>
  <path d="M 1040 185 L 1620 185 L 1620 145 L 1640 145" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-dasharray="5,4"/>

  
  
  <g transform="translate(60, 390)" filter="url(#shadow)">
    <rect width="360" height="260" rx="8" fill="#1E293B" stroke="#D97706" stroke-width="2"/>
    <rect width="360" height="34" rx="8" fill="url(#amberGrad)"/>
    <text x="180" y="22" fill="#FFFFFF" font-size="13" font-weight="bold" text-anchor="middle">Order  (JPA Entity)</text>
    <g transform="translate(16, 48)" font-family="Consolas" font-size="12">
      <text y="14" fill="#E2E8F0">- id: Long</text>
      <text y="34" fill="#E2E8F0">- orderNumber: String</text>
      <text y="54" fill="#E2E8F0">- customerId: Long</text>
      <text y="74" fill="#FBBF24">- orderStatus: OrderStatus</text>
      <text y="94" fill="#E2E8F0">- paymentMethod: PaymentMethod</text>
      <text y="114" fill="#34D399">- totalAmount: BigDecimal</text>
      <text y="134" fill="#E2E8F0">- items: List&lt;OrderItem&gt;</text>
    </g>
    <line x1="0" y1="195" x2="360" y2="195" stroke="#334155" stroke-width="1.5"/>
    <g transform="translate(16, 210)" font-family="Consolas" font-size="12">
      <text y="14" fill="#FBBF24">+ calculateGrandTotal(): BigDecimal</text>
      <text y="34" fill="#FBBF24">+ transitionTo(OrderStatus next): void</text>
    </g>
  </g>

  
  <g transform="translate(480, 390)" filter="url(#shadow)">
    <rect width="360" height="260" rx="8" fill="#1E293B" stroke="#D97706" stroke-width="2"/>
    <rect width="360" height="34" rx="8" fill="url(#amberGrad)"/>
    <text x="180" y="22" fill="#FFFFFF" font-size="13" font-weight="bold" text-anchor="middle">OrderItem  (JPA Entity)</text>
    <g transform="translate(16, 48)" font-family="Consolas" font-size="12">
      <text y="14" fill="#E2E8F0">- id: Long</text>
      <text y="34" fill="#E2E8F0">- productId: Long</text>
      <text y="54" fill="#E2E8F0">- merchantId: Long</text>
      <text y="74" fill="#38BDF8">- productNameSnapshot: String</text>
      <text y="94" fill="#34D399">- unitPriceSnapshot: BigDecimal</text>
      <text y="114" fill="#E2E8F0">- quantity: Integer</text>
      <text y="134" fill="#34D399">- subtotal: BigDecimal</text>
    </g>
    <line x1="0" y1="195" x2="360" y2="195" stroke="#334155" stroke-width="1.5"/>
    <g transform="translate(16, 210)" font-family="Consolas" font-size="12">
      <text y="14" fill="#FBBF24">+ computeLineTotal(): BigDecimal</text>
      <text y="34" fill="#94A3B8">+ isSnapshotImmutable(): boolean</text>
    </g>
  </g>

  
  <line x1="420" y1="520" x2="480" y2="520" stroke="#F59E0B" stroke-width="2.5" marker-start="url(#diamond)"/>
  <text x="450" y="510" fill="#F59E0B" font-size="12" font-weight="bold" text-anchor="middle">1..*</text>

  
  <g transform="translate(900, 390)" filter="url(#shadow)">
    <rect width="340" height="260" rx="8" fill="#1E293B" stroke="#059669" stroke-width="2"/>
    <rect width="340" height="34" rx="8" fill="url(#emeraldGrad)"/>
    <text x="170" y="22" fill="#FFFFFF" font-size="13" font-weight="bold" text-anchor="middle">Product  (JPA Entity)</text>
    <g transform="translate(16, 48)" font-family="Consolas" font-size="12">
      <text y="14" fill="#E2E8F0">- id: Long</text>
      <text y="34" fill="#E2E8F0">- categoryId: Long</text>
      <text y="54" fill="#A78BFA">- merchantId: Long</text>
      <text y="74" fill="#E2E8F0">- sku: String</text>
      <text y="94" fill="#E2E8F0">- name: String</text>
      <text y="114" fill="#34D399">- price: BigDecimal</text>
      <text y="134" fill="#E2E8F0">- active: Boolean</text>
    </g>
    <line x1="0" y1="195" x2="340" y2="195" stroke="#334155" stroke-width="1.5"/>
    <g transform="translate(16, 210)" font-family="Consolas" font-size="12">
      <text y="14" fill="#34D399">+ isOwnedBy(Long merchantId): bool</text>
      <text y="34" fill="#34D399">+ updateDetails(ProductUpdateDTO): void</text>
    </g>
  </g>

  
  <g transform="translate(1300, 390)" filter="url(#shadow)">
    <rect width="300" height="260" rx="8" fill="#1E293B" stroke="#059669" stroke-width="2"/>
    <rect width="300" height="34" rx="8" fill="url(#emeraldGrad)"/>
    <text x="150" y="22" fill="#FFFFFF" font-size="13" font-weight="bold" text-anchor="middle">Inventory  (JPA Entity)</text>
    <g transform="translate(16, 48)" font-family="Consolas" font-size="12">
      <text y="14" fill="#E2E8F0">- id: Long</text>
      <text y="34" fill="#E2E8F0">- productId: Long</text>
      <text y="54" fill="#34D399">- availableStock: Integer</text>
      <text y="74" fill="#FBBF24">- reservedStock: Integer</text>
      <text y="94" fill="#FBBF24">- version: Long (@Version)</text>
    </g>
    <line x1="0" y1="170" x2="300" y2="170" stroke="#334155" stroke-width="1.5"/>
    <g transform="translate(16, 185)" font-family="Consolas" font-size="12">
      <text y="14" fill="#34D399">+ reserve(int qty): void</text>
      <text y="34" fill="#34D399">+ release(int qty): void</text>
      <text y="54" fill="#34D399">+ confirmDeduction(int qty): void</text>
    </g>
  </g>

  
  <line x1="1240" y1="520" x2="1300" y2="520" stroke="#10B981" stroke-width="2" marker-start="url(#diamond)"/>
  <text x="1270" y="510" fill="#10B981" font-size="11" font-weight="bold" text-anchor="middle">1..1</text>

  
  <g transform="translate(1640, 390)" filter="url(#shadow)">
    <rect width="220" height="260" rx="8" fill="#1E293B" stroke="#4F46E5" stroke-width="2"/>
    <rect width="220" height="34" rx="8" fill="url(#indigoGrad)"/>
    <text x="110" y="22" fill="#FFFFFF" font-size="13" font-weight="bold" text-anchor="middle">User  (JPA Entity)</text>
    <g transform="translate(14, 48)" font-family="Consolas" font-size="12">
      <text y="14" fill="#E2E8F0">- id: Long</text>
      <text y="34" fill="#38BDF8">- email: String</text>
      <text y="54" fill="#E2E8F0">- passwordHash: String</text>
      <text y="74" fill="#E2E8F0">- fullName: String</text>
      <text y="94" fill="#A5B4FC">- roles: Set&lt;Role&gt;</text>
    </g>
    <line x1="0" y1="170" x2="220" y2="170" stroke="#334155" stroke-width="1.5"/>
    <g transform="translate(14, 185)" font-family="Consolas" font-size="12">
      <text y="14" fill="#A5B4FC">+ hasRole(role): bool</text>
      <text y="34" fill="#A5B4FC">+ isEnabled(): bool</text>
    </g>
  </g>

  
  
  <g transform="translate(60, 680)" filter="url(#shadow)">
    <rect width="360" height="260" rx="8" fill="#1E293B" stroke="#059669" stroke-width="2"/>
    <rect width="360" height="34" rx="8" fill="url(#emeraldGrad)"/>
    <text x="180" y="22" fill="#FFFFFF" font-size="13" font-weight="bold" text-anchor="middle">Wallet  (JPA Entity)</text>
    <g transform="translate(16, 48)" font-family="Consolas" font-size="12">
      <text y="14" fill="#E2E8F0">- id: Long</text>
      <text y="34" fill="#A78BFA">- customerId: Long</text>
      <text y="54" fill="#34D399">- currentBalance: BigDecimal</text>
      <text y="74" fill="#E2E8F0">- status: WalletStatus</text>
      <text y="94" fill="#FBBF24">- version: Long (@Version)</text>
    </g>
    <line x1="0" y1="170" x2="360" y2="170" stroke="#334155" stroke-width="1.5"/>
    <g transform="translate(16, 185)" font-family="Consolas" font-size="12">
      <text y="14" fill="#34D399">+ debit(BigDecimal amount): void</text>
      <text y="34" fill="#34D399">+ credit(BigDecimal amount): void</text>
      <text y="54" fill="#94A3B8">+ hasSufficientBalance(amt): bool</text>
    </g>
  </g>

  
  <g transform="translate(480, 680)" filter="url(#shadow)">
    <rect width="360" height="260" rx="8" fill="#1E293B" stroke="#2563EB" stroke-width="2"/>
    <rect width="360" height="34" rx="8" fill="url(#blueGrad)"/>
    <text x="180" y="22" fill="#FFFFFF" font-size="13" font-weight="bold" text-anchor="middle">Cart  (JPA Entity)</text>
    <g transform="translate(16, 48)" font-family="Consolas" font-size="12">
      <text y="14" fill="#E2E8F0">- id: Long</text>
      <text y="34" fill="#A78BFA">- customerId: Long</text>
      <text y="54" fill="#E2E8F0">- items: List&lt;CartItem&gt;</text>
    </g>
    <line x1="0" y1="140" x2="360" y2="140" stroke="#334155" stroke-width="1.5"/>
    <g transform="translate(16, 155)" font-family="Consolas" font-size="12">
      <text y="14" fill="#60A5FA">+ addItem(prodId, qty, price): void</text>
      <text y="34" fill="#60A5FA">+ updateItemQty(itemId, qty): void</text>
      <text y="54" fill="#60A5FA">+ computeGrandTotal(): BigDecimal</text>
      <text y="74" fill="#F43F5E">+ clear(): void</text>
    </g>
  </g>

  
  <g transform="translate(900, 680)" filter="url(#shadow)">
    <rect width="340" height="260" rx="8" fill="#1E293B" stroke="#E11D48" stroke-width="2"/>
    <rect width="340" height="34" rx="8" fill="url(#roseGrad)"/>
    <text x="170" y="22" fill="#FFFFFF" font-size="13" font-weight="bold" text-anchor="middle">DisputeTicket  (JPA Entity)</text>
    <g transform="translate(16, 48)" font-family="Consolas" font-size="12">
      <text y="14" fill="#E2E8F0">- id: Long</text>
      <text y="34" fill="#A78BFA">- orderId: Long</text>
      <text y="54" fill="#A78BFA">- merchantId: Long</text>
      <text y="74" fill="#F43F5E">- status: DisputeStatus</text>
      <text y="94" fill="#F43F5E">- merchantDeadline: LocalDateTime</text>
    </g>
    <line x1="0" y1="170" x2="340" y2="170" stroke="#334155" stroke-width="1.5"/>
    <g transform="translate(16, 185)" font-family="Consolas" font-size="12">
      <text y="14" fill="#F43F5E">+ isSlaBreached(): boolean</text>
      <text y="34" fill="#F43F5E">+ escalateToAdmin(): void</text>
      <text y="54" fill="#34D399">+ resolveWithRefund(adminId): void</text>
    </g>
  </g>

  
  <g transform="translate(1300, 680)" filter="url(#shadow)">
    <rect width="560" height="260" rx="8" fill="#1E293B" stroke="#38BDF8" stroke-width="2"/>
    <rect width="560" height="34" rx="8" fill="#334155"/>
    <text x="280" y="22" fill="#FFFFFF" font-size="13" font-weight="bold" text-anchor="middle">JwtAuthenticationFilter  (Gateway &amp; Security Filter)</text>
    <g transform="translate(16, 48)" font-family="Consolas" font-size="12">
      <text y="14" fill="#E2E8F0">- tokenProvider: JwtTokenProvider</text>
      <text y="34" fill="#E2E8F0">- userDetailsService: CustomUserDetailsService</text>
    </g>
    <line x1="0" y1="110" x2="560" y2="110" stroke="#334155" stroke-width="1.5"/>
    <g transform="translate(16, 125)" font-family="Consolas" font-size="12">
      <text y="14" fill="#38BDF8">+ doFilterInternal(request, response, filterChain): void</text>
      <text y="34" fill="#38BDF8">+ extractJwtFromHeader(request): String</text>
      <text y="54" fill="#38BDF8">+ validateTokenAndSetSecurityContext(token): void</text>
      <text y="74" fill="#F43F5E">+ handleExpiredOrInvalidToken(response): void</text>
    </g>
  </g>

  
  <rect x="60" y="975" width="1800" height="55" rx="8" fill="#1E293B" stroke="#334155" stroke-width="1.2"/>
  <text x="960" y="1008" fill="#94A3B8" font-size="13" text-anchor="middle">
    <tspan fill="#38BDF8" font-weight="bold">&lt;&lt;interface&gt;&gt;</tspan> Contract Boundary   •   
    <tspan fill="#F59E0B" font-weight="bold">◆ 1..*</tspan> Composition (Lifecycle Bound)   •   
    <tspan fill="#FFFFFF" font-weight="bold">---▷</tspan> Interface Implementation   •   
    <tspan fill="#34D399" font-weight="bold">+ public</tspan> / <tspan fill="#E2E8F0" font-weight="bold">- private</tspan> Access Specifiers
  </text>
</svg>`;
}

// =========================================================================
// MAIN RUNNER: Generate SVGs, convert to PNGs, copy to Artifacts & Docs
// =========================================================================
async function run() {
  console.log('Rendering 3 Master Architecture Diagrams...');

  const diagrams = [
    {
      name: 'architecture_diagram',
      svg: buildArchitectureSvg()
    },
    {
      name: 'er_diagram',
      svg: buildErSvg()
    },
    {
      name: 'class_diagram',
      svg: buildClassSvg()
    }
  ];

  for (const d of diagrams) {
    const svgPathDocs = path.join(DOCS_DIR, `${d.name}.svg`);
    const pngPathDocs = path.join(DOCS_DIR, `${d.name}.png`);
    const pngPathArtifact = path.join(ARTIFACT_DIR, `${d.name}.png`);
    const svgPathArtifact = path.join(ARTIFACT_DIR, `${d.name}.svg`);

    // Write SVG
    fs.writeFileSync(svgPathDocs, d.svg);
    fs.writeFileSync(svgPathArtifact, d.svg);

    // Convert to 1920x1080 High-Res PNG with @resvg/resvg-js
    const resvg = new Resvg(d.svg, {
      fitTo: { mode: 'width', value: 1920 }
    });
    const pngData = resvg.render();
    const pngBuffer = pngData.asPng();

    fs.writeFileSync(pngPathDocs, pngBuffer);
    fs.writeFileSync(pngPathArtifact, pngBuffer);

    console.log(`Generated: ${d.name}.png (${(pngBuffer.length / 1024).toFixed(1)} KB)`);
  }

  console.log('ALL DIAGRAM IMAGES CREATED SUCCESSFULLY!');
}

run().catch(err => {
  console.error('Failed to generate diagram images:', err);
  process.exit(1);
});

