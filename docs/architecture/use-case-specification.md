# E-ShoppingZone — Standard UML Use Case Specification

[![UML 2.5](https://img.shields.io/badge/UML-2.5%20Standard-blue.svg)]()
[![Specification](https://img.shields.io/badge/Specification-Capgemini%20Case%20Study-brightgreen.svg)]()

This document presents the **standard, clean, and readable UML Use Case Model** for the **E-ShoppingZone (E-Cart Management System)**, designed in strict adherence to textbook UML standards and the official **Capgemini Case Study** requirements.

---

## 1. Visual UML Use Case Diagram

The diagram below provides a clean, clear, standard UML representation (white background, standard stick figures, system boundary box, and clear use case ovals):

![E-ShoppingZone Use Case Diagram](usecase_diagram.png)

> [!TIP]
> - **High-Resolution Graphic**: [usecase_diagram.png](usecase_diagram.png) (Standard white UML diagram)
> - **Scalable Vector**: [usecase_diagram.svg](usecase_diagram.svg)
> - **Embedded Slide in Presentation**: Slide 15 in [E_Shopping_Zone_Architecture_and_Platform_Presentation.pptx](../../E_Shopping_Zone_Architecture_and_Platform_Presentation.pptx)

---

## 2. Clean Mermaid Diagram

```mermaid
flowchart LR
    Customer(("fa:fa-user Customer\n(Shopper)"))
    Merchant(("fa:fa-user-tie Merchant\n(Seller)"))

    subgraph SystemBoundary ["System Boundary: E-ShoppingZone"]
        UC1(["Search & Browse Products"])
        UC2(["User Registration & Login"])
        UC3(["Manage Shopping Cart"])
        UC4(["Checkout & Place Order"])
        UC5(["Track Order & History"])
        UC6(["Cancel Placed Order"])
        UC7(["Manage Digital Wallet"])
        UC8(["View & Update Profile"])
        UC9(["Raise Dispute Ticket"])
        
        UC10(["Make Payment"])
        UC11(["Refund Payment"])
        UC12(["Manage Products & Stock"])
        UC13(["View Merchant Orders"])
        UC14(["Review & Approve Merchants"])
        UC15(["View Platform Reports / KPIs"])
        UC16(["Resolve Disputes"])
    end

    Admin(("fa:fa-user-shield Administrator\n(Platform Admin)"))
    PaymentGateway["fa:fa-credit-card Payment Gateway\n(Razorpay / Wallet)"]
    GitHub["fa:fa-github GitHub OAuth\n(Social Login)"]

    %% Customer Associations
    Customer --- UC1
    Customer --- UC2
    Customer --- UC3
    Customer --- UC4
    Customer --- UC5
    Customer --- UC6
    Customer --- UC7
    Customer --- UC8
    Customer --- UC9

    %% Merchant Associations
    Merchant --- UC2
    Merchant --- UC12
    Merchant --- UC13
    Merchant --- UC16
    Merchant --- UC8

    %% Admin Associations
    Admin --- UC2
    Admin --- UC14
    Admin --- UC15
    Admin --- UC16

    %% External System Associations
    PaymentGateway --- UC10
    PaymentGateway --- UC11
    GitHub --- UC2

    %% <<include>> and <<extend>> Relationships
    UC4 -.->|&lt;&lt;include&gt;&gt;| UC10
    UC6 -.->|&lt;&lt;include&gt;&gt;| UC11
    UC9 -.->|&lt;&lt;extend&gt;&gt;| UC16
```

---

## 3. System Actors

| Actor | Type | Description | Key Responsibilities |
| :--- | :---: | :--- | :--- |
| **Customer** | Human (Primary) | End-user buyer (`ROLE_CUSTOMER`). | Browses products, manages shopping cart, places orders, manages digital wallet, tracks/cancels orders, raises dispute tickets. |
| **Merchant** | Human (Primary) | Registered vendor (`ROLE_MERCHANT`). | Registers store, manages product catalog (add, update, delete), updates inventory, monitors orders containing their goods, responds to customer disputes. |
| **Administrator** | Human (Primary) | System operator (`ROLE_ADMIN`). | Reviews & approves new merchant registrations, views platform sales/user reports, arbitrates unresolved disputes, inspects audit logs. |
| **Payment Gateway** | System (Secondary) | External/Internal financial service (Razorpay / Wallet). | Authorizes transactions, debits balance, verifies payment signatures, issues refunds. |
| **GitHub OAuth** | System (Secondary) | Third-party identity provider. | Handles social single sign-on (SSO) login. |

---

## 4. Core Use Cases Summary

### Customer Use Cases
1. **Search & Browse Products**: Search by keyword or filter category-wise (Electronics, Books, Apparel, Home) without logging in.
2. **User Registration & Login**: Authenticate using username/password or GitHub OAuth.
3. **Manage Shopping Cart**: Add products, adjust quantities, or remove items with live price checks.
4. **Checkout & Place Order**: Select shipping address and payment method to confirm order (`<<include>>` Make Payment).
5. **Track Order & History**: View previous order status, item details, and delivery updates.
6. **Cancel Placed Order**: Cancel unfulfilled orders (`<<include>>` Refund Payment).
7. **Manage Digital Wallet**: Check balance, view transaction ledger, top-up funds.
8. **View & Update Profile**: Manage personal details, phone number, and delivery address.
9. **Raise Dispute Ticket**: File complaint for damaged/missing goods (`<<extend>>` Resolve Disputes).

### Merchant Use Cases
10. **Manage Products & Stock**: Add new products (title, price, stock, image), update pricing/inventory, soft-delete catalog items.
11. **View Merchant Orders**: Monitor orders that include products belonging to this merchant.
12. **Respond & Resolve Disputes**: Accept customer refund request or submit response within 2-minute SLA.

### Administrator Use Cases
13. **Review & Approve Merchants**: Review merchant onboarding requests and activate/suspend accounts.
14. **View Platform Reports / KPIs**: Monitor platform overview metrics (revenue, total orders, active users).
15. **Inspect System Audit Logs**: Review chronological administrative actions and IP addresses.
16. **Resolve Disputes**: Step in to arbitrate escalated customer-merchant disputes.

---

## 5. Relationships Explained

- **`Checkout & Place Order` `<<include>>` `Make Payment`**: Placing an order mandatorily invokes payment processing (via Digital Wallet, Razorpay, or COD).
- **`Cancel Placed Order` `<<include>>` `Refund Payment`**: Cancelling a placed order mandatorily triggers an automated financial refund to the customer's wallet.
- **`Raise Dispute Ticket` `<<extend>>` `Resolve Disputes`**: Filing a dispute conditionally triggers the dispute resolution workflow if a resolution is required by the merchant or administrator.
