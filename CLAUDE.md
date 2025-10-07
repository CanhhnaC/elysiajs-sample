### � Project Awareness & Context

- **Always read `PLANNING.md`** at the start of a new conversation to understand the project's architecture, goals, style, and constraints.
- **Check `TASK.md`** before starting a new task. If the task isn't listed, add it with a brief description and today's date.
- **Use consistent naming conventions, file structure, and architecture patterns** as described in `PLANNING.md`.
### 🔄 Project Awareness & Context

- **Always read `PLANNING.md`** at the start of a new conversation to understand the project's architecture, goals, style, and constraints.
- **Check `TASK.md`** before starting a new task. If the task isn't listed, add it with a brief description and today's date.
- **Use consistent naming conventions, file structure, and architecture patterns** as described in `PLANNING.md`.
- **Use Bun** for package management and running commands in this ElysiaJS project.🔄 Project Awareness & Context
- **Always read `PLANNING.md`** at the start of a new conversation to understand the project's architecture, goals, style, and constraints.
- **Check `TASK.md`** before starting a new task. If the task isn’t listed, add it with a brief description and today's date.
- **Use consistent naming conventions, file structure, and architecture patterns** as described in `PLANNING.md`.
- **Use venv_linux** (the virtual environment) whenever executing Python commands, including for unit tests.

### 🧱 Code Structure & Modularity

- **Never create a file longer than 500 lines of code.** If a file approaches this limit, refactor by splitting it into modules or helper files.
- **Organize code into clearly separated modules**, grouped by feature or responsibility.
  For ElysiaJS this follows the project structure:
  - `src/routes/` - Route definitions and handlers
  - `src/handlers/` - HTTP request handlers
  - `src/services/` - Business logic and services
  - `src/schemas/` - Drizzle schemas and validation
  - `src/middleware/` - Custom middleware
  - `src/lib/` - Shared utilities (auth, db, openapi)
  - `src/index.ts` - Main application entry
- **Use clear, consistent imports** (prefer using path aliases like `@/lib`, `@/services`, etc.).
- **Use the `.env` file** for environment variables.

### Module Resolution

This project uses TypeScript path aliases defined in `tsconfig.json`:

- `@/*` → `./src/*`
- `@/schemas/*` → `./src/schemas/*`
- `@/services/*` → `./src/services/*`
- `@/handlers/*` → `./src/handlers/*`
- `@/middleware/*` → `./src/middleware/*`
- `@/lib/*` → `./src/lib/*`
- `@/routes/*` → `./src/routes/*`

Always use these aliases when importing application modules.

### 🧪 Testing & Reliability

- **Always create Bun tests for new features** (routes, handlers, services, etc).
- **After updating any logic**, check whether existing unit tests need to be updated. If so, do it.
- **Tests should live in a `/tests` folder** organized by feature or domain.
  - Include at least:
    - 1 test for expected use
    - 1 edge case
    - 1 failure case
  - Run tests with: `bun test`
  - Watch mode: `bun test --watch`

### ✅ Task Completion

- **Mark completed tasks in `TASK.md`** immediately after finishing them.
- Add new sub-tasks or TODOs discovered during development to `TASK.md` under a “Discovered During Work” section.

### 📎 Style & Conventions

- **Use TypeScript** as the primary language.
- **Follow the ElysiaJS conventions**, use strict TypeScript types, and format with Prettier.
- **Use TypeBox validators** for request data validation (built into Elysia with `t.Object()`, `t.String()`, etc.).
- Use **Drizzle ORM** for database operations (type-safe queries).
- Use **Better Auth** for authentication and session management.
- Write **JSDoc comments for complex functions** using this style:
  ```typescript
  /**
   * Brief summary of the function
   *
   * @param param1 - Description of parameter
   * @returns Description of return value
   */
  export async function example(param1: string): Promise<void> {
    // Implementation
  }
  ```

### 📚 Documentation & Explainability

- **Update `README.md`** when new features are added, dependencies change, or setup steps are modified.
- **Comment non-obvious code** and ensure everything is understandable to a mid-level developer.
- When writing complex logic, **add an inline `# Reason:` comment** explaining the why, not just the what.

### 🧠 AI Behavior Rules

- **Never assume missing context. Ask questions if uncertain.**
- **Never hallucinate libraries or functions** – only use known, verified packages compatible with ElysiaJS and Bun.
- **Always confirm file paths and module names** exist before referencing them in code or tests.
- **Never delete or overwrite existing code** unless explicitly instructed to or if part of a task from `TASK.md`.
- **Use ElysiaJS best practices** – leverage Elysia's type safety, plugins, and guard system.
- **Use Drizzle ORM patterns** – type-safe queries with proper schema definitions.
- **Use Better Auth** for authentication – follow Better Auth conventions for session management.
