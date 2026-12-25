const pptxgen = require('pptxgenjs');
const path = require('path');

const pres = new pptxgen();
pres.layout = 'LAYOUT_16x9';
pres.author = 'E-ShoppingZone Engineering Team';
pres.company = 'Capgemini / E-ShoppingZone';
pres.title = 'E-ShoppingZone Enterprise Microservices Platform Architecture';

// Define Color Palette
const COLORS = {
  bgLight: 'F8FAFC',
  navyDark: '0F172A',
  navyCard: '1E293B',
  bluePrimary: '2563EB',
  blueLight: 'EFF6FF',
  indigo: '4F46E5',
  indigoLight: 'EEF2FF',
  emerald: '059669',
  emeraldLight: 'ECFDF5',
  amber: 'D97706',
  amberLight: 'FFFBEB',
  rose: 'E11D48',
  roseLight: 'FFF1F2',
  slateDark: '334155',
  slateMuted: '64748B',
  cardBg: 'FFFFFF',
  border: 'CBD5E1',
  white: 'FFFFFF'
};

// Helper: Slide Header
function addHeader(slide, category, title, subtitle) {
  // Category Pill
  slide.addShape(pres.ShapeType.roundRect, {
    x: 0.8, y: 0.35, w: 2.2, h: 0.28,
    fill: { color: COLORS.blueLight },
    line: { color: COLORS.bluePrimary, width: 1 },
    rectRadius: 0.14
  });
  slide.addText(category.toUpperCase(), {
    x: 0.8, y: 0.35, w: 2.2, h: 0.28,
    fontSize: 9, bold: true, color: COLORS.bluePrimary,
    align: 'center', valign: 'middle', fontFace: 'Calibri'
  });

  // Main Title
  slide.addText(title, {
    x: 0.8, y: 0.68, w: 8.4, h: 0.45,
    fontSize: 20, bold: true, color: COLORS.navyDark,
    fontFace: 'Calibri', valign: 'top'
  });

  // Subtitle
  if (subtitle) {
    slide.addText(subtitle, {
      x: 0.8, y: 1.12, w: 8.4, h: 0.32,
      fontSize: 10.5, color: COLORS.slateMuted,
      fontFace: 'Calibri', valign: 'top'
    });
  }

  // Footer subtle line
  slide.addShape(pres.ShapeType.line, {
    x: 0.8, y: 5.2, w: 8.4, h: 0,
    line: { color: COLORS.border, width: 1 }
  });

  // Footer text
  slide.addText('E-ShoppingZone Enterprise Microservices Platform', {
    x: 0.8, y: 5.25, w: 5.0, h: 0.25,
    fontSize: 9, color: COLORS.slateMuted, fontFace: 'Calibri'
  });
  slide.addText('Confidential • Architectural Specification', {
    x: 5.8, y: 5.25, w: 3.4, h: 0.25,
    fontSize: 9, color: COLORS.slateMuted, fontFace: 'Calibri', align: 'right'
  });
}

// -------------------------------------------------------------
// SLIDE 1: Title Slide
// -------------------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.navyDark };

  slide.addShape(pres.ShapeType.rect, {
    x: 0, y: 0, w: 10, h: 0.15,
    fill: { color: COLORS.bluePrimary }
  });

  slide.addShape(pres.ShapeType.roundRect, {
    x: 1.0, y: 1.2, w: 2.8, h: 0.35,
    fill: { color: '1E293B' },
    line: { color: COLORS.bluePrimary, width: 1.5 },
    rectRadius: 0.15
  });
  slide.addText('ENTERPRISE ARCHITECTURE DECK', {
    x: 1.0, y: 1.2, w: 2.8, h: 0.35,
    fontSize: 10, bold: true, color: '60A5FA', align: 'center', valign: 'middle'
  });

  slide.addText('E-ShoppingZone', {
    x: 1.0, y: 1.7, w: 8.0, h: 0.9,
    fontSize: 40, bold: true, color: COLORS.white, fontFace: 'Calibri'
  });

  slide.addText('Scalable, Resilient Distributed E-Commerce Platform Built on Java 8 & Spring Cloud', {
    x: 1.0, y: 2.65, w: 8.0, h: 0.5,
    fontSize: 16, color: '94A3B8', fontFace: 'Calibri'
  });

  const pillars = [
    { label: 'Core Baseline', val: 'Java 8 • Spring Boot 2.7 • Spring Cloud' },
    { label: 'Distributed Pattern', val: 'Eureka Registry • API Gateway • Saga State-Machine' },
    { label: 'Data Isolation', val: 'Database-per-Service (6 Independent MySQL Schemas)' },
    { label: 'Quality Target', val: '80%+ Test Coverage • JaCoCo • Postman Automated' }
  ];

  pillars.forEach((p, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 1.0 + col * 4.1;
    const y = 3.35 + row * 0.8;

    slide.addShape(pres.ShapeType.roundRect, {
      x, y, w: 3.9, h: 0.68,
      fill: { color: COLORS.navyCard },
      line: { color: '334155', width: 1 },
      rectRadius: 0.08
    });
    slide.addText(p.label.toUpperCase(), {
      x: x + 0.15, y: y + 0.08, w: 3.6, h: 0.22,
      fontSize: 9, bold: true, color: '38BDF8', fontFace: 'Calibri'
    });
    slide.addText(p.val, {
      x: x + 0.15, y: y + 0.32, w: 3.6, h: 0.3,
      fontSize: 11, color: COLORS.white, fontFace: 'Calibri'
    });
  });

  slide.addNotes(
    `TALKING POINTS FOR PRESENTER:
- "Welcome everyone. Today I am thrilled to present E-ShoppingZone, an enterprise-grade e-commerce microservices platform.
- The platform was designed and engineered to meet strict enterprise specifications, adhering to a Java 8 baseline and modern Spring Cloud architecture.
- In this presentation, I will walk you through our complete architecture diagram, our service responsibilities and endpoints, our database-per-service ER diagram, our domain class diagram, our unique transaction patterns like the Pre-Persistence Saga, our defense-in-depth security model, our 80%+ test suite, and an end-to-end trace from customer input to final output.
- I will explain all concepts in simple, transparent terms so you can clearly see how every service functions seamlessly without unnecessary complexity."`
  );
}

// -------------------------------------------------------------
// SLIDE 2: Platform Introduction & Business Objectives
// -------------------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.bgLight };
  addHeader(slide, 'Platform Overview', 'Introduction to E-ShoppingZone', 'A distributed e-commerce ecosystem designed for reliability, speed, and governance');

  slide.addShape(pres.ShapeType.roundRect, {
    x: 0.8, y: 1.5, w: 8.4, h: 0.8,
    fill: { color: COLORS.blueLight },
    line: { color: COLORS.bluePrimary, width: 1 },
    rectRadius: 0.1
  });
  slide.addText('In Simple Terms: What is E-ShoppingZone?', {
    x: 1.0, y: 1.55, w: 8.0, h: 0.28,
    fontSize: 12, bold: true, color: COLORS.bluePrimary
  });
  slide.addText('Think of it like Amazon or Flipkart: an online shopping marketplace where Customers can freely browse, add items to cart, and pay via Wallet or Razorpay, while independent Merchants manage their own products and stock, and Platform Admins ensure dispute resolution and fair operation.', {
    x: 1.0, y: 1.85, w: 8.0, h: 0.4,
    fontSize: 11, color: COLORS.navyDark
  });

  const pillars = [
    {
      title: '1. Seamless Customer Shopping',
      color: COLORS.bluePrimary,
      items: [
        'Unauthenticated catalog browsing & multi-criteria search',
        'Secure registration with BCrypt & JWT token management',
        'Real-time authoritative cart calculation & stock reservation',
        'Multi-channel payment: Digital Wallet, Razorpay UPI/Cards, COD',
        'Transparent order history and dispute filing within 2 minutes'
      ]
    },
    {
      title: '2. Merchant Autonomy & Control',
      color: COLORS.emerald,
      items: [
        'Controlled onboarding via verified administrative invite tokens',
        'Full lifecycle management of catalog products (CRUD)',
        'Granular inventory control with optimistic version locking',
        'Strict Resource Ownership (IDOR Protection) between sellers',
        'Direct participation in dispute tickets (Accept or Reject)'
      ]
    },
    {
      title: '3. Platform Governance & SLAs',
      color: COLORS.indigo,
      items: [
        'Centralized executive KPI dashboard ("Big Numbers")',
        'Merchant account verification, approval, and fraud banning',
        'Automated 2-minute dispute SLA countdown with auto-escalation',
        'Admin dispute refund override via distributed Saga compensation',
        'Immutable chronological audit logging across all admin operations'
      ]
    }
  ];

  pillars.forEach((p, idx) => {
    const x = 0.8 + idx * 2.87;
    const y = 2.45;
    slide.addShape(pres.ShapeType.roundRect, {
      x, y, w: 2.67, h: 2.6,
      fill: { color: COLORS.white },
      line: { color: COLORS.border, width: 1 },
      rectRadius: 0.1
    });
    slide.addShape(pres.ShapeType.roundRect, {
      x: x + 0.1, y: y + 0.1, w: 2.47, h: 0.35,
      fill: { color: p.color },
      rectRadius: 0.06
    });
    slide.addText(p.title, {
      x: x + 0.1, y: y + 0.1, w: 2.47, h: 0.35,
      fontSize: 11, bold: true, color: COLORS.white, align: 'center', valign: 'middle'
    });

    let bulletY = y + 0.55;
    p.items.forEach(item => {
      slide.addText('• ' + item, {
        x: x + 0.15, y: bulletY, w: 2.37, h: 0.38,
        fontSize: 9.5, color: COLORS.slateDark, fontFace: 'Calibri'
      });
      bulletY += 0.38;
    });
  });

  slide.addNotes(
    `TALKING POINTS FOR PRESENTER:
- "To kick things off, what problem does E-ShoppingZone solve?
- In simple terms: traditional monolith systems bundle everything into a single massive codebase. If the billing code fails or experiences high traffic, the whole store goes offline.
- E-ShoppingZone separates these concerns into autonomous microservices serving Customers, Merchants, and Admins."`
  );
}

// -------------------------------------------------------------
// SLIDE 3: Architectural Approaches & Stack
// -------------------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.bgLight };
  addHeader(slide, 'Architecture & Stack', 'Architectural Approaches & Technology Stack', 'Strict Java 8 standards paired with modern reactive edge routing and distributed patterns');

  const approaches = [
    {
      title: 'Microservices Topology',
      subtitle: 'Decoupled Domain Autonomy',
      desc: 'Each service (Product, Cart, Order, Profile, Wallet, Admin) is an autonomous Spring Boot application with its own configuration, port, and database.',
      badge: 'Domain-Driven'
    },
    {
      title: 'Database-Per-Service',
      subtitle: 'Zero Cross-DB Couplings',
      desc: 'Strict data boundary: services never touch each others MySQL schemas. Data is exchanged exclusively via REST APIs and scalar ID references.',
      badge: 'Data Isolation'
    },
    {
      title: 'Dynamic Service Discovery',
      subtitle: 'Netflix Eureka Registry',
      desc: 'Eliminates hardcoded hostnames or ports. Services dynamically register their health heartbeats on Eureka; Gateway routes requests via logical service IDs.',
      badge: 'High Availability'
    },
    {
      title: 'Reactive Perimeter Security',
      subtitle: 'Spring Cloud Gateway Edge',
      desc: 'Perimeter JWT validation at the ingress. Gateway verifies tokens, manages CORS, logs correlation IDs, and forwards trusted claims to downstream services.',
      badge: 'Defense-in-Depth'
    }
  ];

  approaches.forEach((app, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 0.8 + col * 4.3;
    const y = 1.5 + row * 1.55;

    slide.addShape(pres.ShapeType.roundRect, {
      x, y, w: 4.1, h: 1.4,
      fill: { color: COLORS.white },
      line: { color: COLORS.border, width: 1 },
      rectRadius: 0.1
    });

    slide.addShape(pres.ShapeType.roundRect, {
      x: x + 0.15, y: y + 0.12, w: 1.2, h: 0.22,
      fill: { color: COLORS.blueLight },
      line: { color: COLORS.bluePrimary, width: 0.8 },
      rectRadius: 0.05
    });
    slide.addText(app.badge, {
      x: x + 0.15, y: y + 0.12, w: 1.2, h: 0.22,
      fontSize: 8, bold: true, color: COLORS.bluePrimary, align: 'center', valign: 'middle'
    });

    slide.addText(app.title, {
      x: x + 1.45, y: y + 0.1, w: 2.5, h: 0.25,
      fontSize: 12, bold: true, color: COLORS.navyDark
    });
    slide.addText(app.subtitle, {
      x: x + 0.15, y: y + 0.38, w: 3.8, h: 0.2,
      fontSize: 9.5, bold: true, color: COLORS.slateMuted
    });
    slide.addText(app.desc, {
      x: x + 0.15, y: y + 0.62, w: 3.8, h: 0.68,
      fontSize: 9.5, color: COLORS.slateDark
    });
  });

  slide.addShape(pres.ShapeType.roundRect, {
    x: 0.8, y: 4.65, w: 8.4, h: 0.45,
    fill: { color: COLORS.navyDark },
    rectRadius: 0.08
  });
  slide.addText('CORE STACK: Java 8 (1.8) • Spring Boot 2.7.18 • Spring Cloud 2021.0.9 • React 18 (Vite + TS) • MySQL 8.0 • JJWT 0.11.5 • Razorpay SDK', {
    x: 0.8, y: 4.65, w: 8.4, h: 0.45,
    fontSize: 9.5, bold: true, color: COLORS.white, align: 'center', valign: 'middle'
  });

  slide.addNotes(
    `TALKING POINTS FOR PRESENTER:
- "Here are the four foundational approaches:
  1. Microservices Topology
  2. Database-per-Service
  3. Dynamic Service Discovery via Netflix Eureka
  4. Reactive Perimeter Security at Spring Cloud Gateway
- All compiled strictly to Java 8 bytecode."`
  );
}

// -------------------------------------------------------------
// SLIDE 4: High-Level Architecture Diagram (VISUAL IMAGE EMBEDDED)
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.navyDark };
  addHeader(slide, 'System Architecture', 'High-Level Microservices Architecture Diagram', 'Visual diagram illustrating multi-tier topology, edge gateway, microservices, databases & external services');

  const imgPath = path.resolve(__dirname, '..', 'docs', 'architecture', 'architecture_diagram.png');
  slide.addImage({ path: imgPath, x: 0.8, y: 1.45, w: 8.4, h: 3.65 });

  slide.addNotes(
    `TALKING POINTS FOR PRESENTER:
- "Here is the master Architecture Diagram of E-ShoppingZone displayed on screen.
- Notice the clear separation of 5 tiers:
  1. Top: Client Layer (React 18 SPA and Postman test suite).
  2. Edge: Spring Cloud Gateway on port 8080 and Eureka Discovery on port 8761.
  3. Microservices: 6 core microservices running independently on ports 8081 through 8086.
  4. Data Layer: 6 isolated MySQL databases adhering strictly to Database-per-Service.
  5. External Layer: Razorpay Gateway and GitHub OAuth 2.0.
- All client requests enter via the Gateway; services communicate via load-balanced RestTemplate."`
  );
}

// SLIDE 5: Quality Assurance & Validation
// -------------------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.bgLight };
  addHeader(slide, 'Quality Assurance', 'Architectural Validation & Verification', 'How we verified the distributed design holds up under real-world conditions');

  const validations = [
    {
      title: '1. Dynamic Service Registration & Heartbeats',
      how: 'Validated via Netflix Eureka dashboard at :8761. Every service automatically sends heartbeats every 30 seconds. If an instance halts, Eureka de-registers it within 90 seconds, preventing traffic routing to dead nodes.'
    },
    {
      title: '2. Strict Database Boundary Isolation',
      how: 'Validated by schema auditing: zero cross-database SQL queries or foreign keys. All inter-service relationships (e.g., customerId in orders) are stored as simple scalar IDs and resolved at the application layer.'
    },
    {
      title: '3. Perimeter JWT Verification & Token Relay',
      how: 'Validated by injecting tampered or expired tokens at the API Gateway. The Gateway rejects unauthorized requests with 401 Unauthorized before they can reach internal services, stripping untrusted client headers.'
    },
    {
      title: '4. Concurrency & Double-Spend Protection',
      how: 'Validated via multi-threaded stress tests against Wallet Service. Pessimistic row locking (SELECT ... FOR UPDATE) and unique idempotency keys prevent double debits on simultaneous checkout requests.'
    },
    {
      title: '5. Pre-Persistence Saga & Crash Recovery',
      how: 'Validated by simulating service failure after wallet debit. The background OrderReconciliationScheduler queries Wallet Service and confirms or rolls back orphan orders without losing customer money.'
    },
    {
      title: '6. 37 Traceable Acceptance Criteria Checklist',
      how: 'Validated through end-to-end Postman & Newman regression tests covering 100% of functional requirements: from customer signup to cart calculation, Razorpay webhook/HMAC checks, and admin SLA escalation.'
    }
  ];

  validations.forEach((v, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 0.8 + col * 4.3;
    const y = 1.5 + row * 1.18;

    slide.addShape(pres.ShapeType.roundRect, {
      x, y, w: 4.1, h: 1.08,
      fill: { color: COLORS.white },
      line: { color: COLORS.border, width: 1 },
      rectRadius: 0.08
    });
    slide.addText(v.title, {
      x: x + 0.15, y: y + 0.1, w: 3.8, h: 0.25,
      fontSize: 10.5, bold: true, color: COLORS.bluePrimary
    });
    slide.addText(v.how, {
      x: x + 0.15, y: y + 0.35, w: 3.8, h: 0.65,
      fontSize: 9, color: COLORS.slateDark
    });
  });

  slide.addNotes(
    `TALKING POINTS FOR PRESENTER:
- "Here is how our architecture was verified across dynamic discovery, database boundaries, perimeter security, concurrency, crash recovery, and all 37 acceptance criteria."`
  );
}

// -------------------------------------------------------------
// SLIDE 6: Test Script Coverage & Framework
// -------------------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.bgLight };
  addHeader(slide, 'Testing & Quality', 'Test Script Coverage (80%+) & Test Framework', 'Rigorous testing pyramid: Unit, Slice Integration, Security, and Automated E2E Regression');

  slide.addShape(pres.ShapeType.roundRect, {
    x: 0.8, y: 1.5, w: 2.6, h: 3.5,
    fill: { color: COLORS.navyDark },
    rectRadius: 0.1
  });
  slide.addText('> 80%', {
    x: 0.8, y: 1.8, w: 2.6, h: 0.8,
    fontSize: 42, bold: true, color: '38BDF8', align: 'center'
  });
  slide.addText('Code & Branch Coverage\nTarget Across Services', {
    x: 0.8, y: 2.65, w: 2.6, h: 0.45,
    fontSize: 11, bold: true, color: COLORS.white, align: 'center'
  });
  slide.addText('Enforced via JaCoCo Maven Plugin (0.8.11) with exclusions on non-business boilerplate (DTOs, entities, configs). Monitored on SonarQube quality gate dashboard.', {
    x: 1.0, y: 3.25, w: 2.2, h: 1.5,
    fontSize: 9, color: '94A3B8', align: 'center'
  });

  const tools = [
    {
      name: 'JUnit 5 (Jupiter)',
      scope: 'Unit & Business Logic Testing',
      desc: 'Framed core business assertions, parameterized tests, exception tests, and test lifecycle hooks across all service implementations.'
    },
    {
      name: 'Mockito (3.x / 4.x)',
      scope: 'Dependency & Client Mocking',
      desc: 'Mocked external collaborators (repositories, RestTemplate HTTP clients, security contexts) to isolate pure domain logic in unit tests.'
    },
    {
      name: 'MockMvc & @WebMvcTest',
      scope: 'Controller Slice Integration',
      desc: 'Framed HTTP endpoint testing: verifying JSON status codes (200, 201, 400, 403, 404), path variables, request DTO validations, and CORS headers.'
    },
    {
      name: '@DataJpaTest & TestEntityManager',
      scope: 'Persistence Layer Verification',
      desc: 'Tested repository queries, unique constraint handling (duplicate emails, SKU collision), and JPA cascade behaviors.'
    },
    {
      name: 'Spring Security Test',
      scope: 'RBAC & Perimeter Defense',
      desc: 'Tested unauthenticated rejection (401), unauthorized role denial (403), JWT authentication filters, and CSRF token protection.'
    },
    {
      name: 'Vitest & React Testing Library + Postman',
      scope: 'UI Components & End-to-End API Workflows',
      desc: 'Framed UI unit tests in TypeScript and complete automated API regression test suites executed via Newman CLI.'
    }
  ];

  tools.forEach((t, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 3.6 + col * 2.8;
    const y = 1.5 + row * 1.18;

    slide.addShape(pres.ShapeType.roundRect, {
      x, y, w: 2.65, h: 1.1,
      fill: { color: COLORS.white },
      line: { color: COLORS.border, width: 1 },
      rectRadius: 0.08
    });
    slide.addText(t.name, {
      x: x + 0.1, y: y + 0.08, w: 2.45, h: 0.22,
      fontSize: 10, bold: true, color: COLORS.bluePrimary
    });
    slide.addText(t.scope, {
      x: x + 0.1, y: y + 0.28, w: 2.45, h: 0.2,
      fontSize: 8.5, bold: true, color: COLORS.slateMuted
    });
    slide.addText(t.desc, {
      x: x + 0.1, y: y + 0.48, w: 2.45, h: 0.58,
      fontSize: 8.5, color: COLORS.slateDark
    });
  });

  slide.addNotes(
    `TALKING POINTS FOR PRESENTER:
- "Our project achieves over 80% test coverage using JUnit 5, Mockito, MockMvc, DataJpaTest, Spring Security Test, JaCoCo, and Postman."`
  );
}

// -------------------------------------------------------------
// SLIDE 7: Deep Dive 1 — Discovery & Gateway
// -------------------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.bgLight };
  addHeader(slide, 'Service Deep Dive (1/3)', 'Discovery Server & API Gateway', 'Perimeter routing, dynamic instance registration, security filter, and distributed tracing');

  // Discovery Card
  slide.addShape(pres.ShapeType.roundRect, {
    x: 0.8, y: 1.5, w: 4.1, h: 3.5,
    fill: { color: COLORS.white }, line: { color: COLORS.border, width: 1 }, rectRadius: 0.1
  });
  slide.addShape(pres.ShapeType.roundRect, {
    x: 0.95, y: 1.65, w: 3.8, h: 0.4,
    fill: { color: COLORS.amberLight }, line: { color: COLORS.amber, width: 1 }, rectRadius: 0.06
  });
  slide.addText('Discovery Server (Port 8761)', {
    x: 0.95, y: 1.65, w: 3.8, h: 0.4,
    fontSize: 12, bold: true, color: COLORS.amber, align: 'center', valign: 'middle'
  });
  slide.addText('Spring Cloud Netflix Eureka Server', {
    x: 0.95, y: 2.1, w: 3.8, h: 0.25,
    fontSize: 9.5, bold: true, color: COLORS.slateMuted, align: 'center'
  });

  const eurekaPoints = [
    'Central Service Registry: Services auto-register their IP and dynamic port on startup',
    'Eliminates Hardcoded URLs: Routes by logical name (e.g. lb://PRODUCT-SERVICE)',
    'Continuous Health Monitoring: Tracks instances via 30s heartbeats & evicts dead nodes',
    'Powers Dynamic Load Balancing: Supplies Gateway with live healthy instance lists',
    'Zero-Downtime Scaling: New service replicas spin up instantly without config changes'
  ];
  let ey = 2.4;
  eurekaPoints.forEach(p => {
    slide.addText('• ' + p, {
      x: 1.1, y: ey, w: 3.5, h: 0.45,
      fontSize: 9, color: COLORS.slateDark
    });
    ey += 0.48;
  });

  // Gateway Card
  slide.addShape(pres.ShapeType.roundRect, {
    x: 5.1, y: 1.5, w: 4.1, h: 3.5,
    fill: { color: COLORS.white }, line: { color: COLORS.border, width: 1 }, rectRadius: 0.1
  });
  slide.addShape(pres.ShapeType.roundRect, {
    x: 5.25, y: 1.65, w: 3.8, h: 0.4,
    fill: { color: COLORS.blueLight }, line: { color: COLORS.bluePrimary, width: 1 }, rectRadius: 0.06
  });
  slide.addText('API Gateway (Port 8080)', {
    x: 5.25, y: 1.65, w: 3.8, h: 0.4,
    fontSize: 12, bold: true, color: COLORS.bluePrimary, align: 'center', valign: 'middle'
  });
  slide.addText('Spring Cloud Gateway (Reactive Non-Blocking)', {
    x: 5.25, y: 2.1, w: 3.8, h: 0.25,
    fontSize: 9.5, bold: true, color: COLORS.slateMuted, align: 'center'
  });

  const gwPoints = [
    'Single Front Entry (Ingress): Unifies all services behind port 8080; shields internal APIs from public exposure',
    'Perimeter JWT Security: Edge filter validates tokens and rejects unauthorized requests before routing',
    'Token Relay & Identity Injection: Strips spoofed headers and injects trusted X-User-Id and X-User-Role downstream',
    'Dynamic Load-Balanced Routing: Resolves logical service names (lb://SERVICE) using live Eureka registry',
    'Centralized CORS & Tracing: Enforces frontend origins and injects X-Correlation-Id for end-to-end auditability'
  ];
  let gy = 2.4;
  gwPoints.forEach(p => {
    slide.addText('• ' + p, {
      x: 5.25, y: gy, w: 3.5, h: 0.45,
      fontSize: 9, color: COLORS.slateDark
    });
    gy += 0.48;
  });

  slide.addNotes(
    `TALKING POINTS FOR PRESENTER:
- "API Gateway acts as the secure front door: clients talk only to port 8080, never directly to microservices."
- "It checks JWTs upfront, forwards verified user ID and role headers inside the cluster, and routes requests dynamically using Eureka service names."`
  );
}

// -------------------------------------------------------------
// SLIDE 8: Deep Dive 2 — Profile, Product & Cart
// -------------------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.bgLight };
  addHeader(slide, 'Service Deep Dive (2/3)', 'Profile, Product & Cart Microservices', 'Identity lifecycle, merchant catalog ownership, and authoritative shopping cart calculations');

  const services = [
    {
      title: 'Profile Service (:8081)',
      db: 'profile_db',
      color: COLORS.indigo,
      resp: 'Identity, Authentication & Profiles',
      bullets: [
        'Secure BCrypt Password Hashing: Encrypts credentials with salt-and-hash to prevent rainbow-table exposure',
        'Strict Role-Based Access Control: Enforces privilege boundaries across Customer, Merchant, and Admin',
        'Dual-Token Architecture: 15-min JWTs minimize token theft risk; 7-day Refresh Tokens maintain seamless UX',
        'Refresh Token Rotation (RTR): Invalides reused tokens instantly to neutralize replay attacks and hijacking',
        'OAuth 2.0 Social Login & Profiles: Integrates GitHub SSO with automated account linking and profile lifecycle'
      ]
    },
    {
      title: 'Product Service (:8082)',
      db: 'product_db',
      color: COLORS.emerald,
      resp: 'Catalog, Categories & Inventory',
      bullets: [
        'Merchant Lifecycle & IDOR Protection: Verified sellers manage catalog; strict ownership checks block cross-seller tampering',
        'Multi-Criteria Search Engine: Public catalog search filtering simultaneously by keyword, category, and price range',
        'Authoritative Stock Isolation: Distinguishes availableStock from reservedStock to maintain accurate inventory truth',
        'Optimistic Locking (@Version): Eliminates race conditions and prevents overselling during high-concurrency flash sales',
        'Two-Phase Saga Reservation: Supports atomic stock reservation and compensating release if downstream payments fail'
      ]
    },
    {
      title: 'Cart Service (:8083)',
      db: 'cart_db',
      color: COLORS.bluePrimary,
      resp: 'Cart Aggregation & Pricing',
      bullets: [
        'Zero-Trust Price Verification: Queries Product Service directly; rejects client-supplied prices to prevent fraud',
        'Persistent Basket Management: Preserves customer cart state, line items, and quantities across devices in cart_db',
        'Server-Side Financial Math: Computes subtotals and grand totals with BigDecimal precision, avoiding floating-point errors',
        'Saga Checkout Integration: Supplies verified item payload to Order Saga and clears basket atomically on order success',
        'Decoupled Service Boundaries: Interacts with Product Service strictly via REST using scalar IDs without cross-DB joins'
      ]
    }
  ];

  services.forEach((s, idx) => {
    const x = 0.8 + idx * 2.87;
    const y = 1.5;

    slide.addShape(pres.ShapeType.roundRect, {
      x, y, w: 2.67, h: 3.5,
      fill: { color: COLORS.white }, line: { color: COLORS.border, width: 1 }, rectRadius: 0.1
    });

    slide.addShape(pres.ShapeType.roundRect, {
      x: x + 0.1, y: y + 0.1, w: 2.47, h: 0.35,
      fill: { color: s.color }, rectRadius: 0.06
    });
    slide.addText(s.title, {
      x: x + 0.1, y: y + 0.1, w: 2.47, h: 0.35,
      fontSize: 10.5, bold: true, color: COLORS.white, align: 'center', valign: 'middle'
    });

    slide.addText(`Database: ${s.db}\n${s.resp}`, {
      x: x + 0.1, y: y + 0.5, w: 2.47, h: 0.35,
      fontSize: 8.5, bold: true, color: COLORS.slateMuted, align: 'center'
    });

    let by = y + 0.9;
    s.bullets.forEach(b => {
      slide.addText('• ' + b, {
        x: x + 0.12, y: by, w: 2.43, h: 0.42,
        fontSize: 8.5, color: COLORS.slateDark
      });
      by += 0.42;
    });
  });

  slide.addNotes(
    `TALKING POINTS FOR PRESENTER:
- "Profile Service handles tokens and user accounts. Product Service manages catalog with IDOR checks. Cart Service calculates totals using authoritative Product prices."`
  );
}

// -------------------------------------------------------------
// SLIDE 9: Deep Dive 3 — Order, Wallet & Admin
// -------------------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.bgLight };
  addHeader(slide, 'Service Deep Dive (3/3)', 'Order, Wallet & Admin Microservices', 'Saga orchestration, financial ledgers, pessimistic locking, 2-minute SLA disputes, and audit logs');

  const services = [
    {
      title: 'Order Service (:8084)',
      db: 'order_db',
      color: COLORS.indigo,
      resp: 'Checkout Saga & Fulfillment',
      bullets: [
        'Distributed Saga Orchestrator: Coordinates multi-service checkouts across Cart (items), Product (stock), and Payments',
        'State-Machine Consistency: Enforces strict order transitions (CREATED -> PAID/FAILED) to guarantee atomic fulfillment',
        'Multi-Channel Payment Strategy: Implements Wallet, COD, and Razorpay with HMAC-SHA256 cryptographic signature checks',
        'Immutable Price Snapshots: Freezes item titles and unit prices at checkout to preserve audit history against catalog edits',
        'Compensating Rollbacks & Worker: Releases stock automatically on payment failure, backed by background reconciliation'
      ]
    },
    {
      title: 'Wallet Service (:8085)',
      db: 'wallet_db',
      color: COLORS.emerald,
      resp: 'Financial Ledger & Payments',
      bullets: [
        'Pessimistic Row Locking: Enforces SELECT ... FOR UPDATE to serialize debit transactions and eliminate double-spending',
        'Idempotent Payment Processing: Uses unique transaction keys to guarantee network retries never double-charge user balances',
        'Double-Entry Audit Ledger: Logs every deposit, payment, and refund as an immutable record in wallet_transactions',
        'Compensating Saga Refunds: Provides atomic refund endpoints triggered automatically by Order Saga upon order cancellations',
        'High-Precision Monetary Math: Performs all ledger arithmetic via BigDecimal, ensuring zero floating-point rounding drift'
      ]
    },
    {
      title: 'Admin Service (:8086)',
      db: 'admin_db',
      color: COLORS.rose,
      resp: 'Governance, SLA & Disputes',
      bullets: [
        'Platform Telemetry & KPI Aggregation: Consolidates cross-domain operational metrics (revenue, orders, active users) for executive dashboards',
        'Merchant Onboarding & Fraud Governance: Governs seller lifecycles through onboarding vetting, status approvals, and fraud suspensions',
        'Automated 2-Minute Dispute SLA Engine: Tracks customer dispute timers; background schedulers auto-escalate overdue tickets to Admin',
        'Arbitration & Override Refund Saga: Allows admins to adjudicate complaints and trigger unilateral compensating refunds via Wallet Service',
        'Immutable Compliance Audit Trail: Records every administrative action in admin_audit_logs with caller IP and mandatory audit justification'
      ]
    }
  ];

  services.forEach((s, idx) => {
    const x = 0.8 + idx * 2.87;
    const y = 1.5;

    slide.addShape(pres.ShapeType.roundRect, {
      x, y, w: 2.67, h: 3.5,
      fill: { color: COLORS.white }, line: { color: COLORS.border, width: 1 }, rectRadius: 0.1
    });

    slide.addShape(pres.ShapeType.roundRect, {
      x: x + 0.1, y: y + 0.1, w: 2.47, h: 0.35,
      fill: { color: s.color }, rectRadius: 0.06
    });
    slide.addText(s.title, {
      x: x + 0.1, y: y + 0.1, w: 2.47, h: 0.35,
      fontSize: 10.5, bold: true, color: COLORS.white, align: 'center', valign: 'middle'
    });

    slide.addText(`Database: ${s.db}\n${s.resp}`, {
      x: x + 0.1, y: y + 0.5, w: 2.47, h: 0.35,
      fontSize: 8.5, bold: true, color: COLORS.slateMuted, align: 'center'
    });

    let by = y + 0.9;
    s.bullets.forEach(b => {
      slide.addText('• ' + b, {
        x: x + 0.12, y: by, w: 2.43, h: 0.42,
        fontSize: 8.5, color: COLORS.slateDark
      });
      by += 0.42;
    });
  });

  slide.addNotes(
    `TALKING POINTS FOR PRESENTER:
- "Order Service orchestrates distributed checkouts. Wallet Service enforces pessimistic locking. Admin Service features automated 2-minute SLA dispute resolution."`
  );
}

// -------------------------------------------------------------
// SLIDE 10: Consolidated API Endpoint Matrix
// -------------------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.bgLight };
  addHeader(slide, 'API Architecture', 'Consolidated API Endpoint Matrix', 'Standardized REST JSON interfaces routed via API Gateway on port 8080');

  const rows = [
    [
      { text: 'Microservice', options: { bold: true, fill: { color: COLORS.navyDark }, color: COLORS.white } },
      { text: 'Method', options: { bold: true, fill: { color: COLORS.navyDark }, color: COLORS.white } },
      { text: 'Endpoint Route', options: { bold: true, fill: { color: COLORS.navyDark }, color: COLORS.white } },
      { text: 'Allowed Roles', options: { bold: true, fill: { color: COLORS.navyDark }, color: COLORS.white } },
      { text: 'Primary Responsibility', options: { bold: true, fill: { color: COLORS.navyDark }, color: COLORS.white } }
    ],
    [{ text: 'Profile Svc' }, { text: 'POST' }, { text: '/api/auth/register[-merchant]' }, { text: 'Public / Invite' }, { text: 'Customer / Merchant account registration' }],
    [{ text: 'Profile Svc' }, { text: 'POST' }, { text: '/api/auth/login, /refresh, /logout' }, { text: 'Public / Authenticated' }, { text: 'JWT issuance, token rotation (RTR), session revocation' }],
    [{ text: 'Product Svc' }, { text: 'GET' }, { text: '/api/products/**, /categories' }, { text: 'Public (Anonymous)' }, { text: 'Catalog browsing, search & multi-criteria filtering' }],
    [{ text: 'Product Svc' }, { text: 'POST/PUT' }, { text: '/api/products[/{id}]' }, { text: 'ROLE_MERCHANT' }, { text: 'Product creation, updates with IDOR ownership check' }],
    [{ text: 'Cart Svc' }, { text: 'GET/POST' }, { text: '/api/cart/**' }, { text: 'ROLE_CUSTOMER' }, { text: 'Shopping cart line items & live price calculation' }],
    [{ text: 'Order Svc' }, { text: 'POST' }, { text: '/api/orders/checkout' }, { text: 'ROLE_CUSTOMER' }, { text: 'Pre-persistence Saga checkout (Wallet or COD)' }],
    [{ text: 'Order Svc' }, { text: 'POST' }, { text: '/api/orders/payment/razorpay/**' }, { text: 'ROLE_CUSTOMER' }, { text: 'Razorpay order intent & HMAC signature verification' }],
    [{ text: 'Wallet Svc' }, { text: 'GET/POST' }, { text: '/api/wallet/balance, /deposit' }, { text: 'ROLE_CUSTOMER' }, { text: 'Wallet balance inquiries & simulated top-up' }],
    [{ text: 'Wallet Svc' }, { text: 'POST' }, { text: '/api/wallet/payment, /refund' }, { text: 'Internal / Customer' }, { text: 'Pessimistic locked payment deduction & compensation' }],
    [{ text: 'Admin Svc' }, { text: 'GET/PUT' }, { text: '/api/admin/metrics, /merchants' }, { text: 'ROLE_ADMIN' }, { text: 'Platform overview KPIs & merchant approvals/suspensions' }],
    [{ text: 'Admin Svc' }, { text: 'POST/GET' }, { text: '/api/disputes/**, /audit-logs' }, { text: 'Customer/Merchant/Admin' }, { text: '2-min SLA dispute tickets, resolution & audit logs' }]
  ];

  slide.addTable(rows, {
    x: 0.8, y: 1.5, w: 8.4, h: 3.5,
    fontSize: 8.5, fontFace: 'Calibri',
    border: { pt: 0.5, color: COLORS.border },
    align: 'left', valign: 'middle',
    rowH: [0.32, 0.28, 0.28, 0.28, 0.28, 0.28, 0.28, 0.28, 0.28, 0.28, 0.28, 0.28]
  });

  slide.addNotes(
    `TALKING POINTS FOR PRESENTER:
- "This consolidated matrix maps all HTTP routes across the 6 microservices."`
  );
}

// -------------------------------------------------------------
// SLIDE 11: Roles, Responsibilities & Actions Matrix
// -------------------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.bgLight };
  addHeader(slide, 'Role-Based Access Control', 'System Roles, Responsibilities & Actions', 'Three core authenticated roles + anonymous access with granular ownership enforcement');

  const roles = [
    {
      name: 'ROLE_CUSTOMER',
      badge: 'Shopper Role',
      color: COLORS.bluePrimary,
      resp: 'Personal shopping journey, orders, and payment management',
      actions: [
        'Browse and search catalog products anonymously or logged in',
        'Add, adjust quantity, and remove items from personal cart',
        'Checkout via Wallet, Razorpay (UPI/Cards), or Cash on Delivery',
        'Top-up and withdraw funds from digital wallet ledger',
        'View personal order history and live delivery tracking',
        'Raise dispute tickets with 2-minute SLA for damaged/missing goods'
      ]
    },
    {
      name: 'ROLE_MERCHANT',
      badge: 'Seller Role',
      color: COLORS.emerald,
      resp: 'Catalog management, inventory control, and fulfillment',
      actions: [
        'Onboard via verified administrative merchant invitation token',
        'Create new catalog products with description, pricing, SKU, and image',
        'Update owned products and restock inventory levels',
        'Delete products (Strict ownership check prevents deleting others items)',
        'View customer orders containing merchant products',
        'Respond to dispute tickets within 2-min SLA (Accept refund or Reject)'
      ]
    },
    {
      name: 'ROLE_ADMIN',
      badge: 'Platform Operator',
      color: COLORS.rose,
      resp: 'Platform governance, merchant verification, and arbitration',
      actions: [
        'View platform-wide KPI dashboard ("Big Numbers" metrics)',
        'Review merchant registrations: approve or suspend/ban accounts',
        'Arbitrate escalated dispute tickets and issue refund overrides',
        'Trigger automated Saga compensation refunds back to customers',
        'Inspect immutable chronological audit logs with IP tracking',
        'Monitor background SLA escalation schedulers'
      ]
    }
  ];

  roles.forEach((r, idx) => {
    const x = 0.8 + idx * 2.87;
    const y = 1.5;

    slide.addShape(pres.ShapeType.roundRect, {
      x, y, w: 2.67, h: 3.5,
      fill: { color: COLORS.white }, line: { color: COLORS.border, width: 1 }, rectRadius: 0.1
    });

    slide.addShape(pres.ShapeType.roundRect, {
      x: x + 0.1, y: y + 0.1, w: 2.47, h: 0.35,
      fill: { color: r.color }, rectRadius: 0.06
    });
    slide.addText(r.name, {
      x: x + 0.1, y: y + 0.1, w: 2.47, h: 0.35,
      fontSize: 10.5, bold: true, color: COLORS.white, align: 'center', valign: 'middle'
    });

    slide.addText(r.resp, {
      x: x + 0.1, y: y + 0.5, w: 2.47, h: 0.35,
      fontSize: 8.5, bold: true, color: COLORS.slateMuted, align: 'center'
    });

    let by = y + 0.9;
    r.actions.forEach(a => {
      slide.addText('✓ ' + a, {
        x: x + 0.12, y: by, w: 2.43, h: 0.42,
        fontSize: 8.5, color: COLORS.slateDark
      });
      by += 0.42;
    });
  });

  slide.addNotes(
    `TALKING POINTS FOR PRESENTER:
- "There are 3 authenticated roles: Customer, Merchant, and Admin. Granular IDOR checks protect merchant products."`
  );
}

// -------------------------------------------------------------
// SLIDE 12: Database-Per-Service Principles
// -------------------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.bgLight };
  addHeader(slide, 'Data Architecture', 'Database Architecture & Data Isolation Rules', 'Strict Database-per-Service pattern enforcing zero cross-service schema coupling');

  const principles = [
    {
      title: 'Isolated Ownership',
      desc: 'Each microservice exclusively owns its schema and tables. No service is permitted to query, join, or mutate tables belonging to another microservice.'
    },
    {
      title: 'No Cross-Database Foreign Keys',
      desc: 'Referential integrity is maintained within service boundaries. Cross-service relationships (e.g. customer_id in orders) are stored as scalar IDs and verified via REST APIs.'
    },
    {
      title: 'Exact Monetary Precision',
      desc: 'All financial fields (price, subtotal, balance, amount, refund) are stored as DECIMAL(12, 2) in MySQL and mapped to BigDecimal in Java, preventing IEEE floating-point errors.'
    },
    {
      title: 'Audit Timestamps & Versioning',
      desc: 'All entity records carry created_at and updated_at timestamps. Tables subject to concurrent updates (inventory, wallets) maintain an optimistic locking @Version column.'
    }
  ];

  principles.forEach((p, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 0.8 + col * 4.3;
    const y = 1.5 + row * 1.05;

    slide.addShape(pres.ShapeType.roundRect, {
      x, y, w: 4.1, h: 0.95,
      fill: { color: COLORS.white }, line: { color: COLORS.border, width: 1 }, rectRadius: 0.08
    });
    slide.addText(p.title, {
      x: x + 0.15, y: y + 0.08, w: 3.8, h: 0.22,
      fontSize: 10.5, bold: true, color: COLORS.emerald
    });
    slide.addText(p.desc, {
      x: x + 0.15, y: y + 0.3, w: 3.8, h: 0.6,
      fontSize: 9, color: COLORS.slateDark
    });
  });

  const dbRows = [
    [
      { text: 'Database', options: { bold: true, fill: { color: COLORS.navyDark }, color: COLORS.white } },
      { text: 'Owning Microservice', options: { bold: true, fill: { color: COLORS.navyDark }, color: COLORS.white } },
      { text: 'Key Tables', options: { bold: true, fill: { color: COLORS.navyDark }, color: COLORS.white } },
      { text: 'Primary Domain Function', options: { bold: true, fill: { color: COLORS.navyDark }, color: COLORS.white } }
    ],
    [{ text: 'profile_db' }, { text: 'Profile Service' }, { text: 'users, user_roles, refresh_tokens' }, { text: 'Credentials, RBAC, and rotated refresh tokens' }],
    [{ text: 'product_db' }, { text: 'Product Service' }, { text: 'categories, products, inventory' }, { text: 'Catalog specifications and stock versions' }],
    [{ text: 'cart_db' }, { text: 'Cart Service' }, { text: 'carts, cart_items' }, { text: 'Customer basket session anchors and quantities' }],
    [{ text: 'order_db' }, { text: 'Order Service' }, { text: 'orders, order_items, payment_records' }, { text: 'Master order state, price snapshots, and Razorpay links' }],
    [{ text: 'wallet_db' }, { text: 'Wallet Service' }, { text: 'wallets, wallet_transactions' }, { text: 'Digital currency balance and audit ledger records' }],
    [{ text: 'admin_db' }, { text: 'Admin Service' }, { text: 'dispute_tickets, admin_audit_logs' }, { text: '2-min SLA customer disputes and immutable audit logs' }]
  ];

  slide.addTable(dbRows, {
    x: 0.8, y: 3.65, w: 8.4, h: 1.45,
    fontSize: 8, fontFace: 'Calibri',
    border: { pt: 0.5, color: COLORS.border },
    align: 'left', valign: 'middle',
    rowH: [0.25, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2]
  });

  slide.addNotes(
    `TALKING POINTS FOR PRESENTER:
- "Each service owns its private database. No cross-database joins exist, and DECIMAL(12,2) guarantees monetary precision."`
  );
}

// -------------------------------------------------------------
// SLIDE 13: Entity-Relationship (ER) Diagram (VISUAL IMAGE EMBEDDED)
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.navyDark };
  addHeader(slide, 'Data Model', 'Complete Entity-Relationship (ER) Diagram', 'Visual schema diagram showing entities, primary keys, foreign keys, datatypes and relationships');

  const imgPath = path.resolve(__dirname, '..', 'docs', 'architecture', 'er_diagram.png');
  slide.addImage({ path: imgPath, x: 0.8, y: 1.45, w: 8.4, h: 3.65 });

  slide.addNotes(
    `TALKING POINTS FOR PRESENTER:
- "Here is our complete visual Entity-Relationship (ER) Diagram displayed on screen.
- Across our 6 databases:
  1. profile_db: users, user_roles, refresh_tokens (with SHA-256 hash).
  2. product_db: categories, products, inventory with optimistic lock versioning.
  3. cart_db: carts and cart_items.
  4. order_db: orders, order_items with price snapshots, payment_records.
  5. wallet_db: wallets with DECIMAL(12,2) and wallet_transactions.
  6. admin_db: dispute_tickets with 2-minute SLA targets and admin_audit_logs.
- Notice that all cross-service links use scalar IDs rather than cross-database foreign keys."`
  );
}

// SLIDE 14: Core Class Diagram (VISUAL IMAGE EMBEDDED)
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.navyDark };
  addHeader(slide, 'Object Design', 'Core Domain Class Diagram (UML)', 'Visual class diagram showing entities, repositories, saga orchestrator, and strategy pattern implementation');

  const imgPath = path.resolve(__dirname, '..', 'docs', 'architecture', 'class_diagram.png');
  slide.addImage({ path: imgPath, x: 0.8, y: 1.45, w: 8.4, h: 3.65 });

  slide.addNotes(
    `TALKING POINTS FOR PRESENTER:
- "Here is our visual UML Class Diagram representing the core domain model and design patterns:
  1. Top: CheckoutSagaOrchestrator coordinates multi-step checkout and compensation.
  2. Top Right: The Strategy Pattern (PaymentStrategy) cleanly decouples Wallet, Razorpay, and COD payments behind a unified interface.
  3. Middle: Order and OrderItem composition, where OrderItem retains immutable historical name and price snapshots.
  4. Right: Product and Inventory with reserve() and release() methods.
  5. Bottom: Wallet (atomic debit/credit under lock), Cart (dynamic total calculation), User (security roles), and JwtAuthenticationFilter."`
  );
}

// SLIDE 15: Master UML Use Case Diagram (VISUAL IMAGE EMBEDDED)
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.bgLight };
  addHeader(slide, 'Functional Model', 'Standard UML Use Case Diagram', 'Clear, readable UML functional decomposition showing core actors, system boundary, and essential use cases');

  const imgPath = path.resolve(__dirname, '..', 'docs', 'architecture', 'usecase_diagram.png');
  slide.addImage({ path: imgPath, x: 0.8, y: 1.45, w: 8.4, h: 3.65 });

  slide.addNotes(
    `TALKING POINTS FOR PRESENTER:
- "Here is our clean, standard UML Use Case Diagram displayed on screen:
  1. Primary Actors (Left): Customer (Shopper) and Merchant (Seller).
  2. Administrative & External Actors (Right): Administrator, Payment Gateway (Razorpay/Wallet), and GitHub OAuth.
  3. System Boundary: E-ShoppingZone System enclosing the core business use cases.
  4. Core Workflows:
     - Customer: Search & Browse, Register/Login, Manage Cart, Place Order, Track & Cancel Order, Manage Digital Wallet, Profile, and Raise Disputes.
     - Merchant: Manage Products & Stock, View Merchant Orders, and Respond to Disputes.
     - Administrator: Review & Approve Merchants, View Platform Reports & KPIs, Arbitrate Disputes, and Inspect Audit Logs.
     - Key Relationships: Place Order <<include>> Make Payment; Cancel Order <<include>> Refund Payment; Raise Dispute <<extend>> Resolve Dispute."`
  );
}

// SLIDE 16: Unique Approach 1 — Pre-Persistence Saga
// -------------------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.bgLight };
  addHeader(slide, 'Unique Architectural Approach 1', 'The Pre-Persistence State-Machine Saga', 'Resolving the crash vulnerability problem during distributed checkout across 4 databases');

  slide.addShape(pres.ShapeType.roundRect, {
    x: 0.8, y: 1.5, w: 4.1, h: 3.5,
    fill: { color: COLORS.roseLight }, line: { color: COLORS.rose, width: 1 }, rectRadius: 0.1
  });
  slide.addText('THE CRASH VULNERABILITY PROBLEM', {
    x: 1.0, y: 1.65, w: 3.7, h: 0.25,
    fontSize: 11, bold: true, color: COLORS.rose
  });
  slide.addText('In a naive distributed Saga:\n1. Reserve product stock\n2. Deduct money from wallet\n3. Insert order into database\n\nWhat happens if the server crashes or loses database connectivity at Step 2.5?\n\n• The customer\'s money was already debited!\n• But NO order record exists in the database!\n• The money vanishes from the user\'s perspective, and the order is lost forever.\n\nThis is a classic distributed systems catastrophe.', {
    x: 1.0, y: 1.95, w: 3.7, h: 2.8,
    fontSize: 9.5, color: COLORS.navyDark
  });

  slide.addShape(pres.ShapeType.roundRect, {
    x: 5.1, y: 1.5, w: 4.1, h: 3.5,
    fill: { color: COLORS.emeraldLight }, line: { color: COLORS.emerald, width: 1 }, rectRadius: 0.1
  });
  slide.addText('OUR SOLUTION: PRE-PERSISTENCE SAGA', {
    x: 5.3, y: 1.65, w: 3.7, h: 0.25,
    fontSize: 11, bold: true, color: COLORS.emerald
  });
  slide.addText('E-ShoppingZone solves this with 3 safeguards:\n\n1. Pre-Persistence: The order record is saved in order_db in PAYMENT_PENDING status BEFORE money changes hands.\n\n2. Idempotent Retry: If a network drop occurs and the client retries with the same idempotencyKey, Order Service finds the existing pending order, queries Wallet Service, and confirms it safely.\n\n3. Background Reconciler: OrderReconciliationScheduler runs every 60s. Any order stuck in pending > 3 min is automatically queried against Wallet Service. If paid, it confirms it; if unpaid, it releases reserved stock.', {
    x: 5.3, y: 1.95, w: 3.7, h: 2.8,
    fontSize: 9.5, color: COLORS.navyDark
  });

  slide.addNotes(
    `TALKING POINTS FOR PRESENTER:
- "The Pre-Persistence Saga solves the crash vulnerability problem: saving in PAYMENT_PENDING before debiting funds, paired with automated background reconciliation."`
  );
}

// -------------------------------------------------------------
// SLIDE 16: Unique Approach 2 — Financial Concurrency
// -------------------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.bgLight };
  addHeader(slide, 'Unique Architectural Approach 2', 'Financial Concurrency & Double-Spend Prevention', 'Atomic balance mutations, pessimistic row locks, and immutable price snapshotting');

  const mechanisms = [
    {
      title: '1. Pessimistic Row Locking (SELECT ... FOR UPDATE)',
      badge: 'Zero Race Conditions',
      desc: 'In Wallet Service, balance deductions use @Lock(LockModeType.PESSIMISTIC_WRITE). When a checkout deduction starts, the database locks that customer\'s wallet row exclusively. Concurrent checkout requests must wait in line, preventing double-spend exploits.'
    },
    {
      title: '2. Idempotent Deduplication Keys',
      badge: 'Zero Duplicate Charges',
      desc: 'Every payment and deposit request includes a unique client-supplied idempotencyKey (e.g. pay-ord-101). If a network timeout causes the client to retry, Wallet Service recognizes the key and returns the existing receipt without deducting funds twice.'
    },
    {
      title: '3. Immutable Price & Product Snapshots',
      badge: 'Audit Integrity',
      desc: 'Order items snapshot product_name, description, and unit_price at the exact millisecond of purchase. Even if a merchant raises a product price from $50 to $100 tomorrow, historical order receipts and dispute refunds remain mathematically preserved.'
    },
    {
      title: '4. Optimistic Versioning (@Version)',
      badge: 'Stale Update Prevention',
      desc: 'Inventory in Product Service and Wallets maintain a numeric version column. If two processes attempt to adjust inventory simultaneously, Hibernate validates the version tag, aborting stale updates with an OptimisticLockingFailureException.'
    }
  ];

  mechanisms.forEach((m, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 0.8 + col * 4.3;
    const y = 1.5 + row * 1.7;

    slide.addShape(pres.ShapeType.roundRect, {
      x, y, w: 4.1, h: 1.55,
      fill: { color: COLORS.white }, line: { color: COLORS.border, width: 1 }, rectRadius: 0.08
    });
    slide.addShape(pres.ShapeType.roundRect, {
      x: x + 0.15, y: y + 0.12, w: 1.6, h: 0.22,
      fill: { color: COLORS.emeraldLight }, line: { color: COLORS.emerald, width: 0.8 }, rectRadius: 0.05
    });
    slide.addText(m.badge, {
      x: x + 0.15, y: y + 0.12, w: 1.6, h: 0.22,
      fontSize: 8, bold: true, color: COLORS.emerald, align: 'center', valign: 'middle'
    });

    slide.addText(m.title, {
      x: x + 0.15, y: y + 0.38, w: 3.8, h: 0.25,
      fontSize: 10.5, bold: true, color: COLORS.navyDark
    });
    slide.addText(m.desc, {
      x: x + 0.15, y: y + 0.65, w: 3.8, h: 0.8,
      fontSize: 9, color: COLORS.slateDark
    });
  });

  slide.addNotes(
    `TALKING POINTS FOR PRESENTER:
- "Pessimistic row locking in Wallet Service prevents double-spending, while idempotency keys eliminate duplicate charges."`
  );
}

// -------------------------------------------------------------
// SLIDE 17: Unique Approach 3 — Defense-in-Depth Security
// -------------------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.bgLight };
  addHeader(slide, 'Unique Architectural Approach 3', 'Defense-in-Depth Security & Token Lifecycle', 'Perimeter verification, Refresh Token Rotation (RTR), and automated replay session revocation');

  const steps = [
    {
      num: '01',
      title: 'Perimeter JWT Validation',
      desc: 'API Gateway validates JWT signature and expiry. Invalid tokens are rejected at the edge before hitting core microservices. Gateway extracts claims and forwards trusted internal headers (X-User-Id, X-User-Role).'
    },
    {
      num: '02',
      title: 'Refresh Token Rotation (RTR)',
      desc: 'On every token renewal (/api/auth/refresh), the presented refresh token is immediately invalidated and replaced with a brand-new cryptographically random token. Tokens are stored as SHA-256 hashes in MySQL.'
    },
    {
      num: '03',
      title: 'Replay Attack Detection',
      desc: 'If a revoked or previously used refresh token is presented again (indicating token theft), the system detects a replay attack and immediately wipes ALL active sessions for that user across the platform.'
    },
    {
      num: '04',
      title: 'OAuth 2.0 & Cookie Security',
      desc: 'Supports GitHub OAuth 2.0 social login. Refresh tokens are stored in HttpOnly, SameSite=Lax cookies, completely immune to client-side JavaScript cross-site scripting (XSS) extraction.'
    }
  ];

  steps.forEach((s, idx) => {
    const x = 0.8 + idx * 2.15;
    const y = 1.5;

    slide.addShape(pres.ShapeType.roundRect, {
      x, y, w: 2.0, h: 3.5,
      fill: { color: COLORS.white }, line: { color: COLORS.border, width: 1 }, rectRadius: 0.1
    });

    slide.addShape(pres.ShapeType.roundRect, {
      x: x + 0.1, y: y + 0.15, w: 0.5, h: 0.35,
      fill: { color: COLORS.blueLight }, line: { color: COLORS.bluePrimary, width: 1 }, rectRadius: 0.05
    });
    slide.addText(s.num, {
      x: x + 0.1, y: y + 0.15, w: 0.5, h: 0.35,
      fontSize: 12, bold: true, color: COLORS.bluePrimary, align: 'center', valign: 'middle'
    });

    slide.addText(s.title, {
      x: x + 0.1, y: y + 0.6, w: 1.8, h: 0.45,
      fontSize: 10.5, bold: true, color: COLORS.navyDark
    });
    slide.addText(s.desc, {
      x: x + 0.1, y: y + 1.1, w: 1.8, h: 2.2,
      fontSize: 8.5, color: COLORS.slateDark
    });
  });

  slide.addNotes(
    `TALKING POINTS FOR PRESENTER:
- "Security is enforced via perimeter gateway filters, Refresh Token Rotation, and automated replay attack session revocation."`
  );
}

// -------------------------------------------------------------
// SLIDE 18: Unique Approach 4 — Razorpay HMAC Verification
// -------------------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.bgLight };
  addHeader(slide, 'Unique Architectural Approach 4', 'Razorpay HMAC-SHA256 Cryptographic Verification', 'End-to-end multi-channel payment integration with tamper-proof mathematical signature validation');

  slide.addShape(pres.ShapeType.roundRect, {
    x: 0.8, y: 1.5, w: 4.1, h: 3.5,
    fill: { color: COLORS.white }, line: { color: COLORS.border, width: 1 }, rectRadius: 0.1
  });
  slide.addText('3-PHASE SECURE PAYMENT FLOW', {
    x: 1.0, y: 1.65, w: 3.7, h: 0.25,
    fontSize: 11, bold: true, color: COLORS.bluePrimary
  });

  const pSteps = [
    'Phase 1: Server Intent Generation\nCustomer initiates checkout. Order Service verifies cart total in paise (Rs 1049 -> 104900) and calls Razorpay API to generate order_id.',
    'Phase 2: Client Modal Execution\nReact UI loads Razorpay Checkout modal. Customer authorizes payment via UPI, Credit/Debit Cards, or NetBanking.',
    'Phase 3: Cryptographic Backend Verification\nRazorpay returns payment_id and signature. Order Service calculates HMAC-SHA256 independently before confirming the order.'
  ];
  let psy = 2.0;
  pSteps.forEach(ps => {
    slide.addText('• ' + ps, {
      x: 1.0, y: psy, w: 3.7, h: 0.9,
      fontSize: 8.5, color: COLORS.slateDark
    });
    psy += 0.95;
  });

  slide.addShape(pres.ShapeType.roundRect, {
    x: 5.1, y: 1.5, w: 4.1, h: 3.5,
    fill: { color: COLORS.navyDark }, rectRadius: 0.1
  });
  slide.addText('CRYPTOGRAPHIC ANTI-TAMPERING', {
    x: 5.3, y: 1.65, w: 3.7, h: 0.25,
    fontSize: 11, bold: true, color: '38BDF8'
  });
  slide.addText('Why can\'t a hacker forge payment approval?', {
    x: 5.3, y: 1.95, w: 3.7, h: 0.25,
    fontSize: 10, bold: true, color: COLORS.white
  });
  slide.addText('The backend computes HMAC-SHA256 using the secret key known ONLY to the backend server and Razorpay:\n\nPayload = razorpay_order_id + "|" + razorpay_payment_id\n\nExpected Signature =\nHexEncode( HMAC-SHA256( Payload, SECRET_KEY ) )\n\nIf the client tampered with even a single character, the mathematical hashes will not match, and Order Service aborts the checkout immediately with 400 Bad Request.', {
    x: 5.3, y: 2.25, w: 3.7, h: 2.5,
    fontSize: 9, color: 'E2E8F0', fontFace: 'Calibri'
  });

  slide.addNotes(
    `TALKING POINTS FOR PRESENTER:
- "The backend recalculates HMAC-SHA256 signatures independently to prevent browser tampering."`
  );
}

// -------------------------------------------------------------
// SLIDE 19: Unique Approach 5 — 2-Minute Dispute SLA
// -------------------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.bgLight };
  addHeader(slide, 'Unique Architectural Approach 5', '2-Minute Dispute SLA & Auto-Escalation Engine', 'Automated merchant response countdown timer, background scheduler, and admin arbitration');

  const slaBoxes = [
    {
      step: 'Step 1: Dispute Raised',
      role: 'Customer Action',
      color: COLORS.bluePrimary,
      desc: 'Customer receives damaged or incorrect goods and files ticket via POST /api/disputes/create. System sets merchantDeadline = createdAt + 2 minutes and marks status as PENDING_MERCHANT.'
    },
    {
      step: 'Step 2: 2-Minute Countdown',
      role: 'Merchant Window',
      color: COLORS.amber,
      desc: 'Merchant has 120 seconds to respond. If Merchant clicks ACCEPT, full refund is auto-credited to customer via Saga compensation. If Merchant clicks REJECT, ticket escalates to Admin.'
    },
    {
      step: 'Step 3: Background Scheduler',
      role: 'System Automation',
      color: COLORS.rose,
      desc: '@Scheduled worker runs every 10 seconds. Any ticket where now() > merchantDeadline is automatically transitioned to ESCALATED_TO_ADMIN due to SLA breach.'
    },
    {
      step: 'Step 4: Admin Arbitration',
      role: 'Admin Resolution',
      color: COLORS.emerald,
      desc: 'Admin reviews dispute evidence. If refund is approved, Admin Service triggers internal Saga compensation, returning funds to customer wallet/Razorpay and logging action in audit trail.'
    }
  ];

  slaBoxes.forEach((b, idx) => {
    const x = 0.8 + idx * 2.15;
    const y = 1.5;

    slide.addShape(pres.ShapeType.roundRect, {
      x, y, w: 2.0, h: 3.5,
      fill: { color: COLORS.white }, line: { color: COLORS.border, width: 1 }, rectRadius: 0.1
    });

    slide.addShape(pres.ShapeType.roundRect, {
      x: x + 0.1, y: y + 0.15, w: 1.8, h: 0.35,
      fill: { color: b.color }, rectRadius: 0.05
    });
    slide.addText(b.step, {
      x: x + 0.1, y: y + 0.15, w: 1.8, h: 0.35,
      fontSize: 9.5, bold: true, color: COLORS.white, align: 'center', valign: 'middle'
    });

    slide.addText(b.role.toUpperCase(), {
      x: x + 0.1, y: y + 0.58, w: 1.8, h: 0.22,
      fontSize: 8.5, bold: true, color: COLORS.slateMuted, align: 'center'
    });
    slide.addText(b.desc, {
      x: x + 0.1, y: y + 0.85, w: 1.8, h: 2.5,
      fontSize: 8.5, color: COLORS.slateDark
    });
  });

  slide.addNotes(
    `TALKING POINTS FOR PRESENTER:
- "The 2-Minute Dispute SLA Engine guarantees rapid customer resolution through automated background escalation."`
  );
}

// -------------------------------------------------------------
// SLIDE 20: End-to-End Walkthrough — User Input to Output
// -------------------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.bgLight };
  addHeader(slide, 'Lifecycle Walkthrough', 'End-to-End Flow: From User Input to Output', 'Tracing a complete shopping journey step-by-step through every microservice layer');

  const journey = [
    { num: '1', title: 'Browse & Search', desc: 'User searches products on React UI. Gateway routes to Product Svc (8082). Catalog returned without requiring login.' },
    { num: '2', title: 'Add to Cart', desc: 'Customer logs in, adds item. Cart Svc (8083) fetches live unit price from Product Svc and saves cart item.' },
    { num: '3', title: 'Initiate Checkout', desc: 'Customer submits shipping address and selects payment method (Wallet / Razorpay / COD) with idempotency key.' },
    { num: '4', title: 'Order Pre-Persist', desc: 'Order Svc (8084) orchestrates Saga: saves order record in PAYMENT_PENDING before any money moves.' },
    { num: '5', title: 'Reserve Inventory', desc: 'Order Svc calls Product Svc (POST /reserve). Available stock decremented, reserved stock incremented.' },
    { num: '6', title: 'Deduct Payment', desc: 'If Wallet: Wallet Svc (8085) locks row with SELECT FOR UPDATE and debits balance. If Razorpay: verifies HMAC.' },
    { num: '7', title: 'Confirm & Clear Cart', desc: 'Order Svc updates status to CONFIRMED. Calls Cart Svc (DELETE /api/cart) to empty customer basket.' },
    { num: '8', title: 'User Delivery & SLA', desc: 'React UI displays confirmed order receipt. Customer can track shipment or raise 2-min SLA dispute if damaged.' }
  ];

  journey.forEach((j, idx) => {
    const col = idx % 4;
    const row = Math.floor(idx / 4);
    const x = 0.8 + col * 2.15;
    const y = 1.5 + row * 1.7;

    slide.addShape(pres.ShapeType.roundRect, {
      x, y, w: 2.0, h: 1.55,
      fill: { color: COLORS.white }, line: { color: COLORS.border, width: 1 }, rectRadius: 0.08
    });
    slide.addShape(pres.ShapeType.roundRect, {
      x: x + 0.1, y: y + 0.1, w: 0.35, h: 0.28,
      fill: { color: COLORS.bluePrimary }, rectRadius: 0.04
    });
    slide.addText(j.num, {
      x: x + 0.1, y: y + 0.1, w: 0.35, h: 0.28,
      fontSize: 10, bold: true, color: COLORS.white, align: 'center', valign: 'middle'
    });
    slide.addText(j.title, {
      x: x + 0.52, y: y + 0.1, w: 1.4, h: 0.28,
      fontSize: 9.5, bold: true, color: COLORS.navyDark, valign: 'middle'
    });
    slide.addText(j.desc, {
      x: x + 0.1, y: y + 0.45, w: 1.8, h: 1.0,
      fontSize: 8, color: COLORS.slateDark
    });
  });

  slide.addNotes(
    `TALKING POINTS FOR PRESENTER:
- "This 8-step journey traces customer interaction through the entire distributed system."`
  );
}

// -------------------------------------------------------------
// SLIDE 21: Key Takeaways & Strengths
// -------------------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.bgLight };
  addHeader(slide, 'Summary & Highlights', 'Key Architectural Achievements & Platform Strengths', 'Why E-ShoppingZone stands out as a resilient, enterprise-grade distributed system');

  const takeaways = [
    {
      title: 'Decoupled Microservice Topology',
      desc: '6 autonomous business services + Gateway + Eureka. Services evolve, build, and deploy independently without monolithic bottlenecks.'
    },
    {
      title: 'Strict Database-per-Service Isolation',
      desc: 'Zero cross-database foreign keys or queries. Referential relationships resolved gracefully via application-level REST calls and scalar IDs.'
    },
    {
      title: 'Distributed Transaction Resilience',
      desc: 'Pre-persistence State-Machine Saga prevents crash vulnerabilities, paired with background reconciliation and idempotent deduplication.'
    },
    {
      title: 'Double-Spend & Concurrency Protection',
      desc: 'Pessimistic database row locking (SELECT ... FOR UPDATE) in Wallet Service guarantees zero double-spend or race conditions.'
    },
    {
      title: 'Defense-in-Depth Security Architecture',
      desc: 'Perimeter Gateway JWT validation, Refresh Token Rotation (RTR) with automated session replay revocation, and GitHub OAuth 2.0.'
    },
    {
      title: '80%+ Test Coverage & Zero-Docker Bare-Metal',
      desc: 'Proven quality via JUnit 5, Mockito, MockMvc, JaCoCo, and Newman. Fully runnable bare-metal without complex container orchestration.'
    }
  ];

  takeaways.forEach((t, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 0.8 + col * 4.3;
    const y = 1.5 + row * 1.18;

    slide.addShape(pres.ShapeType.roundRect, {
      x, y, w: 4.1, h: 1.08,
      fill: { color: COLORS.white }, line: { color: COLORS.border, width: 1 }, rectRadius: 0.08
    });
    slide.addText('★ ' + t.title, {
      x: x + 0.15, y: y + 0.1, w: 3.8, h: 0.25,
      fontSize: 10.5, bold: true, color: COLORS.bluePrimary
    });
    slide.addText(t.desc, {
      x: x + 0.15, y: y + 0.35, w: 3.8, h: 0.65,
      fontSize: 9, color: COLORS.slateDark
    });
  });

  slide.addNotes(
    `TALKING POINTS FOR PRESENTER:
- "Decoupled autonomy, crash resilience, financial concurrency safety, and 80%+ test coverage summarize our key architectural accomplishments."`
  );
}

// -------------------------------------------------------------
// SLIDE 22: Q&A / Wrap Up
// -------------------------------------------------------------
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.navyDark };

  slide.addShape(pres.ShapeType.rect, {
    x: 0, y: 0, w: 10, h: 0.15,
    fill: { color: COLORS.bluePrimary }
  });

  slide.addText('Thank You!', {
    x: 1.0, y: 1.5, w: 8.0, h: 0.8,
    fontSize: 44, bold: true, color: COLORS.white, fontFace: 'Calibri'
  });

  slide.addText('E-ShoppingZone Enterprise Microservices Platform', {
    x: 1.0, y: 2.35, w: 8.0, h: 0.4,
    fontSize: 18, color: '60A5FA', fontFace: 'Calibri'
  });

  slide.addText('Questions & Answers Session\nReady to demonstrate live endpoints, Eureka dashboard, and test suites.', {
    x: 1.0, y: 2.85, w: 8.0, h: 0.8,
    fontSize: 13, color: '94A3B8', fontFace: 'Calibri'
  });

  slide.addShape(pres.ShapeType.roundRect, {
    x: 1.0, y: 3.85, w: 8.0, h: 1.1,
    fill: { color: COLORS.navyCard }, line: { color: '334155', width: 1 }, rectRadius: 0.08
  });
  slide.addText('QUICK ACCESS URLS FOR LIVE DEMONSTRATION:', {
    x: 1.2, y: 3.95, w: 7.6, h: 0.22,
    fontSize: 9, bold: true, color: '38BDF8'
  });
  slide.addText('• Frontend UI: http://localhost:5173\n• API Gateway Ingress: http://localhost:8080/api/...\n• Eureka Discovery Dashboard: http://localhost:8761\n• Swagger OpenAPI Docs: http://localhost:<port>/swagger-ui.html', {
    x: 1.2, y: 4.22, w: 7.6, h: 0.65,
    fontSize: 9.5, color: COLORS.white, fontFace: 'Calibri'
  });

  slide.addNotes(
    `TALKING POINTS FOR PRESENTER:
- "Thank you everyone. I am now open to any questions you may have."`
  );
}

// Generate File
const outputPath = path.resolve(__dirname, '..', 'E_Shopping_Zone_Architecture_and_Platform_Presentation.pptx');
pres.writeFile({ fileName: outputPath })
  .then(() => {
    console.log('SUCCESS: PowerPoint presentation written to ' + outputPath);
  })
  .catch(err => {
    console.error('ERROR generating PowerPoint: ', err);
    process.exit(1);
  });
