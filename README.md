# Expense Splitter

A React + TypeScript application for tracking and splitting expenses among groups.

## Quick Start

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** (v9 or higher)

### Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone https://github.com/anujgoyaleng/Expense-Splitter-Medable.git
   cd expense-splitter-challenge
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

The app will be available at `http://localhost:5173/`

## Available Commands

### Development

```bash
npm run dev
```
Start the development server with hot reload.

### Building

```bash
npm run build
```
Create an optimized production build in the `dist/` folder.

```bash
npm run preview
```
Preview the production build locally.

### Testing

```bash
npm test
```
Run all tests.

```bash
npm run test:ui
```
Run tests with an interactive UI.

```bash
npm run test:coverage
```
Generate test coverage report.

### Code Quality

```bash
npm run lint
```
Check code quality with ESLint.

## Overview

The Expense Splitter helps groups manage shared finances:
- Add and remove group members
- Record expenses and specify who paid
- Split expenses equally or with custom amounts
- View calculated balances and who owes whom
- Get settlement recommendations

## Project Structure

```
src/
├── components/
│   ├── BalanceView.tsx      # Display balances and settlements
│   ├── ExpenseForm.tsx      # Add expenses
│   ├── ExpenseList.tsx      # View expenses
│   └── PeopleManager.tsx    # Manage group members
├── context/
│   └── ExpenseContext.tsx   # State management
├── utils/
│   └── calculations.ts      # Balance calculations
├── types.ts                 # TypeScript types
├── App.tsx                  # Main component
├── main.tsx                 # Entry point
└── index.css                # Global styles
```

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Vitest** - Testing framework
- **ESLint** - Code linting





## Screenshots

See the `screenshots/` folder for application features.
