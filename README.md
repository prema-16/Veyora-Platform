# Veyora - Multi-Tenant Pharmacy Management Platform

![Veyora](https://img.shields.io/badge/Veyora-Pharmacy%20Connected-10283F?style=for-the-badge)
![Version](https://img.shields.io/badge/version-1.0.0-0D9488?style=for-the-badge)
![License](https://img.shields.io/badge/license-Proprietary-blue?style=for-the-badge)

> **Pharmacy, Connected.** A comprehensive multi-tenant MERN stack platform uniting catalog control, B2B wholesale workflows, and independent pharmacy storefronts.

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Architecture](#-architecture)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Configuration](#-environment-configuration)
- [Running the Application](#-running-the-application)
- [API Documentation](#-api-documentation)
- [Database Models](#-database-models)
- [Authentication & Authorization](#-authentication--authorization)
- [Multi-Tenant System](#-multi-tenant-system)
- [Testing](#-testing)
- [Deployment](#-deployment)
- [Scripts & Utilities](#-scripts--utilities)
- [Security Features](#-security-features)
- [Contributing](#-contributing)

---

## 🎯 Overview

Veyora is a comprehensive multi-tenant pharmacy operations platform that provides:

- **Veyora Store**: Tenant-branded digital storefronts preserving each pharmacy's independent identity
- **Veyora Manage**: Complete inventory, orders, catalog pricing, and staff operations management
- **Veyora Control**: Super-admin workspace for onboarding tenants and platform governance

Each pharmacy tenant operates as an isolated business entity with dedicated branding, inventory, customer base, and staff management while sharing common platform infrastructure.

---

## ✨ Features

### 🏪 Storefront Features (Customer-Facing)
- **Multi-Tenant Storefronts**: Each pharmacy has its own branded storefront with custom domain support
- **Product Catalog**: Browse and search medicine inventory with detailed product information
- **Shopping Cart**: Add products to cart with real-time inventory validation
- **Wishlist**: Save favorite products for later purchase
- **Order Management**: Place orders, track status, and view order history
- **User Profile**: Manage personal information and delivery addresses
- **Product Reviews**: Rate and review purchased products
- **Responsive Design**: Mobile-first design with bottom navigation for seamless mobile experience

### 👨‍💼 Admin Features (Staff Management)
- **Dashboard Analytics**: Real-time insights on sales, orders, inventory, and revenue
- **Product Management**: CRUD operations for products with image upload to Cloudinary
- **Inventory Tracking**: Monitor stock levels with low stock alerts and inventory logs
- **Order Processing**: Manage order lifecycle from placement to delivery
- **Category Management**: Organize products into hierarchical categories
- **User Management**: Manage staff roles and customer accounts
- **Review Moderation**: Approve, reject, or respond to customer reviews
- **Store Settings**: Configure branding, contact info, and business settings

### 🔐 Platform Control Features
- **Tenant Onboarding**: Provision new pharmacy stores with dedicated owner accounts
- **Super Admin Access**: Platform-wide monitoring and governance
- **Audit Logging**: Track all critical platform operations
- **Migration Tools**: Database migration and integrity verification scripts

### 🛡️ Security & Performance
- **JWT Authentication**: Secure token-based authentication with refresh mechanisms
- **Role-Based Access Control (RBAC)**: Owner, Admin, Manager, Staff, and Customer roles
- **Tenant Isolation**: Complete data separation between pharmacy tenants
- **Rate Limiting**: Protection against brute force and DDoS attacks
- **Input Sanitization**: NoSQL injection prevention with express-mongo-sanitize
- **Helmet Security**: Enhanced HTTP headers security
- **Request ID Tracking**: Distributed tracing support
- **Idempotency Keys**: Prevent duplicate order processing
- **Login Throttling**: Progressive delays on failed authentication attempts

---

## 🏗️ Architecture

### System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Veyora Platform                          │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Veyora     │  │   Veyora     │  │   Veyora     │      │
│  │   Control    │  │   Manage     │  │    Store     │      │
│  │  (Platform)  │  │   (Admin)    │  │ (Storefront) │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│         │                  │                  │              │
│         └──────────────────┴──────────────────┘              │
│                            │                                 │
│                     ┌──────▼──────┐                         │
│                     │  REST API   │                         │
│                     │  (Express)  │                         │
│                     └──────┬──────┘                         │
│                            │                                 │
│         ┌──────────────────┼──────────────────┐            │
│         │                  │                  │             │
│    ┌────▼────┐      ┌──────▼──────┐    ┌────▼────┐        │
│    │ Tenant  │      │  MongoDB    │    │ Cloud   │        │
│    │ Context │      │  Database   │    │ Storage │        │
│    │Middleware      │             │    │(Cloudinary)      │
│    └─────────┘      └─────────────┘    └─────────┘        │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

### Multi-Tenant Data Model

Each pharmacy store operates as an isolated tenant with:
- Dedicated `Store` document with unique slug and branding
- Separate `Product`, `Order`, `Cart`, and `Review` collections with tenant references
- Individual staff management via `StoreMembership` relationships
- Independent customer accounts via `CustomerAccount` linked to specific stores

---

## 🛠️ Tech Stack

### Frontend
- **React 18.3.1**: Modern UI library with hooks
- **Redux Toolkit 2.3.0**: State management with RTK Query
- **React Router DOM 7.1.1**: Client-side routing
- **Tailwind CSS 3.4.17**: Utility-first CSS framework
- **Chart.js 4.4.7**: Data visualization for analytics dashboard
- **Axios 1.7.9**: HTTP client for API requests
- **React Hot Toast 2.4.1**: Toast notifications
- **React Icons 5.4.0**: Icon library
- **Vite 6.0.11**: Fast build tool and dev server

### Backend
- **Node.js**: JavaScript runtime
- **Express 4.22.2**: Web application framework
- **Mongoose 9.14.1**: MongoDB ODM
- **MongoDB**: NoSQL database

### Authentication & Security
- **bcryptjs 3.0.3**: Password hashing
- **jsonwebtoken 9.0.2**: JWT token generation/verification
- **helmet 8.2.0**: HTTP security headers
- **express-rate-limit 7.5.0**: Rate limiting
- **express-mongo-sanitize 2.2.0**: NoSQL injection prevention
- **express-validator 7.3.2**: Request validation

### File Upload & Storage
- **multer 2.5.0**: Multipart/form-data handling
- **cloudinary 1.41.3**: Cloud image storage
- **multer-storage-cloudinary 4.0.0**: Cloudinary integration

### Email & PDF
- **nodemailer 11.4.1**: Email sending
- **pdfkit 0.15.1**: PDF generation for invoices

### Logging & Monitoring
- **winston 3.19.0**: Application logging
- **morgan 1.12.1**: HTTP request logging

### Development Tools
- **nodemon 3.1.14**: Auto-restart on file changes
- **jest 30.5.2**: Testing framework
- **supertest 7.3.2**: HTTP assertion testing
- **mongodb-memory-server 12.1.0**: In-memory MongoDB for testing

---

## 📁 Project Structure

```
padmavati-pharma-veyora-staging/
│
├── client/                          # React Frontend Application
│   ├── src/
│   │   ├── components/              # Reusable UI components
│   │   │   ├── admin/               # Admin-specific components
│   │   │   ├── brand/               # Branding components (logos)
│   │   │   ├── common/              # Shared components (Navbar, Footer, etc.)
│   │   │   └── ui/                  # UI utility components
│   │   ├── config/                  # Configuration files
│   │   │   └── brand.js             # Platform & tenant branding config
│   │   ├── context/                 # React Context providers
│   │   │   └── TenantBrandContext.jsx  # Tenant resolution & branding
│   │   ├── hooks/                   # Custom React hooks
│   │   ├── pages/                   # Page components
│   │   │   ├── admin/               # Admin dashboard pages
│   │   │   ├── auth/                # Authentication pages
│   │   │   ├── platform/            # Platform control pages
│   │   │   └── user/                # Customer pages
│   │   ├── redux/                   # Redux state management
│   │   │   ├── slices/              # Redux slices
│   │   │   └── store.js             # Redux store configuration
│   │   ├── services/                # API service functions
│   │   ├── utils/                   # Utility functions
│   │   ├── App.jsx                  # Main app component
│   │   ├── index.css                # Global styles
│   │   └── main.jsx                 # App entry point
│   ├── public/                      # Static assets
│   ├── index.html                   # HTML template
│   ├── package.json                 # Frontend dependencies
│   ├── tailwind.config.js           # Tailwind configuration
│   ├── vite.config.js               # Vite configuration
│   └── vercel.json                  # Vercel deployment config
│
├── server/                          # Node.js Backend Application
│   ├── config/
│   │   └── db.js                    # MongoDB connection
│   ├── controllers/                 # Route controllers
│   │   ├── adminController.js       # Admin operations
│   │   ├── authController.js        # Authentication
│   │   ├── cartController.js        # Shopping cart
│   │   ├── categoryController.js    # Categories
│   │   ├── customerAuthController.js # Customer auth
│   │   ├── orderController.js       # Order processing
│   │   ├── platformController.js    # Platform super-admin
│   │   ├── productController.js     # Product management
│   │   ├── reviewController.js      # Product reviews
│   │   ├── staffAuthController.js   # Staff authentication
│   │   ├── storefrontController.js  # Storefront public API
│   │   ├── storeStaffController.js  # Staff management
│   │   └── wishlistController.js    # Wishlist
│   ├── middleware/                  # Express middleware
│   │   ├── validators/              # Request validation schemas
│   │   ├── auth.js                  # JWT authentication
│   │   ├── error.js                 # Error handling
│   │   ├── idempotency.js           # Idempotency key validation
│   │   ├── loginThrottle.js         # Login attempt throttling
│   │   ├── requestId.js             # Request ID tracking
│   │   ├── tenantContext.js         # Tenant resolution
│   │   ├── upload.js                # File upload (Cloudinary)
│   │   └── validate.js              # Validation middleware
│   ├── models/                      # Mongoose schemas
│   │   ├── Cart.js                  # Shopping cart
│   │   ├── Category.js              # Product categories
│   │   ├── ContactInquiry.js        # Contact form submissions
│   │   ├── CustomerAccount.js       # Customer accounts
│   │   ├── IdempotencyKey.js        # Idempotency tracking
│   │   ├── InventoryLog.js          # Inventory changes
│   │   ├── MigrationState.js        # Migration tracking
│   │   ├── Order.js                 # Orders
│   │   ├── PlatformAuditLog.js      # Platform audit trail
│   │   ├── PlatformIdempotency.js   # Platform idempotency
│   │   ├── PlatformLock.js          # Distributed locks
│   │   ├── Product.js               # Products
│   │   ├── Review.js                # Product reviews
│   │   ├── Store.js                 # Pharmacy stores (tenants)
│   │   ├── StoreMembership.js       # Staff relationships
│   │   ├── User.js                  # Staff user accounts
│   │   └── Wishlist.js              # Customer wishlists
│   ├── routes/                      # API routes
│   │   ├── admin.js                 # Admin endpoints
│   │   ├── auth.js                  # Authentication endpoints
│   │   ├── cart.js                  # Cart endpoints
│   │   ├── categories.js            # Category endpoints
│   │   ├── customerAuth.js          # Customer auth endpoints
│   │   ├── orders.js                # Order endpoints
│   │   ├── platform.js              # Platform admin endpoints
│   │   ├── products.js              # Product endpoints
│   │   ├── reviews.js               # Review endpoints
│   │   ├── staffAuth.js             # Staff auth endpoints
│   │   ├── storefront.js            # Storefront public endpoints
│   │   ├── storeStaff.js            # Staff management endpoints
│   │   └── wishlist.js              # Wishlist endpoints
│   ├── scripts/                     # Utility scripts
│   │   ├── bootstrapTenantOne.js    # Bootstrap first tenant
│   │   ├── dropLegacyIndexes.js     # Remove old indexes
│   │   ├── emergencyAdminRecovery.js # Admin recovery
│   │   ├── migrateToMultiTenant.js  # Migration script
│   │   ├── provisionSuperAdmin.js   # Create super admin
│   │   └── verifyMigrationIntegrity.js # Verify migration
│   ├── services/                    # Business logic services
│   │   └── onboardingService.js     # Tenant onboarding
│   ├── tests/                       # Test suites
│   │   ├── fixtures/                # Test data
│   │   ├── integration/             # Integration tests
│   │   ├── migration/               # Migration tests
│   │   ├── security/                # Security tests
│   │   ├── unit/                    # Unit tests
│   │   ├── setup.js                 # Test setup
│   │   ├── setupAfterEnv.js         # Test environment setup
│   │   └── teardown.js              # Test cleanup
│   ├── utils/                       # Utility functions
│   │   ├── cartArchival.js          # Cart cleanup utilities
│   │   ├── generateOrderNumber.js   # Order number generation
│   │   ├── hashPayload.js           # Payload hashing
│   │   ├── logger.js                # Winston logger
│   │   ├── migrationLock.js         # Migration locking
│   │   ├── migrationSafety.js       # Migration safety checks
│   │   ├── obsoleteScriptGuard.js   # Script deprecation guard
│   │   ├── scrubSecrets.js          # Sensitive data scrubbing
│   │   ├── sendEmail.js             # Email utilities
│   │   ├── tenantResolution.js      # Tenant resolution logic
│   │   └── userModelRef.js          # User model reference helper
│   ├── public/
│   │   └── uploads/                 # Local uploaded files
│   ├── .env                         # Environment variables
│   ├── index.js                     # Server entry point
│   ├── jest.config.js               # Jest configuration
│   ├── package.json                 # Backend dependencies
│   └── seeder.js                    # Database seeder
│
├── .gitignore                       # Git ignore rules
├── package.json                     # Root workspace config
└── README.md                        # This file
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: v18+ recommended
- **npm**: v9+ or **yarn**
- **MongoDB**: Local instance or MongoDB Atlas account
- **Cloudinary Account**: For image storage

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd padmavati-pharma-veyora-staging
   ```

2. **Install all dependencies**
   ```bash
   npm run install:all
   ```

   Or install separately:
   ```bash
   npm run install:server
   npm run install:client
   ```

3. **Configure environment variables** (see [Environment Configuration](#-environment-configuration))

4. **Seed the database** (optional)
   ```bash
   npm run seed
   ```

---

## ⚙️ Environment Configuration

### Server Environment Variables

Create a `.env` file in the `server/` directory:

```env
# Database
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/veyora

# JWT Authentication
JWT_SECRET=your_secure_jwt_secret_key_here

# Client URL (CORS)
CLIENT_URL=http://localhost:5173

# Platform Configuration
PLATFORM_DOMAIN=veyora.com
NODE_ENV=development
PORT=5000

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Email Configuration (Nodemailer)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_email_password
EMAIL_FROM=noreply@veyora.com

# Super Admin Credentials (for initial setup)
SUPER_ADMIN_EMAIL=admin@veyora.com
SUPER_ADMIN_PASSWORD=change_me_in_production
```

### Client Environment Variables

Create a `.env` file in the `client/` directory (if needed):

```env
VITE_API_URL=http://localhost:5000/api
VITE_PLATFORM_NAME=Veyora
```

---

## 🏃 Running the Application

### Development Mode

**Run both frontend and backend concurrently:**
```bash
npm run dev
```

**Run frontend only:**
```bash
npm run client
```

**Run backend only:**
```bash
npm run server
```

### Production Mode

**Build frontend:**
```bash
cd client
npm run build
```

**Start backend:**
```bash
cd server
npm start
```

---

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### API Endpoints

#### Authentication Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/auth/register` | Register new customer | No |
| POST | `/auth/login` | Login customer | No |
| POST | `/auth/forgot-password` | Request password reset | No |
| POST | `/auth/reset-password/:token` | Reset password | No |
| GET | `/auth/me` | Get current user | Yes |
| PUT | `/auth/profile` | Update user profile | Yes |

#### Staff Authentication

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/staff/auth/login` | Staff login | No |
| POST | `/staff/auth/forgot-password` | Staff password reset | No |

#### Customer Authentication

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/customer/auth/register` | Customer registration | No |
| POST | `/customer/auth/login` | Customer login | No |
| PUT | `/customer/auth/activate/:token` | Activate customer account | No |

#### Platform Control (Super Admin)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/platform/onboard` | Onboard new pharmacy tenant | Yes (Super Admin) |
| GET | `/platform/stores` | List all pharmacy stores | Yes (Super Admin) |
| GET | `/platform/audit-logs` | View platform audit logs | Yes (Super Admin) |

#### Products

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/products` | Get all products | No |
| GET | `/products/:id` | Get single product | No |
| POST | `/products` | Create product | Yes (Staff) |
| PUT | `/products/:id` | Update product | Yes (Staff) |
| DELETE | `/products/:id` | Delete product | Yes (Admin/Owner) |

#### Categories

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/categories` | Get all categories | No |
| POST | `/categories` | Create category | Yes (Admin/Owner) |
| PUT | `/categories/:id` | Update category | Yes (Admin/Owner) |
| DELETE | `/categories/:id` | Delete category | Yes (Admin/Owner) |

#### Cart

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/cart` | Get user cart | Yes (Customer) |
| POST | `/cart` | Add item to cart | Yes (Customer) |
| PUT | `/cart/:itemId` | Update cart item | Yes (Customer) |
| DELETE | `/cart/:itemId` | Remove cart item | Yes (Customer) |
| DELETE | `/cart` | Clear cart | Yes (Customer) |

#### Orders

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/orders` | Get user orders | Yes (Customer) |
| GET | `/orders/:id` | Get order details | Yes (Customer) |
| POST | `/orders` | Create order | Yes (Customer) |
| PUT | `/orders/:id/status` | Update order status | Yes (Staff) |
| POST | `/orders/:id/invoice` | Generate invoice PDF | Yes |

#### Reviews

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/reviews/product/:productId` | Get product reviews | No |
| POST | `/reviews` | Create review | Yes (Customer) |
| PUT | `/reviews/:id` | Update review | Yes (Customer) |
| DELETE | `/reviews/:id` | Delete review | Yes (Customer/Staff) |

#### Wishlist

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/wishlist` | Get user wishlist | Yes (Customer) |
| POST | `/wishlist/:productId` | Add to wishlist | Yes (Customer) |
| DELETE | `/wishlist/:productId` | Remove from wishlist | Yes (Customer) |

#### Admin Dashboard

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/admin/stats` | Get dashboard statistics | Yes (Staff) |
| GET | `/admin/users` | Get all users | Yes (Admin/Owner) |
| PUT | `/admin/users/:id` | Update user | Yes (Admin/Owner) |
| DELETE | `/admin/users/:id` | Delete user | Yes (Owner) |
| GET | `/admin/orders` | Get all orders | Yes (Staff) |
| GET | `/admin/inventory` | Get inventory logs | Yes (Staff) |

#### Storefront Configuration

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/stores/:storeSlug/config` | Get public storefront config | No |
| GET | `/storefront/about` | Get store about info | No |
| GET | `/storefront/contact` | Get store contact info | No |

---

## 🗄️ Database Models

### Core Models

#### Store (Pharmacy Tenant)
```javascript
{
  name: String,                    // Pharmacy name
  slug: String,                    // Unique URL identifier
  legalBusinessName: String,       // Legal entity name
  drugLicenseNumber: String,       // Required license number
  gstin: String,                   // Tax ID
  owner: ObjectId (User),          // Owner reference
  contact: { email, phone },       // Contact information
  address: { street, city, state, zipCode, country },
  branding: { logo, favicon, primaryColor, secondaryColor, tagline },
  customDomain: { domain, isVerified, verifiedAt },
  settings: { currency, minOrderAmount, orderNumberPrefix },
  subscription: { plan, status, validUntil, maxProducts, maxStaffMembers },
  status: String,                  // active | suspended | pending_verification | archived
  orderSequence: Number            // Auto-incrementing order counter
}
```

#### User (Staff Accounts)
```javascript
{
  name: String,
  email: String,
  password: String (hashed),
  role: String,                    // owner | admin | manager | staff | customer
  isActive: Boolean,
  phone: String,
  avatar: String,
  passwordResetToken: String,
  passwordResetExpires: Date
}
```

#### CustomerAccount (Buyer Accounts)
```javascript
{
  store: ObjectId (Store),         // Tenant reference
  user: ObjectId (User),           // User reference
  addresses: [{ type, street, city, state, zipCode, country, isDefault }],
  loyaltyPoints: Number,
  isVerified: Boolean,
  verificationToken: String
}
```

#### Product
```javascript
{
  store: ObjectId (Store),         // Tenant reference
  name: String,
  description: String,
  genericName: String,
  manufacturer: String,
  category: ObjectId (Category),
  price: Number,
  mrp: Number,
  discount: Number,
  stock: Number,
  lowStockThreshold: Number,
  images: [String],                // Cloudinary URLs
  prescription: { required, uploadRequired },
  specifications: { form, strength, packaging },
  metadata: { hsn, batch, expiryDate, composition },
  status: String,                  // active | inactive | out_of_stock
  isFeatured: Boolean
}
```

#### Order
```javascript
{
  store: ObjectId (Store),         // Tenant reference
  orderNumber: String,             // Unique order ID (e.g., ORD-1001)
  customer: ObjectId (CustomerAccount),
  items: [{ product, quantity, price, name }],
  totalAmount: Number,
  status: String,                  // pending | confirmed | processing | shipped | delivered | cancelled
  paymentStatus: String,           // pending | paid | failed | refunded
  paymentMethod: String,
  shippingAddress: { name, phone, street, city, state, zipCode },
  idempotencyKey: String,          // Prevent duplicate orders
  statusHistory: [{ status, timestamp, updatedBy }]
}
```

#### Cart
```javascript
{
  store: ObjectId (Store),         // Tenant reference
  customer: ObjectId (CustomerAccount),
  items: [{ product, quantity, addedAt }],
  expiresAt: Date                  // Auto-cleanup after inactivity
}
```

#### Review
```javascript
{
  store: ObjectId (Store),         // Tenant reference
  product: ObjectId (Product),
  customer: ObjectId (CustomerAccount),
  rating: Number,                  // 1-5 stars
  title: String,
  comment: String,
  verified: Boolean,               // Verified purchase
  status: String,                  // pending | approved | rejected
  moderatedBy: ObjectId (User),
  moderationNote: String
}
```

---

## 🔐 Authentication & Authorization

### User Roles

| Role | Description | Permissions |
|------|-------------|-------------|
| **Super Admin** | Platform administrator | Full platform access, tenant onboarding |
| **Owner** | Pharmacy owner | Full store access, staff management |
| **Admin** | Store administrator | Manage products, orders, inventory, users |
| **Manager** | Store manager | Manage products, orders, view reports |
| **Staff** | Store staff | View products, process orders |
| **Customer** | Buyer account | Browse products, place orders, reviews |

### JWT Token Structure

```javascript
{
  userId: "user_id",
  role: "owner",
  storeId: "store_id",         // For staff roles
  iat: 1234567890,
  exp: 1234567890
}
```

### Protected Routes

- **Customer Routes**: Require valid JWT with `role: 'customer'`
- **Staff Routes**: Require valid JWT with staff role (owner, admin, manager, staff)
- **Admin Routes**: Require valid JWT with admin+ role (owner, admin)
- **Owner Routes**: Require valid JWT with owner role
- **Platform Routes**: Require super admin privileges

---

## 🏢 Multi-Tenant System

### Tenant Isolation

Each pharmacy store operates as an isolated tenant:

1. **Subdomain/Slug Based Resolution**: Tenants identified by store slug (`pharmacy-name.veyora.com` or via slug parameter)
2. **Data Segregation**: All business documents (products, orders, carts) reference a `store` field
3. **Independent Branding**: Custom logos, colors, and domain names
4. **Separate Staff**: Each store has its own owner and staff team
5. **Customer Accounts**: Customers can have accounts across multiple stores

### Tenant Context Middleware

```javascript
// Automatically resolves tenant from:
// - Custom domain (pharmacy.com)
// - Subdomain (pharmacy.veyora.com)
// - Slug parameter (?store=pharmacy-slug)
// - Request headers (X-Store-Slug)
```

---

## 🧪 Testing

### Run Tests

```bash
# Run all tests
cd server
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch
```

### Test Structure

- **Unit Tests**: Test individual functions and utilities
- **Integration Tests**: Test API endpoints and workflows
- **Security Tests**: Test authentication, authorization, and tenant isolation
- **Migration Tests**: Verify database migration integrity

---

## 🚢 Deployment

### Frontend Deployment (Vercel)

1. Connect GitHub repository to Vercel
2. Configure build settings:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Root Directory**: `client`
3. Add environment variables
4. Deploy

### Backend Deployment (Render/Railway/Heroku)

1. Set environment variables in hosting platform
2. Configure build command:
   ```bash
   cd server && npm install
   ```
3. Configure start command:
   ```bash
   cd server && npm start
   ```
4. Deploy

### Environment Variables Checklist
- ✅ `MONGO_URI`
- ✅ `JWT_SECRET`
- ✅ `CLIENT_URL`
- ✅ `CLOUDINARY_CLOUD_NAME`
- ✅ `CLOUDINARY_API_KEY`
- ✅ `CLOUDINARY_API_SECRET`
- ✅ `EMAIL_HOST`, `EMAIL_USER`, `EMAIL_PASSWORD`
- ✅ `NODE_ENV=production`

---

## 🔧 Scripts & Utilities

### Database Scripts

Located in `server/scripts/`:

```bash
# Bootstrap first tenant (Tenant One)
node scripts/bootstrapTenantOne.js

# Provision super admin account
node scripts/provisionSuperAdmin.js

# Migrate to multi-tenant architecture
node scripts/migrateToMultiTenant.js

# Verify migration integrity
node scripts/verifyMigrationIntegrity.js

# Emergency admin recovery
node scripts/emergencyAdminRecovery.js

# Drop legacy indexes
node scripts/dropLegacyIndexes.js
```

### Seeder Script

```bash
# Seed database with sample data
npm run seed
```

---

## 🛡️ Security Features

### Implemented Security Measures

1. **Password Security**
   - bcrypt hashing with salt rounds
   - Minimum password strength requirements
   - Password reset token expiration

2. **JWT Security**
   - Short-lived access tokens
   - HTTP-only cookie support (optional)
   - Token expiration and refresh

3. **Input Validation**
   - express-validator for all inputs
   - NoSQL injection prevention (express-mongo-sanitize)
   - XSS protection via input sanitization

4. **HTTP Security**
   - Helmet.js security headers
   - CORS configuration
   - Rate limiting on auth endpoints
   - Request size limits

5. **Database Security**
   - Mongoose schema validation
   - Indexed unique fields
   - Soft delete support

6. **Tenant Isolation**
   - Store-scoped queries enforced at middleware level
   - Separate customer accounts per store
   - Audit logging for platform operations

7. **Login Protection**
   - Progressive throttling on failed attempts
   - Account lockout after threshold
   - IP-based rate limiting

8. **Idempotency**
   - Idempotency keys for critical operations (order creation)
   - Duplicate request prevention

---

## 🤝 Contributing

### Development Workflow

1. Fork the repository
2. Create a feature branch
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. Make your changes
4. Run tests
   ```bash
   npm test
   ```
5. Commit your changes
   ```bash
   git commit -m "Add: your feature description"
   ```
6. Push to your branch
   ```bash
   git push origin feature/your-feature-name
   ```
7. Create a Pull Request

### Code Standards

- Follow existing code style
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed
- Use ESLint and Prettier for code formatting

---

## 📄 License

**Proprietary** - All rights reserved

This is a proprietary software application. Unauthorized copying, distribution, or use of this software is strictly prohibited.

---

## 📞 Support & Contact

For support, questions, or feature requests:

- **Platform**: Veyora
- **Version**: 1.0.0
- **Documentation**: This README
- **API Health**: `GET /api/health`

---

## 🎉 Acknowledgments

Built with modern web technologies:
- React, Redux Toolkit, Tailwind CSS
- Node.js, Express, MongoDB, Mongoose
- Cloudinary, JWT, Winston

---

**Veyora** - *Pharmacy, Connected.* 🏥

