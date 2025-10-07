# Restaurant & Takeaway Ordering System - Planning Document

## 📋 Project Overview

A comprehensive web-based ordering system for a single restaurant/takeaway business built with ElysiaJS, featuring customer ordering, kitchen management, delivery tracking, and business analytics.

**Technology Stack:**

- **Backend:** ElysiaJS (Fast Bun web framework)
- **Runtime:** Bun (JavaScript runtime)
- **Database:** LibSQL/SQLite (development), Turso/PostgreSQL (production-ready)
- **ORM:** Drizzle ORM
- **Validation:** Elysia's built-in validation with TypeBox
- **Authentication:** Better Auth (modern authentication library)
- **Authorization:** Custom middleware with Better Auth
- **API Documentation:** @elysiajs/openapi (Swagger)
- **Testing:** Bun test
- **Package Manager:** bun
- **Language:** TypeScript

## 🎯 Project Goals

1. **Single Restaurant Focus:** Build for one restaurant, not multi-tenant
2. **Complete Order Lifecycle:** From browsing menu to delivery/pickup
3. **Real-time Updates:** Order status tracking and kitchen notifications
4. **Role-based Access:** Customer, Kitchen Staff, Delivery, Admin roles
5. **Business Intelligence:** Analytics and reporting for business decisions
6. **Mobile-friendly:** Responsive design for all devices
7. **Scalable Architecture:** Clean separation of concerns with services layer

## 🏗️ Architecture & Design Principles

### Layered Architecture

```
┌─────────────────────────────────────┐
│     Elysia Routes (HTTP Entry)       │
│     - Route definitions              │
│     - Middleware chain               │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│   Handlers (Request Processing)      │
│   - Parse & validate requests        │
│   - Call services                    │
│   - Format responses                 │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│   Services (Business Logic)          │
│   - Core business rules              │
│   - Complex operations               │
│   - Transaction management           │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│   Drizzle ORM (Data Layer)           │
│   - Database schemas                 │
│   - Type-safe queries                │
│   - Relations                        │
└──────────────────────────────────────┘
```

### Project Structure

```
restaurant-ordering-system/
├── src/
│   ├── index.ts            # Main Elysia app entry
│   ├── routes/             # Route modules
│   ├── handlers/           # Request handlers
│   ├── services/           # Business logic layer
│   ├── middleware/         # Custom middleware
│   ├── lib/               # Shared utilities
│   │   ├── auth.ts        # Better Auth configuration
│   │   ├── db.ts          # Drizzle database connection
│   │   └── openapi.ts     # OpenAPI/Swagger setup
│   ├── schemas/           # Drizzle schemas & validation
│   └── types/             # TypeScript type definitions
├── drizzle/               # Drizzle migrations
├── tests/                 # Test files
├── docs/                  # Project documentation
├── drizzle.config.ts      # Drizzle configuration
├── tsconfig.json          # TypeScript config
├── PLANNING.md           # This file
├── TASK.md               # Task tracking
└── package.json          # Dependencies and scripts
```

### Import Pattern

ElysiaJS with Bun supports clean imports:

```typescript
import { db } from "@/lib/db"
import { users } from "@/schemas/users"
import { auth } from "@/lib/auth"
import { authMiddleware } from "@/middleware/auth"
import { orderService } from "@/services/order-service"
```

**Path Aliases (tsconfig.json):**

- `@/*` → `./src/*`
- `@/schemas/*` → `./src/schemas/*`
- `@/services/*` → `./src/services/*`
- `@/handlers/*` → `./src/handlers/*`
- `@/middleware/*` → `./src/middleware/*`
- `@/lib/*` → `./src/lib/*`

## 🎭 User Roles & Permissions

### 1. Customer

- Browse menu and categories
- Add items to cart with modifiers
- Place orders (delivery/pickup)
- Track order status
- View order history
- Save favorite items
- Manage delivery addresses

### 2. Kitchen Staff

- View incoming orders
- Update order preparation status
- Mark items as ready
- Manage kitchen display
- View preparation times

### 3. Delivery Driver

- View assigned deliveries
- Update delivery status
- Navigate to customer location
- Mark deliveries as complete
- View delivery history

### 4. Admin/Manager

- Manage menu (categories, items, modifiers)
- Configure restaurant settings
- Manage users and roles
- View analytics and reports
- Process refunds
- Manage promotions

## 📊 Database Schema

### Core Tables

**Users:**

- id, email, password, full_name, phone
- role (enum: customer, kitchen_staff, delivery_driver, admin)
- is_active, created_at, updated_at

**Restaurant Settings (Singleton):**

- Basic info (name, description, logo)
- Contact (phone, email)
- Address (full address fields)
- Operating hours (JSON)
- Order settings (min_order, prep_time, etc.)
- Payment/tax configuration
- Notification preferences

**Categories:**

- id, name, description, image_url
- display_order, is_active
- created_at, updated_at

**Menu Items:**

- id, category_id, name, description
- base_price, image_url
- prep_time_minutes, is_available
- dietary_info (JSON: vegetarian, vegan, etc.)
- created_at, updated_at

**Modifiers:**

- id, name, type (single/multiple)
- is_required, min_selections, max_selections
- created_at, updated_at

**Modifier Options:**

- id, modifier_id, name
- price_adjustment, is_available
- created_at, updated_at

**Orders:**

- id, user_id, order_number
- order_type (delivery/pickup)
- status (pending, confirmed, preparing, ready, etc.)
- subtotal, tax, delivery_fee, total
- payment_method, payment_status
- special_instructions, created_at, updated_at

**Order Items:**

- id, order_id, menu_item_id
- quantity, unit_price, subtotal
- special_instructions

**Order Item Modifiers:**

- id, order_item_id, modifier_option_id
- quantity, price_adjustment

**Delivery Addresses:**

- id, user_id, label (home/work/other)
- Full address fields
- is_default, created_at, updated_at

## 🔐 Authentication & Authorization

### Authentication Strategy with Better Auth

- **Better Auth** - Modern, framework-agnostic authentication
- Multiple auth strategies: email/password, OAuth, magic links
- Built-in session management with database storage
- CSRF protection
- Password hashing with bcrypt
- Email verification
- Password reset flow
- Remember me functionality

### Better Auth Configuration

```typescript
// src/lib/auth.ts
import { betterAuth } from "better-auth"
import { drizzleAdapter } from "better-auth/adapters/drizzle"
import { db } from "./db"

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "sqlite", // or "pg" for production
  }),
  emailAndPassword: {
    enabled: true,
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24, // 1 day
  },
})
```

### Authorization with Middleware

- Custom middleware for role-based access control
- Route-level authorization
- Resource-level permission checks
- Example authorization pattern:

```typescript
// src/middleware/auth.ts
import { Elysia } from "elysia"
import { auth } from "@/lib/auth"

export const requireAuth = new Elysia()
  .derive(async ({ headers }) => {
    const session = await auth.api.getSession({ headers })
    if (!session) throw new Error("Unauthorized")
    return { user: session.user, session }
  })

export const requireRole = (roles: string[]) => 
  new Elysia()
    .use(requireAuth)
    .derive(({ user }) => {
      if (!roles.includes(user.role)) {
        throw new Error("Forbidden")
      }
      return { user }
    })
```

## 🧪 Testing Strategy

### Test Structure

```
tests/
├── routes/              # API endpoint tests
│   ├── auth.test.ts
│   ├── settings.test.ts
│   ├── menu.test.ts
│   └── orders.test.ts
├── services/            # Service layer tests
│   ├── order-service.test.ts
│   └── menu-service.test.ts
└── utils/              # Test utilities
    └── test-helpers.ts
```

### Testing with Bun Test

1. **Built-in Test Runner:** Bun has a fast, built-in test runner
2. **Integration Tests:** Test full HTTP request/response with Elysia
3. **Unit Tests:** Test business logic in services
4. **Coverage Requirements:**
   - At least 1 happy path test
   - At least 1 edge case test
   - At least 1 failure case test
5. **Run tests:** `bun test`
6. **Watch mode:** `bun test --watch`

### Test Example Pattern

```typescript
import { describe, test, expect, beforeEach } from "bun:test"
import { treaty } from "@elysiajs/eden"
import { app } from "@/index"
import { db } from "@/lib/db"
import { users } from "@/schemas/users"

describe("Settings API", () => {
  const api = treaty(app)

  beforeEach(async () => {
    // Clean up database
    await db.delete(users)
  })

  test("GET /api/v1/settings returns settings for authenticated admin", async () => {
    // Create admin user
    const admin = await db.insert(users).values({
      email: "admin@test.com",
      role: "admin",
    }).returning()

    const { data, status } = await api.api.v1.settings.get({
      headers: {
        Authorization: `Bearer ${adminToken}`,
      },
    })

    expect(status).toBe(200)
    expect(data?.restaurantName).toBe("Test Restaurant")
  })
})
```

## 📝 Code Standards

### File Organization

- **Maximum 500 lines per file** - Refactor into modules if exceeded
- **One main export per file**
- **Group related functions** in service files
- **Clear file naming:** kebab-case for files (e.g., `order-service.ts`)

### TypeScript Standards

```typescript
// Use strict types
async function processOrder(orderId: number): Promise<Order> {
  // Implementation
}

// Use type aliases or interfaces for complex types
type OrderSummary = {
  orderId: number
  total: number
  itemCount: number
}

// Document complex functions with JSDoc
/**
 * Calculate order total including tax and fees
 *
 * @param subtotal - Sum of all item prices
 * @param taxRate - Tax rate as decimal (e.g., 0.10 for 10%)
 * @param deliveryFee - Optional delivery fee
 * @returns Total amount to charge customer
 */
export function calculateTotal(
  subtotal: number,
  taxRate: number,
  deliveryFee: number = 0
): number {
  return subtotal * (1 + taxRate) + deliveryFee
}
```

### Validation with Elysia

Use Elysia's built-in validation with TypeBox:

```typescript
// routes/order.ts
import { Elysia, t } from "elysia"

export const orderRoutes = new Elysia({ prefix: "/orders" })
  .post(
    "/",
    async ({ body, user }) => {
      // Handler logic
      return { success: true }
    },
    {
      body: t.Object({
        orderType: t.Union([t.Literal("delivery"), t.Literal("pickup")]),
        items: t.Array(
          t.Object({
            menuItemId: t.Number(),
            quantity: t.Number({ minimum: 1 }),
            modifiers: t.Optional(t.Array(t.Number())),
          }),
          { minItems: 1 }
        ),
        deliveryAddressId: t.Optional(t.Number()),
      }),
    }
  )
```

### Service Layer Pattern with Drizzle

```typescript
// services/order-service.ts
import { db } from "@/lib/db"
import { orders, orderItems } from "@/schemas/orders"
import { eq } from "drizzle-orm"

export class OrderService {
  /**
   * Create a new order with validation and calculations
   */
  async createOrder(userId: number, data: CreateOrderData) {
    return await db.transaction(async (tx) => {
      // Business logic here
      const [order] = await tx
        .insert(orders)
        .values({
          userId,
          orderType: data.orderType,
          status: "pending",
          // ... more fields
        })
        .returning()

      // Insert order items
      await tx.insert(orderItems).values(
        data.items.map((item) => ({
          orderId: order.id,
          menuItemId: item.menuItemId,
          quantity: item.quantity,
        }))
      )

      return order
    })
  }
}

export const orderService = new OrderService()
```

### Error Handling with Elysia

```typescript
import { Elysia } from "elysia"

export const app = new Elysia()
  .onError(({ code, error, set }) => {
    if (code === "VALIDATION") {
      set.status = 400
      return {
        success: false,
        message: "Validation failed",
        errors: error.all,
      }
    }

    if (code === "NOT_FOUND") {
      set.status = 404
      return {
        success: false,
        message: "Resource not found",
      }
    }

    // Generic error
    set.status = 500
    return {
      success: false,
      message: error.message,
    }
  })

// Custom errors
export class OrderNotModifiableError extends Error {
  constructor() {
    super("Order cannot be modified in current status")
    this.name = "OrderNotModifiableError"
  }
}
```

## 🚀 Development Workflow

### Starting Development

1. Read `PLANNING.md` (this file)
2. Check `TASK.md` for current tasks
3. Check relevant documentation in `docs/`
4. Create feature branch if using Git

### Adding New Features

1. **Database First (Drizzle):**
   - Define schema in `src/schemas/table-name.ts`
   - Generate migration: `bun run drizzle-kit generate`
   - Apply migration: `bun run drizzle-kit migrate`
   - Create seeder if needed in `src/seeds/`

2. **Build Service Layer:**
   - Create service: `src/services/feature-service.ts`
   - Implement business logic with Drizzle queries
   - Write unit tests in `tests/services/feature-service.test.ts`

3. **Add API Layer:**
   - Create route handler: `src/routes/feature.ts`
   - Add validation schema with Elysia/TypeBox
   - Register routes in `src/index.ts`
   - Create integration tests in `tests/routes/feature.test.ts`

4. **Authorization:**
   - Create middleware if needed: `src/middleware/require-role.ts`
   - Apply middleware to routes
   - Add permission checks in handlers

5. **Testing:**
   - Run tests: `bun test`
   - Watch mode: `bun test --watch`
   - Verify coverage: Happy path, edge cases, failures

6. **Documentation:**
   - Update relevant docs in `docs/`
   - Update `TASK.md`
   - Add JSDoc comments
   - OpenAPI docs auto-generated via @elysiajs/openapi

### Common Commands

```bash
# Development
bun dev                     # Start dev server with watch mode
bun run build              # Build for production (compiled binary)
bun start                   # Start production server

# Database (Drizzle)
bun run drizzle-kit generate    # Generate migrations from schema
bun run drizzle-kit migrate     # Apply migrations
bun run drizzle-kit studio      # Open Drizzle Studio (DB GUI)
bun run drizzle-kit push        # Push schema changes (dev only)

# Testing
bun test                   # Run all tests
bun test --watch           # Watch mode
bun test <file>           # Run specific test file

# Code Quality
bun run format            # Format code with Prettier
bun run lint              # Lint code (if configured)

# Production
bun run build             # Compile to standalone binary
./server                  # Run compiled binary
```

## 📦 Dependencies

### Core Dependencies

- `elysia` - Fast web framework for Bun
- `drizzle-orm` - Type-safe ORM
- `@libsql/client` - LibSQL/SQLite client (or `postgres` for PostgreSQL)
- `better-auth` - Modern authentication library
- `@elysiajs/openapi` - OpenAPI/Swagger documentation
- `@elysiajs/cors` - CORS middleware
- `@elysiajs/jwt` - JWT utilities (if needed)

### Development Dependencies

- `drizzle-kit` - Drizzle migration tools
- `bun-types` - TypeScript types for Bun
- `typescript` - TypeScript compiler
- `prettier` - Code formatter
- `@ianvs/prettier-plugin-sort-imports` - Import sorting

## 🔄 Current Project Status

### ✅ Completed Phases

**Phase 0: Project Setup** (COMPLETE)

- ElysiaJS project initialized
- Drizzle ORM configured with LibSQL/SQLite
- Better Auth integrated
- TypeScript configuration
- OpenAPI/Swagger setup
- Project structure established

### 🚧 Next Phases

**Phase 1: Authentication & Authorization** (Next)

- Better Auth setup and configuration
- User registration and login
- Session management
- Role-based authorization middleware
- Password reset flow
- User profile management

**Phase 2: Restaurant Settings**

- Single-record settings table
- Full CRUD for restaurant configuration
- Public API for restaurant info
- Order acceptance toggle
- Operating hours management

**Phase 3: Menu Management**

- Categories CRUD
- Menu items CRUD
- Modifiers and options
- Pricing management
- Availability management

**Phase 4: Shopping Cart**
**Phase 5: Order Management**
**Phase 6: Kitchen Display System**
**Phase 7: Delivery Management**
**Phase 8: Analytics & Reports**
**Phase 9: Notifications**
**Phase 10: Admin Dashboard**

## 🎨 UI/UX Considerations

### Design Principles

- **Mobile-first:** Design for small screens first
- **Accessibility:** WCAG 2.1 AA compliance
- **Performance:** Fast page loads, optimized images
- **Responsive:** Works on all device sizes
- **Clear CTAs:** Obvious action buttons

### Key User Flows

1. **Customer Ordering:**
   - Browse menu → Add to cart → Checkout → Track order
2. **Kitchen Workflow:**
   - View orders → Mark preparing → Mark ready
3. **Delivery Flow:**
   - View assignments → Navigate → Complete delivery

## 🔧 Environment Configuration

### Required Environment Variables

```env
# Application
NODE_ENV=development
PORT=3333
HOST=0.0.0.0

# Database (SQLite/LibSQL - Development)
DATABASE_URL=file:local.db
DATABASE_AUTH_TOKEN=

# Database (Turso - Production)
DATABASE_URL=libsql://your-database.turso.io
DATABASE_AUTH_TOKEN=your-turso-token

# Database (PostgreSQL - Alternative Production)
DATABASE_URL=postgresql://user:password@localhost:5432/restaurant_orders

# Better Auth
BETTER_AUTH_SECRET=<generate random 32+ character string>
BETTER_AUTH_URL=http://localhost:3333

# CORS
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173

# Email (for auth)
EMAIL_FROM=noreply@restaurant.com
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=
SMTP_PASSWORD=
```

### Generating Secrets

```bash
# Generate BETTER_AUTH_SECRET
openssl rand -base64 32

# Or with Bun
bun -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

## 📚 Additional Resources

- [ElysiaJS Documentation](https://elysiajs.com/)
- [Drizzle ORM Documentation](https://orm.drizzle.team/)
- [Better Auth Documentation](https://www.better-auth.com/)
- [Bun Documentation](https://bun.sh/docs)
- [TypeBox Validation](https://github.com/sinclairzx81/typebox)
- [Turso (Production Database)](https://turso.tech/)

## 🤝 AI Development Guidelines

When working with AI assistants on this project:

1. **Always reference this file first** at the start of conversations
2. **Check `TASK.md`** before starting new work
3. **Use the defined architecture** - don't introduce new patterns
4. **Follow the module structure** - routes, handlers, services, schemas
5. **Write tests** for all new features
6. **Document as you go** - update relevant docs
7. **Ask questions** if anything is unclear
8. **Never assume** - verify file paths and imports exist
9. **Use TypeScript strictly** - no `any` types
10. **Keep files under 500 lines** - refactor if needed
11. **Use Drizzle ORM** - type-safe queries, no raw SQL unless necessary
12. **Leverage Elysia features** - guards, plugins, typed routes
13. **Test with Bun** - use built-in test runner for speed

---

**Last Updated:** January 2025  
**Project Version:** 0.1.0 (Phase 0 Complete)  
**Framework:** ElysiaJS + Drizzle + Better Auth
