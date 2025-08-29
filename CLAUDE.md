# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- **Development**: `npm run dev` - Starts the development server at http://localhost:3000
- **Build**: `npm run build` - Creates production build
- **Production**: `npm start` - Runs production server
- **Lint**: `npm run lint` - Runs ESLint with Next.js config

## Architecture

This is a Next.js 15 calculator app using the App Router with TypeScript and Tailwind CSS.

### Core Structure

- **State Management**: Custom React hook pattern with `useCalculator` hook centralizing all calculator logic
- **Type Safety**: Strict TypeScript with centralized types in `app/types/calculator.ts`
- **Component Architecture**: Modular component structure with separation of concerns:
  - `Calculator` - Main container component
  - `CalculatorDisplay` - Shows current value and operation state
  - `CalculatorButton` - Individual button with type-based styling
  - UI components in `app/components/ui/` for reusable elements

### Key Files

- `app/hooks/useCalculator.ts` - Central calculator state and logic
- `app/types/calculator.ts` - TypeScript interfaces for calculator state and actions
- `app/utils/calculations.ts` - Pure calculation functions and display formatting
- `app/components/Calculator/` - Calculator-specific components with barrel exports

### State Flow

Calculator state flows through a single hook that manages:
- Display value
- Previous value for operations  
- Current operator (+, -, ×, ÷)
- Waiting state for new value input

The hook exposes both state and action functions, following a reducer-like pattern for predictable state updates.

### Styling

Uses Tailwind CSS with component-scoped classes. Button types (`number`, `operator`, `equals`, etc.) determine styling variants in the `CalculatorButton` component.