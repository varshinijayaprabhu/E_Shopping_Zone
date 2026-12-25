-- ==============================================================================
-- E-ShoppingZone: Expanded Product Catalog Seed Script
-- Adds 2 New Categories: Sports & Fitness (ID 7), Gourmet Food & Snacks (ID 8)
-- Adds 16 New Products across all existing + new categories (IDs 29-44)
-- Inserts corresponding Inventory records
-- ==============================================================================

USE product_db;

-- 1. Insert New Categories (Sports & Fitness, Gourmet Food & Snacks)
INSERT INTO categories (id, name, slug, description, image_url) VALUES
(7, 'Sports & Fitness', 'sports-fitness', 'Workout equipment, yoga gear, recovery rollers, and active fitness essentials', 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=500'),
(8, 'Gourmet Food & Snacks', 'food-snacks', 'Artisanal chocolates, organic matcha, specialty coffee, and healthy snacking', 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500')
ON DUPLICATE KEY UPDATE 
    name = VALUES(name),
    slug = VALUES(slug),
    description = VALUES(description),
    image_url = VALUES(image_url);

-- 2. Insert Products (IDs 29-44)
INSERT INTO products (id, merchant_id, category_id, name, sku, description, price, image_url, active) VALUES
-- Category 1: Electronics (Additional)
(29, 2, 1, 'Smart 4K Foldable Drone with 3-Axis Gimbal & GPS', 'ELEC-DRN-008', 'Ultra-lightweight 4K aerial camera drone with 35-min flight time, optical flow positioning, and auto return-to-home', 34999.00, 'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=500', 1),
(30, 2, 1, 'Ergonomic Wireless Vertical Mouse Dual Bluetooth & 2.4G', 'ELEC-MOU-009', 'Scientifically designed ergonomic vertical grip reducing wrist fatigue with silent clicks and rechargeable battery', 1899.00, 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500', 1),

-- Category 2: Apparel (Additional)
(31, 2, 2, 'Polarized Classic Aviator Sunglasses UV400 Protection', 'APP-SUN-008', 'Ultra-light metal frame with scratch-resistant polarized lenses eliminating glare for outdoor driving and travel', 2499.00, 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500', 1),
(32, 2, 2, 'Water-Resistant City Commuter Laptop Backpack 25L', 'APP-BPK-009', 'Durable ballistic nylon backpack with dedicated 16-inch padded laptop sleeve, USB charging pass-through, and luggage strap', 2999.00, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500', 1),

-- Category 3: Books (Additional)
(33, 2, 3, 'System Design Interview – An Insider Guide by Alex Xu', 'BK-TECH-008', 'Comprehensive visual guide to architecting massive scale distributed backends, rate limiters, and message queues', 2199.00, 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500', 1),
(34, 2, 3, 'Thinking, Fast and Slow by Daniel Kahneman', 'BK-PSY-009', 'Nobel laureate Daniel Kahneman seminal exploration of intuitive fast thinking versus deliberate logical reasoning', 699.00, 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500', 1),

-- Category 5: Watches & Accessories (Unconventional category)
(37, 2, 5, 'Minimalist Rose Gold Mesh Chronograph Watch with Sapphire Glass', 'WCH-CHR-001', 'Japanese quartz movement with sunray dial, stainless steel Milanese magnetic loop strap, and 50m water resistance', 7999.00, 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500', 1),
(38, 2, 5, 'Handmade Genuine Leather 3-Slot Watch Travel Case Tan', 'WCH-ROL-002', 'Supple full-grain leather roll with plush micro-suede cushions protecting luxury timepieces during international travel', 2499.00, 'https://images.unsplash.com/photo-1622434641406-a158123450f9?w=500', 1),

-- Category 6: Home & Kitchen (Unconventional category)
(39, 2, 6, 'Cold Brew Coffee Maker & Iced Tea Infuser 1.5L Borosilicate', 'HM-COF-001', 'Heavy-duty thermal shock resistant glass pitcher with ultra-fine stainless steel mesh filter for smooth cold brews', 1999.00, 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=500', 1),
(40, 2, 6, 'Cast Iron Pre-Seasoned Dutch Oven with Lid 5-Quart', 'HM-POT-002', 'Even heat distribution cast iron pot perfect for artisan sourdough baking, slow braises, and hearty family stews', 3899.00, 'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=500', 1),

-- Category 7: Sports & Fitness (NEW Category)
(41, 2, 7, 'Adjustable Quick-Select Dumbbell Pair (5kg to 25kg)', 'SP-DMB-001', 'Rapid dial weight adjustment system replacing 10 pairs of dumbbells for space-saving full body home workouts', 8999.00, 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=500', 1),
(42, 2, 7, 'Non-Slip Eco-Friendly Natural Cork Yoga Mat 6mm', 'SP-YOG-002', 'Organic cork surface offering superior non-slip sweat traction with natural rubber base and printed body alignment guide', 1799.00, 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500', 1),

-- Category 8: Gourmet Food & Snacks (NEW Category)
(43, 2, 8, 'Artisanal Dark Chocolate Sea Salt Caramel Truffles Box', 'FD-TRF-001', 'Handcrafted 70% single-origin Belgian dark chocolate ganache infused with Fleur de Sel sea salt caramels (Pack of 16)', 850.00, 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=500', 1),
(44, 2, 8, 'Organic Ceremonial Grade Japanese Uji Matcha 100g', 'FD-MTC-002', 'First harvest stone-ground green tea powder rich in antioxidants and L-theanine for jitter-free focus and matcha lattes', 1299.00, 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=500', 1)
ON DUPLICATE KEY UPDATE 
    name = VALUES(name),
    category_id = VALUES(category_id),
    description = VALUES(description),
    price = VALUES(price),
    image_url = VALUES(image_url),
    active = VALUES(active);

-- 3. Insert Inventory Records for Products 29-44
INSERT INTO inventory (id, product_id, available_stock, reserved_stock, version) VALUES
(29, 29, 30, 0, 0),
(30, 30, 75, 0, 0),
(31, 31, 60, 0, 0),
(32, 32, 85, 0, 0),
(33, 33, 90, 0, 0),
(34, 34, 110, 0, 0),
(37, 37, 40, 0, 0),
(38, 38, 25, 0, 0),
(39, 39, 80, 0, 0),
(40, 40, 20, 0, 0),
(41, 41, 55, 0, 0),
(42, 42, 95, 0, 0),
(43, 43, 120, 0, 0),
(44, 44, 70, 0, 0)
ON DUPLICATE KEY UPDATE 
    available_stock = VALUES(available_stock);
