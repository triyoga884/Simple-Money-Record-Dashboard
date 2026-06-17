# Simple Money Record Dashboard

## Project Overview

A fast, Single-Page Application (SPA) designed to track daily expenses with minimal friction. The system allows users to quickly log monetary amounts spent throughout the day, automatically groups these expenses by date, and provides an instant visual report of daily spending habits on a unified dashboard.

## Tech Stack

- **Frontend:** React (Client-Side Rendering via Vite), TypeScript, Ant Design (antd)
- **Backend:** NestJS (REST API), TypeScript
- **Database & ORM:** PostgreSQL, Prisma

## How to Clone and Run the Project

### Prerequisites

- Node.js (v20 or later)
- npm (v10 or later)
- PostgreSQL (v15 or later)

### Steps to Clone and Run

1. **Clone the Repository**

```bash

git clone https://github.com/yourusername/simple-money-record-dashboard.git
cd simple-money-record-dashboard

```

2. **Install Dependencies**

```bash

npm install

```

3. **Set Up Environment Variables**

Create a `.env` file in the root directory and add the following variables:

```env

DATABASE_URL=postgresql://username:password@localhost:5432/moneyrecord

```

Replace `username`, `password`, and `moneyrecord` with your PostgreSQL credentials.

4. **Run Database Migrations**

```bash

npx prisma migrate dev --name init

```

5. **Start the Development Server**

```bash

npm run dev

```

This will start the frontend and backend servers. The frontend will be available at `http://localhost:5173` and the backend at `http://localhost:3000`.

## Project Structure

- `src/` - Contains the frontend code
- `backend/` - Contains the backend code
- `prisma/` - Contains the database schema and migrations

## License

This project is licensed under the MIT License.