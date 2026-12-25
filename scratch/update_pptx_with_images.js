const fs = require('fs');
const path = require('path');

let code = fs.readFileSync('generate_presentation.js', 'utf8');

// Replace Slide 4
const slide4Start = code.indexOf('// SLIDE 4: High-Level Architecture Diagram');
const slide5Start = code.indexOf('// SLIDE 5: Quality Assurance');
const slide4New = `// SLIDE 4: High-Level Architecture Diagram (VISUAL IMAGE EMBEDDED)
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.navyDark };
  addHeader(slide, 'System Architecture', 'High-Level Microservices Architecture Diagram', 'Visual diagram illustrating multi-tier topology, edge gateway, microservices, databases & external services');

  const imgPath = path.resolve(__dirname, '..', 'docs', 'architecture', 'architecture_diagram.png');
  slide.addImage({ path: imgPath, x: 0.8, y: 1.45, w: 8.4, h: 3.65 });

  slide.addNotes(
    \`TALKING POINTS FOR PRESENTER:
- "Here is the master Architecture Diagram of E-ShoppingZone displayed on screen.
- Notice the clear separation of 5 tiers:
  1. Top: Client Layer (React 18 SPA and Postman test suite).
  2. Edge: Spring Cloud Gateway on port 8080 and Eureka Discovery on port 8761.
  3. Microservices: 6 core microservices running independently on ports 8081 through 8086.
  4. Data Layer: 6 isolated MySQL databases adhering strictly to Database-per-Service.
  5. External Layer: Razorpay Gateway and GitHub OAuth 2.0.
- All client requests enter via the Gateway; services communicate via load-balanced RestTemplate."\`
  );
}

`;
code = code.substring(0, slide4Start) + slide4New + code.substring(slide5Start);

// Replace Slide 13
const slide13Start = code.indexOf('// SLIDE 13: Entity-Relationship (ER) Diagram');
const slide14Start = code.indexOf('// SLIDE 14: Core Class Diagram');
const slide13New = `// SLIDE 13: Entity-Relationship (ER) Diagram (VISUAL IMAGE EMBEDDED)
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.navyDark };
  addHeader(slide, 'Data Model', 'Complete Entity-Relationship (ER) Diagram', 'Visual schema diagram showing entities, primary keys, foreign keys, datatypes and relationships');

  const imgPath = path.resolve(__dirname, '..', 'docs', 'architecture', 'er_diagram.png');
  slide.addImage({ path: imgPath, x: 0.8, y: 1.45, w: 8.4, h: 3.65 });

  slide.addNotes(
    \`TALKING POINTS FOR PRESENTER:
- "Here is our complete visual Entity-Relationship (ER) Diagram displayed on screen.
- Across our 6 databases:
  1. profile_db: users, user_roles, refresh_tokens (with SHA-256 hash).
  2. product_db: categories, products, inventory with optimistic lock versioning.
  3. cart_db: carts and cart_items.
  4. order_db: orders, order_items with price snapshots, payment_records.
  5. wallet_db: wallets with DECIMAL(12,2) and wallet_transactions.
  6. admin_db: dispute_tickets with 2-minute SLA targets and admin_audit_logs.
- Notice that all cross-service links use scalar IDs rather than cross-database foreign keys."\`
  );
}

`;
code = code.substring(0, slide13Start) + slide13New + code.substring(slide14Start);

// Replace Slide 14
const newSlide14Start = code.indexOf('// SLIDE 14: Core Class Diagram');
const slide15Start = code.indexOf('// SLIDE 15: Unique Approach 1');
const slide14New = `// SLIDE 14: Core Class Diagram (VISUAL IMAGE EMBEDDED)
{
  const slide = pres.addSlide();
  slide.background = { color: COLORS.navyDark };
  addHeader(slide, 'Object Design', 'Core Domain Class Diagram (UML)', 'Visual class diagram showing entities, repositories, saga orchestrator, and strategy pattern implementation');

  const imgPath = path.resolve(__dirname, '..', 'docs', 'architecture', 'class_diagram.png');
  slide.addImage({ path: imgPath, x: 0.8, y: 1.45, w: 8.4, h: 3.65 });

  slide.addNotes(
    \`TALKING POINTS FOR PRESENTER:
- "Here is our visual UML Class Diagram representing the core domain model and design patterns:
  1. Top: CheckoutSagaOrchestrator coordinates multi-step checkout and compensation.
  2. Top Right: The Strategy Pattern (PaymentStrategy) cleanly decouples Wallet, Razorpay, and COD payments behind a unified interface.
  3. Middle: Order and OrderItem composition, where OrderItem retains immutable historical name and price snapshots.
  4. Right: Product and Inventory with reserve() and release() methods.
  5. Bottom: Wallet (atomic debit/credit under lock), Cart (dynamic total calculation), User (security roles), and JwtAuthenticationFilter."\`
  );
}

`;
code = code.substring(0, newSlide14Start) + slide14New + code.substring(slide15Start);

fs.writeFileSync('generate_presentation.js', code);
console.log('generate_presentation.js updated with embedded images successfully!');
