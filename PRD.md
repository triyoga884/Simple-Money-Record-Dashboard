# Product Requirements Document: Simple Money Record Dashboard

**Project Owner / Lead Developer:** Tri Yoga Febriansyah  
**Date:** June 17, 2026

## 1. Project Overview

A fast, Single-Page Application (SPA) designed to track daily expenses with minimal friction. The system allows users to quickly log monetary amounts spent throughout the day, automatically groups these expenses by date, and provides an instant visual report of daily spending habits on a unified dashboard.

## 2. Tech Stack

- **Frontend:** React (Client-Side Rendering via Vite), TypeScript, Ant Design (antd)
- **Backend:** NestJS (REST API), TypeScript
- **Database & ORM:** PostgreSQL, Prisma

## 3. UI/UX Layout (Single Page Architecture)

The application will operate entirely on one screen to provide an immediate feedback loop. Using Ant Design's Grid (`<Row>` and `<Col>`), the layout is divided into three main areas:

- **Top Section (Full Width):** Analytical Dashboard (Bar Chart).
- **Bottom Left (1/3 Width):** Data Entry Form.
- **Bottom Right (2/3 Width):** History & Management Table.

## 4. Core Features

### A. Analytical Dashboard (Main Report)

- **Component:** Ant Design Bar Chart (or lightweight wrapper).
- **Data Mapping:**
  - **X-axis:** Date (e.g., "17 Jun", "18 Jun")
  - **Y-axis:** Total Money Spent
- **Behavior:** Renders pre-calculated daily aggregated totals fetched from the backend. Updates dynamically when new records are added.

### B. Add Record Section (Data Entry)

- **Component:** Ant Design `<Form>`.
- **Fields:**
  1. `Amount` (Numeric Input) - **Required**.
  2. `Note` (Text Input) - **Optional**.
- **Behavior:** \* Allows rapid, consecutive entries.
  - The frontend only submits `amount` and `note`.
  - The backend handles the exact timestamp (`createdAt`) upon request receipt.

### C. History & Management (Table View)

- **Component:** Ant Design `<Table>`.
- **Columns:**
  - Date/Time (Formatted to local WIB time)
  - Amount
  - Note (Displays text, or `-` if empty)
  - Actions (Edit / Delete buttons)
- **Controls:**
  - **Sort:** By Date (Newest/Oldest) and Amount (Highest/Lowest).
  - **Filter:** Date Range Picker to isolate specific timeframes.

## 5. API Specifications (NestJS)

| Endpoint               | Method   | Description                                    | Payload / Query                                          |
| :--------------------- | :------- | :--------------------------------------------- | :------------------------------------------------------- |
| `/api/expenses`        | `POST`   | Creates a new expense record.                  | Body: `{ amount: number, note?: string }`                |
| `/api/expenses`        | `GET`    | Fetches individual records for the table.      | Query: `startDate`, `endDate`, `sortBy`, `order`         |
| `/api/expenses/report` | `GET`    | Fetches aggregated daily totals for the chart. | Returns: `[{ date: 'YYYY-MM-DD', totalAmount: number }]` |
| `/api/expenses/:id`    | `PUT`    | Updates a specific record.                     | Body: `{ amount?: number, note?: string }`               |
| `/api/expenses/:id`    | `DELETE` | Removes a specific record.                     | Params: `id`                                             |

_Note: Enable CORS in NestJS (`app.enableCors()`) targeting the Vite development server (usually `http://localhost:5173`) to prevent cross-origin errors._

## 6. Database Schema (Prisma)

```prisma
model Expense {
  id        String   @id @default(uuid())
  amount    Float
  note      String?
  createdAt DateTime @default(now())
}
```
