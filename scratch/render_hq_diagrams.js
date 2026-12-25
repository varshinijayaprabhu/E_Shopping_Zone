const fs = require('fs');
const path = require('path');
const { Resvg } = require('@resvg/resvg-js');

const DOCS_DIR = path.resolve(__dirname, '..', 'docs', 'architecture');
const ARTIFACT_DIR = 'C:/Users/varshj/.gemini/antigravity/brain/904670ac-c030-4234-9f25-2735a5b5c619';

// =========================================================================
// 1. ULTRA HIGH-RES ER DIAGRAM (Matches User Screenshot Exactly)
// =========================================================================
function buildHQErSvg() {
  const w = 2700;
  const h = 2400;

  const DB_BADGES = {
    'admin_db':   { bg: '#ffe4e6', border: '#e11d48', text: '#9f1239' },
    'cart_db':    { bg: '#fef3c7', border: '#d97706', text: '#92400e' },
    'wallet_db':  { bg: '#ccfbf1', border: '#0d9488', text: '#115e59' },
    'profile_db': { bg: '#dbeafe', border: '#2563eb', text: '#1e40af' },
    'product_db': { bg: '#d1fae5', border: '#059669', text: '#065f46' },
    'order_db':   { bg: '#e0e7ff', border: '#4f46e5', text: '#3730a3' }
  };

  function renderTable(x, y, width, title, fields, dbName) {
    const headerH = 46;
    const rowH = 34;
    const bodyH = fields.length * rowH + 16;
    const totalH = headerH + bodyH;
    const badge = DB_BADGES[dbName] || { bg: '#f1f5f9', border: '#64748b', text: '#1e293b' };

    let rowsSvg = '';
    fields.forEach((f, idx) => {
      const rowY = y + headerH + 28 + idx * rowH;
      const keyColor = f.key === 'PK' ? '#b45309' : f.key === 'UK' ? '#0284c7' : f.key === 'FK' ? '#7c3aed' : '#94a3b8';
      rowsSvg += `
        <text x="${x + 22}" y="${rowY}" fill="${keyColor}" font-family="'Consolas', monospace" font-size="18" font-weight="700">${f.key || ''}</text>
        <text x="${x + 75}" y="${rowY}" fill="#64748b" font-family="'Consolas', monospace" font-size="18">${f.type}</text>
        <text x="${x + 210}" y="${rowY}" fill="#0f172a" font-family="'Consolas', monospace" font-size="18" font-weight="600">${f.name}</text>
      `;
    });

    return `
      <g>
        <rect x="${x}" y="${y}" width="${width}" height="${totalH}" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
        <rect x="${x}" y="${y}" width="${width}" height="${headerH}" rx="8" fill="#f1f5f9"/>
        <line x1="${x}" y1="${y + headerH}" x2="${x + width}" y2="${y + headerH}" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="${x + 20}" y="${y + 30}" fill="#0f172a" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="bold" letter-spacing="1">${title}</text>
        <rect x="${x + width - 130}" y="${y + 10}" width="115" height="26" rx="5" fill="${badge.bg}" stroke="${badge.border}" stroke-width="1.2"/>
        <text x="${x + width - 72}" y="${y + 27}" fill="${badge.text}" font-family="'Consolas', monospace" font-size="13" font-weight="bold" text-anchor="middle">${dbName}</text>
        ${rowsSvg}
      </g>
    `;
  }

  function renderConnector(x1, y1, x2, y2, label, labelW = 120, card1 = '1', card2 = 'N') {
    const midX = (x1 + x2) / 2;
    const midY = (y1 + y2) / 2;

    const angle = Math.atan2(y2 - y1, x2 - x1);
    const c1X = Math.round(x1 + Math.cos(angle) * 45);
    const c1Y = Math.round(y1 + Math.sin(angle) * 45);
    const c2X = Math.round(x2 - Math.cos(angle) * 45);
    const c2Y = Math.round(y2 - Math.sin(angle) * 45);

    return `
      <g>
        <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#475569" stroke-width="2.5"/>
        
        <!-- Center Relationship Label -->
        <rect x="${midX - labelW / 2}" y="${midY - 16}" width="${labelW}" height="32" rx="6" fill="#f8fafc" stroke="#64748b" stroke-width="1.5"/>
        <text x="${midX}" y="${midY + 6}" fill="#0f172a" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="bold" text-anchor="middle">${label}</text>

        <!-- Cardinality 1 (Start / Parent Side) -->
        <rect x="${c1X - 18}" y="${c1Y - 14}" width="36" height="28" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
        <text x="${c1X}" y="${c1Y + 5}" fill="#1d4ed8" font-family="'Consolas', monospace" font-size="16" font-weight="bold" text-anchor="middle">${card1}</text>

        <!-- Cardinality 2 (End / Dependent Side) -->
        <rect x="${c2X - 18}" y="${c2Y - 14}" width="36" height="28" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
        <text x="${c2X}" y="${c2Y + 5}" fill="#b45309" font-family="'Consolas', monospace" font-size="16" font-weight="bold" text-anchor="middle">${card2}</text>
      </g>
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="background-color:#ffffff;">
    <rect width="${w}" height="${h}" fill="#ffffff"/>

    <!-- Row 1: Admin, Disputes, Carts, Cart Items -->
    ${renderTable(80, 80, 390, 'ADMIN_AUDIT_LOGS', [
      { key: 'PK', type: 'bigint', name: 'id' },
      { key: '', type: 'bigint', name: 'admin_id' },
      { key: '', type: 'string', name: 'action_type' },
      { key: '', type: 'string', name: 'reason' },
      { key: '', type: 'string', name: 'ip_address' }
    ], 'admin_db')}

    ${renderTable(520, 80, 440, 'DISPUTE_TICKETS', [
      { key: 'PK', type: 'bigint', name: 'id' },
      { key: '', type: 'bigint', name: 'order_id' },
      { key: '', type: 'bigint', name: 'customer_id' },
      { key: '', type: 'bigint', name: 'merchant_id' },
      { key: '', type: 'decimal', name: 'refund_amount' },
      { key: '', type: 'string', name: 'status' },
      { key: '', type: 'timestamp', name: 'merchant_deadline' }
    ], 'admin_db')}

    ${renderTable(1020, 100, 400, 'CARTS', [
      { key: 'PK', type: 'bigint', name: 'id' },
      { key: 'UK', type: 'bigint', name: 'customer_id' }
    ], 'cart_db')}

    ${renderTable(1840, 80, 420, 'CART_ITEMS', [
      { key: 'PK', type: 'bigint', name: 'id' },
      { key: 'FK', type: 'bigint', name: 'cart_id' },
      { key: '', type: 'bigint', name: 'product_id' },
      { key: '', type: 'int', name: 'quantity' }
    ], 'cart_db')}
    ${renderConnector(1420, 160, 1840, 160, 'contains', 120, '1', 'N')}

    <!-- Row 2: Wallets, Wallet Transactions, Users, User Roles, Refresh Tokens -->
    ${renderTable(80, 520, 420, 'WALLETS', [
      { key: 'PK', type: 'bigint', name: 'id' },
      { key: 'UK', type: 'bigint', name: 'customer_id' },
      { key: '', type: 'decimal', name: 'current_balance' },
      { key: '', type: 'string', name: 'status' },
      { key: '', type: 'bigint', name: 'version' }
    ], 'wallet_db')}

    ${renderTable(940, 480, 480, 'WALLET_TRANSACTIONS', [
      { key: 'PK', type: 'bigint', name: 'id' },
      { key: 'FK', type: 'bigint', name: 'wallet_id' },
      { key: 'UK', type: 'string', name: 'transaction_reference' },
      { key: 'UK', type: 'string', name: 'idempotency_key' },
      { key: '', type: 'string', name: 'transaction_type' },
      { key: '', type: 'decimal', name: 'amount' }
    ], 'wallet_db')}
    ${renderConnector(500, 620, 940, 620, 'logs', 90, '1', 'N')}

    ${renderTable(1520, 600, 420, 'USERS', [
      { key: 'PK', type: 'bigint', name: 'id' },
      { key: 'UK', type: 'string', name: 'email' },
      { key: '', type: 'string', name: 'password_hash' },
      { key: '', type: 'string', name: 'full_name' },
      { key: '', type: 'string', name: 'phone_number' },
      { key: '', type: 'string', name: 'auth_provider' },
      { key: '', type: 'boolean', name: 'enabled' }
    ], 'profile_db')}

    ${renderTable(2180, 500, 420, 'USER_ROLES', [
      { key: '', type: 'bigint', name: 'user_id' },
      { key: 'PK', type: 'string', name: 'role_name' }
    ], 'profile_db')}
    ${renderConnector(1940, 640, 2180, 560, 'assigned', 120, '1', 'N')}

    ${renderTable(2180, 720, 420, 'REFRESH_TOKENS', [
      { key: 'PK', type: 'bigint', name: 'id' },
      { key: 'FK', type: 'bigint', name: 'user_id' },
      { key: 'UK', type: 'string', name: 'token_hash' },
      { key: '', type: 'timestamp', name: 'expiry_date' },
      { key: '', type: 'boolean', name: 'revoked' }
    ], 'profile_db')}
    ${renderConnector(1940, 740, 2180, 790, 'owns', 100, '1', 'N')}

    <!-- Row 3: Categories, Products, Inventory -->
    ${renderTable(80, 1020, 390, 'CATEGORIES', [
      { key: 'PK', type: 'bigint', name: 'id' },
      { key: 'UK', type: 'string', name: 'name' },
      { key: 'UK', type: 'string', name: 'slug' },
      { key: '', type: 'string', name: 'image_url' }
    ], 'product_db')}

    ${renderTable(900, 960, 440, 'PRODUCTS', [
      { key: 'PK', type: 'bigint', name: 'id' },
      { key: 'FK', type: 'bigint', name: 'category_id' },
      { key: '', type: 'bigint', name: 'merchant_id' },
      { key: 'UK', type: 'string', name: 'sku' },
      { key: '', type: 'string', name: 'name' },
      { key: '', type: 'decimal', name: 'price' },
      { key: '', type: 'boolean', name: 'active' }
    ], 'product_db')}
    ${renderConnector(470, 1100, 900, 1100, 'groups', 110, '1', 'N')}

    ${renderTable(1840, 980, 420, 'INVENTORY', [
      { key: 'PK', type: 'bigint', name: 'id' },
      { key: '', type: 'bigint', name: 'product_id' },
      { key: '', type: 'int', name: 'available_stock' },
      { key: '', type: 'int', name: 'reserved_stock' },
      { key: '', type: 'bigint', name: 'version' }
    ], 'product_db')}
    ${renderConnector(1340, 1100, 1840, 1100, 'monitors stock', 160, '1', '1')}

    <!-- Row 4: Orders, Order Items, Payment Records -->
    ${renderTable(80, 1480, 460, 'ORDERS', [
      { key: 'PK', type: 'bigint', name: 'id' },
      { key: 'UK', type: 'string', name: 'order_number' },
      { key: 'UK', type: 'string', name: 'idempotency_key' },
      { key: '', type: 'bigint', name: 'customer_id' },
      { key: '', type: 'string', name: 'order_status' },
      { key: '', type: 'string', name: 'payment_method' },
      { key: '', type: 'decimal', name: 'total_amount' }
    ], 'order_db')}

    ${renderTable(1060, 1420, 500, 'ORDER_ITEMS', [
      { key: 'PK', type: 'bigint', name: 'id' },
      { key: 'FK', type: 'bigint', name: 'order_id' },
      { key: '', type: 'bigint', name: 'product_id' },
      { key: '', type: 'string', name: 'product_name_snapshot' },
      { key: '', type: 'decimal', name: 'unit_price_snapshot' },
      { key: '', type: 'int', name: 'quantity' }
    ], 'order_db')}
    ${renderConnector(540, 1600, 1060, 1550, 'contains', 120, '1', 'N')}

    ${renderTable(1060, 1840, 500, 'PAYMENT_RECORDS', [
      { key: 'PK', type: 'bigint', name: 'id' },
      { key: 'FK', type: 'bigint', name: 'order_id' },
      { key: 'UK', type: 'string', name: 'payment_reference' },
      { key: '', type: 'string', name: 'payment_method' },
      { key: '', type: 'decimal', name: 'amount' },
      { key: '', type: 'string', name: 'status' }
    ], 'order_db')}
    ${renderConnector(540, 1720, 1060, 1960, 'records', 120, '1', '1')}

    <!-- ==================== DATABASE-PER-SERVICE LEDGER & CARDINALITY SPEC ==================== -->
    <rect x="80" y="2170" width="2540" height="180" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
    
    <text x="120" y="2205" fill="#0f172a" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="bold" letter-spacing="1">DATABASE-PER-SERVICE ARCHITECTURE LEDGER (6 INDEPENDENT MYSQL SCHEMAS)</text>
    
    <!-- Row of 6 Database pills -->
    <!-- profile_db -->
    <rect x="120" y="2225" width="370" height="52" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
    <text x="135" y="2248" fill="#1e40af" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold">profile_db (Profile Service :8081)</text>
    <text x="135" y="2267" fill="#1e3a8a" font-family="'Consolas', monospace" font-size="13">users • user_roles • refresh_tokens</text>

    <!-- product_db -->
    <rect x="520" y="2225" width="370" height="52" rx="6" fill="#d1fae5" stroke="#059669" stroke-width="1.5"/>
    <text x="535" y="2248" fill="#065f46" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold">product_db (Product Service :8082)</text>
    <text x="535" y="2267" fill="#047857" font-family="'Consolas', monospace" font-size="13">categories • products • inventory</text>

    <!-- cart_db -->
    <rect x="920" y="2225" width="350" height="52" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
    <text x="935" y="2248" fill="#92400e" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold">cart_db (Cart Service :8083)</text>
    <text x="935" y="2267" fill="#b45309" font-family="'Consolas', monospace" font-size="13">carts • cart_items</text>

    <!-- order_db -->
    <rect x="1300" y="2225" width="390" height="52" rx="6" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.5"/>
    <text x="1315" y="2248" fill="#3730a3" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold">order_db (Order Service :8084)</text>
    <text x="1315" y="2267" fill="#4338ca" font-family="'Consolas', monospace" font-size="13">orders • order_items • payment_records</text>

    <!-- wallet_db -->
    <rect x="1720" y="2225" width="380" height="52" rx="6" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.5"/>
    <text x="1735" y="2248" fill="#115e59" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold">wallet_db (Wallet Service :8085)</text>
    <text x="1735" y="2267" fill="#0f766e" font-family="'Consolas', monospace" font-size="13">wallets • wallet_transactions</text>

    <!-- admin_db -->
    <rect x="2130" y="2225" width="450" height="52" rx="6" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
    <text x="2145" y="2248" fill="#9f1239" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold">admin_db (Admin Service :8086)</text>
    <text x="2145" y="2267" fill="#be123c" font-family="'Consolas', monospace" font-size="13">dispute_tickets • admin_audit_logs</text>

    <!-- Bottom Cardinality & Microservice Rule note -->
    <text x="120" y="2315" fill="#0f172a" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold">CARDINALITY LEGEND:</text>
    <rect x="290" y="2299" width="32" height="24" rx="4" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
    <text x="306" y="2316" fill="#1d4ed8" font-family="'Consolas', monospace" font-size="14" font-weight="bold" text-anchor="middle">1</text>
    <text x="330" y="2315" fill="#334155" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="500">Parent / Master Entity</text>

    <rect x="520" y="2299" width="32" height="24" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
    <text x="536" y="2316" fill="#b45309" font-family="'Consolas', monospace" font-size="14" font-weight="bold" text-anchor="middle">N</text>
    <text x="560" y="2315" fill="#334155" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="500">Child / Multiple Records (1:N)</text>

    <rect x="790" y="2299" width="40" height="24" rx="4" fill="#d1fae5" stroke="#059669" stroke-width="1.5"/>
    <text x="810" y="2316" fill="#065f46" font-family="'Consolas', monospace" font-size="14" font-weight="bold" text-anchor="middle">1:1</text>
    <text x="838" y="2315" fill="#334155" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="500">Strict 1-to-1 Mapping (e.g., Products to Inventory)</text>

    <text x="1350" y="2315" fill="#0284c7" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="bold">• ZERO CROSS-DATABASE FOREIGN KEYS: Services join data exclusively via REST APIs and scalar IDs.</text>
  </svg>`;
}

// =========================================================================
// 2. ULTRA HIGH-RES CLASS DIAGRAM (Matches User Screenshot Exactly)
// =========================================================================
function buildHQClassSvg() {
  const w = 3400;
  const h = 2380;

  const SERVICE_THEMES = {
    gateway: { bg: '#fffbeb', border: '#f59e0b', headerBg: '#fef3c7', headerText: '#92400e' },
    profile: { bg: '#eff6ff', border: '#3b82f6', headerBg: '#dbeafe', headerText: '#1e40af' },
    cart:    { bg: '#fefce8', border: '#ca8a04', headerBg: '#fef9c3', headerText: '#854d0e' },
    order:   { bg: '#eef2ff', border: '#6366f1', headerBg: '#e0e7ff', headerText: '#3730a3' },
    product: { bg: '#ecfdf5', border: '#10b981', headerBg: '#d1fae5', headerText: '#065f46' },
    wallet:  { bg: '#f0fdfa', border: '#14b8a6', headerBg: '#ccfbf1', headerText: '#115e59' },
    admin:   { bg: '#fff1f2', border: '#f43f5e', headerBg: '#ffe4e6', headerText: '#9f1239' }
  };

  function esc(s) {
    if (!s) return '';
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function renderServiceContainer(x, y, width, height, serviceKey, serviceTitle, port, responsibility) {
    const t = SERVICE_THEMES[serviceKey] || { bg: '#f8fafc', border: '#94a3b8', headerBg: '#f1f5f9', headerText: '#0f172a' };
    const cleanTitle = esc(serviceTitle);
    const cleanResp = esc(responsibility);
    const badgeW = Math.min(width - 40, cleanResp.length * 8.5 + 40);
    return `
      <g id="service-${serviceKey}">
        <!-- Container Box -->
        <rect x="${x}" y="${y}" width="${width}" height="${height}" rx="12" fill="${t.bg}" stroke="${t.border}" stroke-width="2.5"/>
        
        <!-- Header Banner -->
        <path d="M ${x} ${y + 50} L ${x} ${y + 12} Q ${x} ${y} ${x + 12} ${y} L ${x + width - 12} ${y} Q ${x + width} ${y} ${x + width} ${y + 12} L ${x + width} ${y + 50} Z" fill="${t.headerBg}"/>
        <line x1="${x}" y1="${y + 50}" x2="${x + width}" y2="${y + 50}" stroke="${t.border}" stroke-width="1.8"/>

        <!-- Service Title & Port -->
        <text x="${x + 20}" y="${y + 32}" fill="${t.headerText}" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="bold">${cleanTitle} (Port: ${port})</text>
        
        <!-- Subtitle Responsibility Badge -->
        <rect x="${x + width - badgeW - 15}" y="${y + 11}" width="${badgeW}" height="28" rx="6" fill="#ffffff" stroke="${t.border}" stroke-width="1.2"/>
        <text x="${x + width - badgeW / 2 - 15}" y="${y + 30}" fill="${t.headerText}" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="bold" text-anchor="middle">${cleanResp}</text>
      </g>
    `;
  }

  function renderUMLBox(x, y, width, title, stereotype, fields, methods) {
    const headerH = stereotype ? 58 : 46;
    const lineH = 28;
    const fieldsH = fields.length > 0 ? fields.length * lineH + 16 : 0;
    const methodsH = methods.length > 0 ? methods.length * lineH + 16 : 0;
    const totalH = headerH + fieldsH + methodsH;

    let fieldsSvg = '';
    fields.forEach((f, idx) => {
      fieldsSvg += `<text x="${x + 18}" y="${y + headerH + 24 + idx * lineH}" fill="#334155" font-family="'Consolas', monospace" font-size="15" font-weight="500">${f}</text>`;
    });

    let methodsSvg = '';
    const mStartY = y + headerH + fieldsH;
    methods.forEach((m, idx) => {
      methodsSvg += `<text x="${x + 18}" y="${mStartY + 24 + idx * lineH}" fill="#0f172a" font-family="'Consolas', monospace" font-size="15" font-weight="600">${m}</text>`;
    });

    return `
      <g>
        <rect x="${x}" y="${y}" width="${width}" height="${totalH}" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
        <rect x="${x}" y="${y}" width="${width}" height="${headerH}" rx="8" fill="#f8fafc"/>
        <line x1="${x}" y1="${y + headerH}" x2="${x + width}" y2="${y + headerH}" stroke="#cbd5e1" stroke-width="1.5"/>
        ${stereotype ? `<text x="${x + width / 2}" y="${y + 22}" fill="#64748b" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="600" text-anchor="middle">&lt;&lt;${stereotype}&gt;&gt;</text>` : ''}
        <text x="${x + width / 2}" y="${y + (stereotype ? 46 : 30)}" fill="#0f172a" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="bold" text-anchor="middle">${title}</text>
        ${fieldsSvg}
        ${fields.length > 0 && methods.length > 0 ? `<line x1="${x}" y1="${mStartY}" x2="${x + width}" y2="${mStartY}" stroke="#cbd5e1" stroke-width="1.5"/>` : ''}
        ${methodsSvg}
      </g>
    `;
  }

  function renderConnector(x1, y1, x2, y2, label, dashed = false) {
    const midX = (x1 + x2) / 2;
    const midY = (y1 + y2) / 2;
    const cleanLabel = esc(label);
    const labelW = Math.max(70, cleanLabel.length * 8.5 + 24);
    return `
      <g>
        <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#475569" stroke-width="2.2" ${dashed ? 'stroke-dasharray="6,4"' : ''}/>
        <rect x="${midX - labelW / 2}" y="${midY - 14}" width="${labelW}" height="28" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
        <text x="${midX}" y="${midY + 5}" fill="#0f172a" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="bold" text-anchor="middle">${cleanLabel}</text>
      </g>
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="background-color:#ffffff;">
    <rect width="${w}" height="${h}" fill="#ffffff"/>

    <!-- ==================== TIER 1 (TOP): GATEWAY, PROFILE, CART ==================== -->
    
    <!-- 1. API GATEWAY CONTAINER -->
    ${renderServiceContainer(60, 50, 780, 390, 'gateway', 'Spring Cloud Gateway', '8080', 'Perimeter Ingress • Token Validation')}
    ${renderUMLBox(90, 130, 720, 'JwtAuthenticationFilter', null, [
      '- tokenProvider: JwtTokenProvider',
      '- headerSanitizer: HeaderSanitizer'
    ], [
      '+ filter(ServerWebExchange, GatewayFilterChain): Mono&lt;Void&gt;',
      '+ extractBearerToken(ServerHttpRequest): String'
    ])}

    <!-- 2. PROFILE SERVICE CONTAINER -->
    ${renderServiceContainer(870, 50, 1220, 390, 'profile', 'Profile Service', '8081', 'Identity • BCrypt Passwords &amp; RTR Tokens')}
    ${renderUMLBox(900, 120, 510, 'User', null, [
      '- id: Long',
      '- email: String',
      '- passwordHash: String',
      '- roles: Set&lt;Role&gt;'
    ], [
      '+ hasRole(String roleName): boolean',
      '+ isEnabled(): boolean'
    ])}
    ${renderUMLBox(1530, 120, 530, 'RefreshToken', null, [
      '- id: Long',
      '- userId: Long',
      '- tokenHash: String',
      '- expiryDate: LocalDateTime',
      '- revoked: boolean'
    ], [
      '+ isExpired(): boolean',
      '+ revoke(): void'
    ])}
    ${renderConnector(1410, 245, 1530, 245, 'owns (1:N)')}

    <!-- 3. CART SERVICE CONTAINER -->
    ${renderServiceContainer(2120, 50, 1220, 390, 'cart', 'Cart Service', '8083', 'Authoritative Shopping Cart Aggregator')}
    ${renderUMLBox(2150, 130, 510, 'Cart', null, [
      '- id: Long',
      '- customerId: Long',
      '- items: List&lt;CartItem&gt;'
    ], [
      '+ addItem(Product p, int qty): void',
      '+ computeGrandTotal(): BigDecimal'
    ])}
    ${renderUMLBox(2790, 130, 520, 'CartItem', null, [
      '- id: Long',
      '- cartId: Long',
      '- productId: Long',
      '- quantity: Integer'
    ], [
      '+ getSubtotal(BigDecimal price): BigDecimal'
    ])}
    ${renderConnector(2660, 240, 2790, 240, 'contains (1:N)')}


    <!-- ==================== TIER 2 (MIDDLE): ORDER SERVICE & PRODUCT SERVICE ==================== -->

    <!-- 4. ORDER SERVICE CONTAINER (SAGA ORCHESTRATOR & STRATEGY PATTERN) -->
    ${renderServiceContainer(60, 480, 2180, 1070, 'order', 'Order Service', '8084', 'Distributed Pre-Persistence Saga &amp; Strategy Payment')}
    
    <!-- Left Column: Order and OrderItem -->
    ${renderUMLBox(100, 560, 510, 'Order', null, [
      '- id: Long',
      '- orderNumber: String',
      '- customerId: Long',
      '- orderStatus: OrderStatus',
      '- paymentMethod: PaymentMethod',
      '- totalAmount: BigDecimal',
      '- items: List&lt;OrderItem&gt;'
    ], [
      '+ calculateTotal(): BigDecimal',
      '+ transitionTo(OrderStatus newStatus): void'
    ])}

    ${renderUMLBox(100, 960, 510, 'OrderItem', null, [
      '- id: Long',
      '- orderId: Long',
      '- productId: Long',
      '- productNameSnapshot: String',
      '- unitPriceSnapshot: BigDecimal',
      '- quantity: Integer'
    ], [
      '+ getSubtotal(): BigDecimal'
    ])}
    ${renderConnector(355, 870, 355, 960, 'contains (1:N)')}

    <!-- Center Column: CheckoutSagaOrchestrator -->
    ${renderUMLBox(680, 680, 890, 'CheckoutSagaOrchestrator', null, [
      '- cartClient: CartServiceClient',
      '- productClient: ProductServiceClient',
      '- walletClient: WalletServiceClient',
      '- paymentStrategy: PaymentStrategy',
      '- orderRepository: OrderRepository'
    ], [
      '+ executeCheckout(CheckoutRequestDTO req): OrderDetailsDTO',
      '+ compensateFailedCheckout(Order order, SagaStep failedStep): void'
    ])}
    ${renderConnector(680, 780, 610, 780, 'coordinates', true)}
    ${renderConnector(1570, 780, 1640, 780, 'delegates payment')}

    <!-- Right Column: PaymentStrategy Interface and Implementations -->
    ${renderUMLBox(1640, 560, 560, 'PaymentStrategy', 'interface', [], [
      '+ processPayment(Order order): PaymentResult',
      '+ processRefund(Order order): RefundResult'
    ])}

    ${renderUMLBox(1640, 760, 560, 'CodPaymentStrategy', null, [], [
      '+ processPayment(Order order): PaymentResult',
      '+ processRefund(Order order): RefundResult'
    ])}
    ${renderConnector(1920, 690, 1920, 760, 'implements', true)}

    ${renderUMLBox(1640, 930, 560, 'WalletPaymentStrategy', null, [
      '- walletClient: WalletServiceClient'
    ], [
      '+ processPayment(Order order): PaymentResult',
      '+ processRefund(Order order): RefundResult'
    ])}
    ${renderConnector(1920, 870, 1920, 930, 'implements', true)}

    ${renderUMLBox(1640, 1140, 560, 'RazorpayPaymentStrategy', null, [
      '- razorpayClient: RazorpayClient'
    ], [
      '+ processPayment(Order order): PaymentResult',
      '+ verifySignature(orderId, payId, sig): boolean',
      '+ processRefund(Order order): RefundResult'
    ])}
    ${renderConnector(1920, 1075, 1920, 1140, 'implements', true)}


    <!-- 5. PRODUCT SERVICE CONTAINER -->
    ${renderServiceContainer(2280, 480, 1060, 1070, 'product', 'Product Service', '8082', 'Catalog &amp; Optimistic Inventory Locking')}
    ${renderUMLBox(2320, 560, 980, 'Product', null, [
      '- id: Long',
      '- categoryId: Long',
      '- merchantId: Long',
      '- sku: String',
      '- name: String',
      '- price: BigDecimal',
      '- active: Boolean'
    ], [
      '+ isOwnedBy(Long merchantId): boolean',
      '+ updateDetails(ProductUpdateDTO dto): void'
    ])}

    ${renderUMLBox(2320, 960, 980, 'Inventory', null, [
      '- id: Long',
      '- productId: Long',
      '- availableStock: Integer',
      '- reservedStock: Integer',
      '- version: Long  (@Version)'
    ], [
      '+ reserve(int qty): void',
      '+ release(int qty): void',
      '+ commit(int qty): void'
    ])}
    ${renderConnector(2810, 862, 2810, 960, '1-to-1 stock tracking')}


    <!-- ==================== TIER 3 (BOTTOM): WALLET SERVICE & ADMIN SERVICE ==================== -->

    <!-- 6. WALLET SERVICE CONTAINER -->
    ${renderServiceContainer(60, 1590, 1580, 520, 'wallet', 'Wallet Service', '8085', 'Digital Financial Ledger &amp; Pessimistic Locking')}
    ${renderUMLBox(100, 1670, 660, 'Wallet', null, [
      '- id: Long',
      '- customerId: Long',
      '- currentBalance: BigDecimal',
      '- status: WalletStatus',
      '- version: Long'
    ], [
      '+ debit(BigDecimal amount): void',
      '+ credit(BigDecimal amount): void'
    ])}
    ${renderUMLBox(900, 1670, 700, 'WalletTransaction', null, [
      '- id: Long',
      '- walletId: Long',
      '- transactionRef: String',
      '- idempotencyKey: String',
      '- type: String',
      '- amount: BigDecimal'
    ], [
      '+ recordAudit(BigDecimal before, BigDecimal after): void'
    ])}
    ${renderConnector(760, 1800, 900, 1800, 'logs (1:N)')}

    <!-- 7. ADMIN SERVICE CONTAINER -->
    ${renderServiceContainer(1680, 1590, 1660, 520, 'admin', 'Admin Service', '8086', 'Platform Governance &amp; 2-Minute Dispute SLA')}
    ${renderUMLBox(1720, 1670, 760, 'DisputeTicket', null, [
      '- id: Long',
      '- orderId: Long',
      '- customerId: Long',
      '- merchantId: Long',
      '- refundAmount: BigDecimal',
      '- status: DisputeStatus',
      '- merchantDeadline: LocalDateTime'
    ], [
      '+ isSlaBreached(): boolean',
      '+ escalateToAdmin(): void'
    ])}
    ${renderUMLBox(2540, 1670, 760, 'AdminAuditLog', null, [
      '- id: Long',
      '- adminId: Long',
      '- actionType: String',
      '- reason: String',
      '- ipAddress: String'
    ], [
      '+ logAction(String action, String reason, String ip): void'
    ])}


    <!-- ==================== ARCHITECTURE LEDGER & DESIGN PATTERNS FOOTER ==================== -->
    <rect x="60" y="2150" width="3280" height="180" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
    
    <text x="100" y="2185" fill="#0f172a" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="bold" letter-spacing="1">SERVICE-ORIENTED DOMAIN MODEL &amp; DESIGN PATTERN LEDGER</text>
    
    <!-- 4 Pattern callout boxes -->
    <rect x="100" y="2205" width="750" height="52" rx="6" fill="#eef2ff" stroke="#6366f1" stroke-width="1.2"/>
    <text x="120" y="2227" fill="#3730a3" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold">1. Saga Orchestration Pattern (Order Svc)</text>
    <text x="120" y="2246" fill="#4f46e5" font-family="system-ui, -apple-system, sans-serif" font-size="13">CheckoutSagaOrchestrator coordinates stock reservation, payment &amp; rollbacks</text>

    <rect x="890" y="2205" width="750" height="52" rx="6" fill="#ecfdf5" stroke="#10b981" stroke-width="1.2"/>
    <text x="910" y="2227" fill="#065f46" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold">2. Strategy Pattern (Payment Processing)</text>
    <text x="910" y="2246" fill="#059669" font-family="system-ui, -apple-system, sans-serif" font-size="13">PaymentStrategy interface polymorphically implements COD, Wallet, and Razorpay</text>

    <rect x="1680" y="2205" width="780" height="52" rx="6" fill="#f0fdfa" stroke="#14b8a6" stroke-width="1.2"/>
    <text x="1700" y="2227" fill="#115e59" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold">3. Concurrency Patterns (Optimistic vs Pessimistic)</text>
    <text x="1700" y="2246" fill="#0d9488" font-family="system-ui, -apple-system, sans-serif" font-size="13">@Version in Product Inventory • @Lock(PESSIMISTIC_WRITE) in Digital Wallet</text>

    <rect x="2500" y="2205" width="800" height="52" rx="6" fill="#fff1f2" stroke="#f43f5e" stroke-width="1.2"/>
    <text x="2520" y="2227" fill="#9f1239" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="bold">4. Governance &amp; Security Patterns</text>
    <text x="2520" y="2246" fill="#e11d48" font-family="system-ui, -apple-system, sans-serif" font-size="13">2-Minute Dispute SLA Scheduler • Edge JwtAuthenticationFilter Perimeter</text>

    <text x="100" y="2295" fill="#475569" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="600">Legend: Solid Lines = Direct Class Associations (1:N, 1:1)  •  Dashed Lines = Strategy Polymorphism &amp; Saga Coordination  •  Zero compile-time coupling between services.</text>
  </svg>`;
}

// =========================================================================
// 3. ULTRA HIGH-RES ARCHITECTURE DIAGRAM (Matches Clean Minimalist Mermaid)
// =========================================================================
function buildHQArchitectureSvg() {
  const w = 2800;
  const h = 2100;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="background-color:#141416;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;">
    <rect width="${w}" height="${h}" fill="#141416"/>

    <!-- TIER 1: CLIENT LAYER -->
    <rect x="80" y="60" width="2640" height="220" rx="10" fill="#1c1c1f" stroke="#3f3f46" stroke-width="2"/>
    <text x="110" y="105" fill="#a1a1aa" font-size="22" font-weight="bold" letter-spacing="1">Client Layer</text>

    <!-- SPA Box -->
    <rect x="350" y="125" width="850" height="120" rx="8" fill="#242427" stroke="#52525b" stroke-width="2"/>
    <text x="775" y="175" fill="#f4f4f5" font-size="26" font-weight="bold" text-anchor="middle">React 18 + TypeScript SPA (Port: 5173)</text>
    <text x="775" y="215" fill="#a1a1aa" font-size="20" text-anchor="middle">Storefront, Merchant Management &amp; Dispute SLA Portal</text>

    <!-- Postman Box -->
    <rect x="1550" y="125" width="850" height="120" rx="8" fill="#242427" stroke="#52525b" stroke-width="2"/>
    <text x="1975" y="175" fill="#f4f4f5" font-size="26" font-weight="bold" text-anchor="middle">Postman / Newman Test Suite</text>
    <text x="1975" y="215" fill="#a1a1aa" font-size="20" text-anchor="middle">Automated End-to-End Regression (37 Acceptance Criteria)</text>

    <!-- Connectors: Clients to Gateway -->
    <line x1="775" y1="245" x2="775" y2="380" stroke="#71717a" stroke-width="3"/>
    <rect x="660" y="295" width="230" height="40" rx="6" fill="#141416" stroke="#3f3f46" stroke-width="1.5"/>
    <text x="775" y="322" fill="#e4e4e7" font-size="18" font-weight="bold" text-anchor="middle">HTTP REST / Cookies</text>

    <line x1="1975" y1="245" x2="1975" y2="380" stroke="#71717a" stroke-width="3"/>
    <rect x="1860" y="295" width="230" height="40" rx="6" fill="#141416" stroke="#3f3f46" stroke-width="1.5"/>
    <text x="1975" y="322" fill="#e4e4e7" font-size="18" font-weight="bold" text-anchor="middle">HTTP REST / Bearer</text>

    <!-- TIER 2: EDGE &amp; DISCOVERY -->
    <rect x="80" y="380" width="2640" height="300" rx="10" fill="#1c1c1f" stroke="#3f3f46" stroke-width="2"/>
    <text x="110" y="425" fill="#a1a1aa" font-size="22" font-weight="bold" letter-spacing="1">Edge &amp; Discovery Layer</text>

    <!-- API Gateway Box -->
    <rect x="180" y="450" width="1400" height="190" rx="8" fill="#242427" stroke="#52525b" stroke-width="2"/>
    <text x="880" y="495" fill="#ffffff" font-size="28" font-weight="bold" text-anchor="middle">Spring Cloud Gateway (Port: 8080) — Single Edge Ingress</text>
    <text x="880" y="540" fill="#e4e4e7" font-size="22" text-anchor="middle">• Perimeter JWT Validation &amp; Token Relay (X-User-Id, X-User-Role)</text>
    <text x="880" y="580" fill="#a1a1aa" font-size="20" text-anchor="middle">• Centralized CORS Configuration • Dynamic Routing via lb://SERVICE-NAME</text>
    <text x="880" y="618" fill="#a1a1aa" font-size="20" text-anchor="middle">• Distributed Tracing with X-Correlation-Id Injection</text>

    <!-- Eureka Server Box -->
    <rect x="1800" y="450" width="820" height="190" rx="8" fill="#242427" stroke="#52525b" stroke-width="2"/>
    <text x="2210" y="495" fill="#ffffff" font-size="28" font-weight="bold" text-anchor="middle">Eureka Discovery Server (Port: 8761)</text>
    <text x="2210" y="540" fill="#e4e4e7" font-size="22" text-anchor="middle">• Dynamic Service Registry &amp; 30s Heartbeats</text>
    <text x="2210" y="580" fill="#a1a1aa" font-size="20" text-anchor="middle">• 90s Eviction Timer &amp; Self-Preservation Mode</text>
    <text x="2210" y="618" fill="#a1a1aa" font-size="20" text-anchor="middle">• Cluster Dashboard on http://localhost:8761</text>

    <!-- Lookup Line -->
    <line x1="1580" y1="545" x2="1800" y2="545" stroke="#71717a" stroke-width="2.5" stroke-dasharray="6,4"/>
    <rect x="1650" y="525" width="80" height="34" rx="4" fill="#141416" stroke="#3f3f46" stroke-width="1.5"/>
    <text x="1690" y="548" fill="#e4e4e7" font-size="16" font-weight="bold" text-anchor="middle">lookup</text>

    <!-- Connector: Gateway to Core Microservices -->
    <line x1="1400" y1="680" x2="1400" y2="790" stroke="#71717a" stroke-width="3"/>
    <rect x="1220" y="715" width="360" height="42" rx="6" fill="#141416" stroke="#3f3f46" stroke-width="1.5"/>
    <text x="1400" y="743" fill="#e4e4e7" font-size="19" font-weight="bold" text-anchor="middle">Forward to lb://SERVICE-NAME</text>

    <!-- TIER 3: CORE MICROSERVICES -->
    <rect x="80" y="790" width="2640" height="540" rx="10" fill="#1c1c1f" stroke="#3f3f46" stroke-width="2"/>
    <text x="110" y="835" fill="#a1a1aa" font-size="22" font-weight="bold" letter-spacing="1">Core Microservices Layer (Java 8 / Spring Boot 2.7)</text>

    <!-- Service 1: Profile Svc -->
    <g transform="translate(130, 860)">
      <rect width="390" height="430" rx="8" fill="#242427" stroke="#52525b" stroke-width="2"/>
      <rect width="390" height="60" rx="8" fill="#2d2d33"/>
      <text x="195" y="40" fill="#ffffff" font-size="24" font-weight="bold" text-anchor="middle">Profile Svc (:8081)</text>
      <text x="25" y="105" fill="#f4f4f5" font-size="19">• User Registration</text>
      <text x="25" y="145" fill="#f4f4f5" font-size="19">• BCrypt Password Hash</text>
      <text x="25" y="185" fill="#f4f4f5" font-size="19">• JWT Access Token</text>
      <text x="25" y="225" fill="#f4f4f5" font-size="19">• Token Rotation (RTR)</text>
      <text x="25" y="265" fill="#f4f4f5" font-size="19">• Replay Session Wipe</text>
      <text x="25" y="305" fill="#f4f4f5" font-size="19">• GitHub OAuth 2.0</text>
      <text x="25" y="345" fill="#f4f4f5" font-size="19">• User Profile CRUD</text>
      <rect x="20" y="370" width="350" height="42" rx="6" fill="#18181b"/>
      <text x="195" y="398" fill="#a1a1aa" font-size="17" text-anchor="middle">/api/auth/**, /api/profile</text>
    </g>

    <!-- Service 2: Product Svc -->
    <g transform="translate(560, 860)">
      <rect width="390" height="430" rx="8" fill="#242427" stroke="#52525b" stroke-width="2"/>
      <rect width="390" height="60" rx="8" fill="#2d2d33"/>
      <text x="195" y="40" fill="#ffffff" font-size="24" font-weight="bold" text-anchor="middle">Product Svc (:8082)</text>
      <text x="25" y="105" fill="#f4f4f5" font-size="19">• Catalog Browsing</text>
      <text x="25" y="145" fill="#f4f4f5" font-size="19">• Keyword Search</text>
      <text x="25" y="185" fill="#f4f4f5" font-size="19">• Category Hierarchy</text>
      <text x="25" y="225" fill="#f4f4f5" font-size="19">• Merchant IDOR Check</text>
      <text x="25" y="265" fill="#f4f4f5" font-size="19">• Stock Reservation</text>
      <text x="25" y="305" fill="#f4f4f5" font-size="19">• Compensating Release</text>
      <text x="25" y="345" fill="#f4f4f5" font-size="19">• @Version Optimistic</text>
      <rect x="20" y="370" width="350" height="42" rx="6" fill="#18181b"/>
      <text x="195" y="398" fill="#a1a1aa" font-size="17" text-anchor="middle">/api/products/**</text>
    </g>

    <!-- Service 3: Cart Svc -->
    <g transform="translate(990, 860)">
      <rect width="390" height="430" rx="8" fill="#242427" stroke="#52525b" stroke-width="2"/>
      <rect width="390" height="60" rx="8" fill="#2d2d33"/>
      <text x="195" y="40" fill="#ffffff" font-size="24" font-weight="bold" text-anchor="middle">Cart Svc (:8083)</text>
      <text x="25" y="105" fill="#f4f4f5" font-size="19">• Customer Basket</text>
      <text x="25" y="145" fill="#f4f4f5" font-size="19">• Live Price Verify</text>
      <text x="25" y="185" fill="#f4f4f5" font-size="19">• Price Tamper Reject</text>
      <text x="25" y="225" fill="#f4f4f5" font-size="19">• Quantity Updates</text>
      <text x="25" y="265" fill="#f4f4f5" font-size="19">• Line Subtotals Math</text>
      <text x="25" y="305" fill="#f4f4f5" font-size="19">• Total Calculation</text>
      <text x="25" y="345" fill="#f4f4f5" font-size="19">• Post-Order Clear</text>
      <rect x="20" y="370" width="350" height="42" rx="6" fill="#18181b"/>
      <text x="195" y="398" fill="#a1a1aa" font-size="17" text-anchor="middle">/api/cart/**</text>
    </g>

    <!-- Service 4: Order Svc -->
    <g transform="translate(1420, 860)">
      <rect width="390" height="430" rx="8" fill="#242427" stroke="#52525b" stroke-width="2"/>
      <rect width="390" height="60" rx="8" fill="#2d2d33"/>
      <text x="195" y="40" fill="#ffffff" font-size="24" font-weight="bold" text-anchor="middle">Order Svc (:8084)</text>
      <text x="25" y="105" fill="#f4f4f5" font-size="19">• Pre-Persist Saga</text>
      <text x="25" y="145" fill="#f4f4f5" font-size="19">• PAYMENT_PENDING</text>
      <text x="25" y="185" fill="#f4f4f5" font-size="19">• Idempotent Dedupe</text>
      <text x="25" y="225" fill="#f4f4f5" font-size="19">• Price Snapshots</text>
      <text x="25" y="265" fill="#f4f4f5" font-size="19">• Razorpay HMAC Sign</text>
      <text x="25" y="305" fill="#f4f4f5" font-size="19">• Background Worker</text>
      <text x="25" y="345" fill="#f4f4f5" font-size="19">• Status Transitions</text>
      <rect x="20" y="370" width="350" height="42" rx="6" fill="#18181b"/>
      <text x="195" y="398" fill="#a1a1aa" font-size="17" text-anchor="middle">/api/orders/**</text>
    </g>

    <!-- Service 5: Wallet Svc -->
    <g transform="translate(1850, 860)">
      <rect width="390" height="430" rx="8" fill="#242427" stroke="#52525b" stroke-width="2"/>
      <rect width="390" height="60" rx="8" fill="#2d2d33"/>
      <text x="195" y="40" fill="#ffffff" font-size="24" font-weight="bold" text-anchor="middle">Wallet Svc (:8085)</text>
      <text x="25" y="105" fill="#f4f4f5" font-size="19">• Digital Ledger</text>
      <text x="25" y="145" fill="#f4f4f5" font-size="19">• SELECT FOR UPDATE</text>
      <text x="25" y="185" fill="#f4f4f5" font-size="19">• Zero Double-Spend</text>
      <text x="25" y="225" fill="#f4f4f5" font-size="19">• Balance Top-up</text>
      <text x="25" y="265" fill="#f4f4f5" font-size="19">• Bank Withdrawal</text>
      <text x="25" y="305" fill="#f4f4f5" font-size="19">• Idempotent Debit</text>
      <text x="25" y="345" fill="#f4f4f5" font-size="19">• Compensating Refund</text>
      <rect x="20" y="370" width="350" height="42" rx="6" fill="#18181b"/>
      <text x="195" y="398" fill="#a1a1aa" font-size="17" text-anchor="middle">/api/wallet/**</text>
    </g>

    <!-- Service 6: Admin Svc -->
    <g transform="translate(2280, 860)">
      <rect width="390" height="430" rx="8" fill="#242427" stroke="#52525b" stroke-width="2"/>
      <rect width="390" height="60" rx="8" fill="#2d2d33"/>
      <text x="195" y="40" fill="#ffffff" font-size="24" font-weight="bold" text-anchor="middle">Admin Svc (:8086)</text>
      <text x="25" y="105" fill="#f4f4f5" font-size="19">• Platform Big Numbers</text>
      <text x="25" y="145" fill="#f4f4f5" font-size="19">• Merchant Review</text>
      <text x="25" y="185" fill="#f4f4f5" font-size="19">• Fraud Suspension</text>
      <text x="25" y="225" fill="#f4f4f5" font-size="19">• 2-Min Dispute SLA</text>
      <text x="25" y="265" fill="#f4f4f5" font-size="19">• Auto-Escalation</text>
      <text x="25" y="305" fill="#f4f4f5" font-size="19">• Admin Override</text>
      <text x="25" y="345" fill="#f4f4f5" font-size="19">• Immutable Audit</text>
      <rect x="20" y="370" width="350" height="42" rx="6" fill="#18181b"/>
      <text x="195" y="398" fill="#a1a1aa" font-size="17" text-anchor="middle">/api/admin/**, /disputes</text>
    </g>

    <!-- TIER 4: DATABASE LAYER -->
    <rect x="80" y="1380" width="2640" height="260" rx="10" fill="#1c1c1f" stroke="#3f3f46" stroke-width="2"/>
    <text x="110" y="1425" fill="#a1a1aa" font-size="22" font-weight="bold" letter-spacing="1">Database Per Service Layer (MySQL 8.0 — Zero Cross-Database Foreign Keys)</text>

    <!-- DB 1 to 6 -->
    <g transform="translate(130, 1460)">
      <rect width="390" height="150" rx="8" fill="#242427" stroke="#52525b" stroke-width="2"/>
      <text x="195" y="45" fill="#ffffff" font-size="24" font-weight="bold" text-anchor="middle">[( profile_db )]</text>
      <text x="195" y="85" fill="#e4e4e7" font-size="19" text-anchor="middle">users • user_roles</text>
      <text x="195" y="115" fill="#a1a1aa" font-size="18" text-anchor="middle">refresh_tokens</text>
    </g>

    <g transform="translate(560, 1460)">
      <rect width="390" height="150" rx="8" fill="#242427" stroke="#52525b" stroke-width="2"/>
      <text x="195" y="45" fill="#ffffff" font-size="24" font-weight="bold" text-anchor="middle">[( product_db )]</text>
      <text x="195" y="85" fill="#e4e4e7" font-size="19" text-anchor="middle">categories • products</text>
      <text x="195" y="115" fill="#a1a1aa" font-size="18" text-anchor="middle">inventory (@Version)</text>
    </g>

    <g transform="translate(990, 1460)">
      <rect width="390" height="150" rx="8" fill="#242427" stroke="#52525b" stroke-width="2"/>
      <text x="195" y="45" fill="#ffffff" font-size="24" font-weight="bold" text-anchor="middle">[( cart_db )]</text>
      <text x="195" y="85" fill="#e4e4e7" font-size="19" text-anchor="middle">carts (sessions)</text>
      <text x="195" y="115" fill="#a1a1aa" font-size="18" text-anchor="middle">cart_items</text>
    </g>

    <g transform="translate(1420, 1460)">
      <rect width="390" height="150" rx="8" fill="#242427" stroke="#52525b" stroke-width="2"/>
      <text x="195" y="45" fill="#ffffff" font-size="24" font-weight="bold" text-anchor="middle">[( order_db )]</text>
      <text x="195" y="85" fill="#e4e4e7" font-size="19" text-anchor="middle">orders • order_items</text>
      <text x="195" y="115" fill="#a1a1aa" font-size="18" text-anchor="middle">payment_records</text>
    </g>

    <g transform="translate(1850, 1460)">
      <rect width="390" height="150" rx="8" fill="#242427" stroke="#52525b" stroke-width="2"/>
      <text x="195" y="45" fill="#ffffff" font-size="24" font-weight="bold" text-anchor="middle">[( wallet_db )]</text>
      <text x="195" y="85" fill="#e4e4e7" font-size="19" text-anchor="middle">wallets (DECIMAL(12,2))</text>
      <text x="195" y="115" fill="#a1a1aa" font-size="18" text-anchor="middle">wallet_transactions</text>
    </g>

    <g transform="translate(2280, 1460)">
      <rect width="390" height="150" rx="8" fill="#242427" stroke="#52525b" stroke-width="2"/>
      <text x="195" y="45" fill="#ffffff" font-size="24" font-weight="bold" text-anchor="middle">[( admin_db )]</text>
      <text x="195" y="85" fill="#e4e4e7" font-size="19" text-anchor="middle">dispute_tickets (2m SLA)</text>
      <text x="195" y="115" fill="#a1a1aa" font-size="18" text-anchor="middle">admin_audit_logs</text>
    </g>

    <!-- Connectors: Services to DBs -->
    <line x1="325" y1="1290" x2="325" y2="1460" stroke="#71717a" stroke-width="2.5"/>
    <line x1="755" y1="1290" x2="755" y2="1460" stroke="#71717a" stroke-width="2.5"/>
    <line x1="1185" y1="1290" x2="1185" y2="1460" stroke="#71717a" stroke-width="2.5"/>
    <line x1="1615" y1="1290" x2="1615" y2="1460" stroke="#71717a" stroke-width="2.5"/>
    <line x1="2045" y1="1290" x2="2045" y2="1460" stroke="#71717a" stroke-width="2.5"/>
    <line x1="2475" y1="1290" x2="2475" y2="1460" stroke="#71717a" stroke-width="2.5"/>

    <!-- TIER 5: EXTERNAL SERVICES -->
    <rect x="80" y="1690" width="2640" height="180" rx="10" fill="#1c1c1f" stroke="#3f3f46" stroke-width="2"/>
    <text x="110" y="1735" fill="#a1a1aa" font-size="22" font-weight="bold" letter-spacing="1">External Third-Party Integrations</text>

    <!-- Razorpay Box -->
    <rect x="180" y="1760" width="1180" height="90" rx="8" fill="#242427" stroke="#52525b" stroke-width="2"/>
    <text x="770" y="1800" fill="#ffffff" font-size="24" font-weight="bold" text-anchor="middle">Razorpay Payment Gateway API (https://api.razorpay.com)</text>
    <text x="770" y="1832" fill="#a1a1aa" font-size="19" text-anchor="middle">Order Intent • Checkout.js Modal • HMAC-SHA256 Cryptographic Verification</text>

    <!-- GitHub OAuth Box -->
    <rect x="1440" y="1760" width="1180" height="90" rx="8" fill="#242427" stroke="#52525b" stroke-width="2"/>
    <text x="2030" y="1800" fill="#ffffff" font-size="24" font-weight="bold" text-anchor="middle">GitHub OAuth 2.0 Social Login (https://github.com/login/oauth)</text>
    <text x="2030" y="1832" fill="#a1a1aa" font-size="19" text-anchor="middle">Authorization Code Grant • State CSRF Verification • Profile Account Linking</text>

    <!-- Connecting line from Order to Razorpay, Profile to GitHub -->
    <line x1="1615" y1="1610" x2="1615" y2="1690" stroke="#71717a" stroke-width="2" stroke-dasharray="6,4"/>
    <line x1="325" y1="1610" x2="325" y2="1690" stroke="#71717a" stroke-width="2" stroke-dasharray="6,4"/>
  </svg>`;
}

async function run() {
  console.log('Rendering Ultra High-Resolution (4K UHD) Diagrams with Resvg...');

  const tasks = [
    { name: 'er_diagram', svg: buildHQErSvg(), width: 3200 },
    { name: 'class_diagram', svg: buildHQClassSvg(), width: 3400 },
    { name: 'architecture_diagram', svg: buildHQArchitectureSvg(), width: 3400 }
  ];

  for (const t of tasks) {
    const svgPathDocs = path.join(DOCS_DIR, `${t.name}.svg`);
    const pngPathDocs = path.join(DOCS_DIR, `${t.name}.png`);
    const svgPathArtifact = path.join(ARTIFACT_DIR, `${t.name}.svg`);
    const pngPathArtifact = path.join(ARTIFACT_DIR, `${t.name}.png`);

    fs.writeFileSync(svgPathDocs, t.svg);
    fs.writeFileSync(svgPathArtifact, t.svg);

    // Render with 3200-3400px width for razor-sharp, ultra-high resolution
    const resvg = new Resvg(t.svg, {
      fitTo: { mode: 'width', value: t.width }
    });
    const pngBuffer = resvg.render().asPng();

    fs.writeFileSync(pngPathDocs, pngBuffer);
    fs.writeFileSync(pngPathArtifact, pngBuffer);

    console.log(`Rendered: ${t.name}.png (${(pngBuffer.length / 1024).toFixed(1)} KB at ${t.width}px width)`);
  }

  console.log('ALL ULTRA HIGH-RES DIAGRAMS COMPLETED SUCCESSFULLY!');
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});

