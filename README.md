# Burger Review Platform

A modern, single-page application for reviewing and discovering the best burger restaurants. Built with React, TypeScript, and Redux, featuring a clean architecture with separation of concerns.

## Tech Stack

### Core

- **React 18.3** - UI library
- **TypeScript** - Type safety and developer experience
- **Vite** - Fast build tool and dev server
- **React Router** - Client-side routing

### State Management

- **Redux Toolkit** - Global state management
- **React Hooks** - Local component state

### Styling

- **CSS Modules** - Component-scoped styling
- **CSS Variables** - Consistent theming

### Testing

- **Vitest** - Unit testing framework
- **React Testing Library** - Component testing

### Code Quality

- **ESLint** - Code linting with strict TypeScript rules
- **Husky** - Git hooks for pre-commit checks
- **TypeScript Strict Mode** - Maximum type safety

### Data Persistence

- **localStorage** - Client-side data storage
- **Mock Data** - Demo burger and restaurant data

## Architecture

The application follows clean architecture principles with clear separation of concerns and high reusability.

### Component Structure

```
src/
├── pages/                    # Route-based pages
│   ├── Login/
│   │   ├── Login.tsx        # Login page component
│   │   ├── Login.module.css
│   │   ├── Login.test.tsx
│   │   └── hooks/           # Page-specific hooks
│   │       └── useLogin.ts
│   ├── BurgersList/
│   │   ├── BurgersList.tsx
│   │   ├── BurgersList.module.css
│   │   ├── BurgersList.test.tsx
│   │   ├── components/      # Page-specific components
│   │   │   └── BurgerCard/
│   │   └── hooks/
│   │       └── useBurgers.ts
│   └── BurgerDetail/
│       ├── BurgerDetail.tsx
│       ├── BurgerDetail.module.css
│       ├── BurgerDetail.test.tsx
│       ├── components/
│       │   ├── ReviewForm/
│       │   └── Rating/
│       └── hooks/
│           ├── useBurgerDetail.ts
│           ├── useBurgerReviews.ts
│           └── useReviewForm.ts
│
├── components/              # Shared components
│   ├── Navbar/
│   │   ├── Navbar.tsx
│   │   ├── Navbar.module.css
│   │   └── Navbar.test.tsx
│   ├── ReviewsList/
│   ├── Loading/
│   └── Error/
│
├── ui/                      # Reusable UI components
│   ├── Button/
│   │   ├── Button.tsx
│   │   ├── Button.module.css
│   │   └── Button.test.tsx
│   ├── Card/
│   ├── Input/
│   └── Select/
│
├── hooks/                   # Shared custom hooks
│   ├── useAuth.ts          # Authentication logic
│   ├── useAuth.test.tsx
│   ├── useFetch.ts         # Generic data fetching
│   ├── useMutation.ts      # Generic mutations
│   └── useInfiniteScroll.ts
│
├── services/               # Data access layer
│   ├── authService.ts      # Authentication logic
│   ├── burgersService.ts   # Burgers data access
│   └── reviewsService.ts   # Reviews localStorage access
│
├── store/                  # Redux state management
│   ├── index.ts           # Store configuration
│   ├── hooks.ts           # Typed Redux hooks
│   └── authSlice.ts       # Authentication slice
│
├── types/                 # TypeScript definitions
│   └── index.ts          # Shared types and interfaces
│
├── utils/                # Utility functions
│   ├── generateId.ts
│   └── formatters.ts
│
└── data/                 # Static/mock data
    └── mockBurgers.ts
```

## Setup & Installation

### Prerequisites

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0 or **yarn** >= 1.22.0
- **Git** for version control

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/andreidragos88/burgers-app.git
   cd burger-review-app
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start development server**

   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   ```
   Navigate to http://localhost:3000
   ```
