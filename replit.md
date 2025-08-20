# Overview

This is a modern full-stack web application built for showcasing Apple Vision Pro. The project features an immersive marketing website with smooth animations, interactive sections, and a comprehensive user experience that highlights the product's capabilities. The application is structured as a single-page application with multiple sections including hero content, feature overviews, customer testimonials, technical specifications, pricing, and an immersive gallery.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built using React with TypeScript and leverages a modern component-based architecture. The application uses Vite as the build tool for fast development and optimized production builds. Key architectural decisions include:

- **Component Structure**: The application follows a modular component structure with sections organized under `components/sections/` and reusable UI components in `components/ui/`
- **Styling**: Uses Tailwind CSS for utility-first styling with custom CSS variables for theming, implementing a glass morphism design system
- **Animation Framework**: Integrates Framer Motion for smooth animations and transitions, along with GSAP for advanced animations and Lenis for smooth scrolling
- **State Management**: Uses React Query (TanStack Query) for server state management and built-in React state for local component state
- **Routing**: Implements client-side routing using Wouter for lightweight navigation

## Backend Architecture
The backend follows a Express.js REST API pattern with TypeScript support:

- **Server Framework**: Express.js with TypeScript for type safety and modern JavaScript features
- **Development Setup**: Uses tsx for development with hot reloading and esbuild for production builds
- **Middleware**: Implements request logging, JSON parsing, and error handling middleware
- **Route Organization**: Modular route structure with separation of concerns between routing logic and storage layer

## Data Storage
The application is configured for PostgreSQL with Drizzle ORM:

- **Database**: PostgreSQL configured through Neon serverless database connection
- **ORM**: Drizzle ORM for type-safe database operations with schema-first approach
- **Schema Management**: Centralized schema definitions in `shared/schema.ts` with automatic type generation
- **Migration System**: Drizzle Kit for database migrations and schema management
- **Development Storage**: In-memory storage implementation for development and testing

## UI Component System
Built on shadcn/ui component library with Radix UI primitives:

- **Design System**: Consistent component variants using class-variance-authority
- **Accessibility**: Built-in accessibility features through Radix UI primitives
- **Theming**: CSS custom properties for dynamic theming support
- **Component Variants**: Standardized component API with size and variant props

# External Dependencies

## Core Framework Dependencies
- **React 18**: Frontend framework with modern hooks and concurrent features
- **Express.js**: Backend web framework for Node.js
- **TypeScript**: Type safety across the entire application stack
- **Vite**: Build tool and development server with fast HMR

## Database and ORM
- **@neondatabase/serverless**: Serverless PostgreSQL database connection
- **drizzle-orm**: Type-safe SQL ORM with PostgreSQL dialect
- **drizzle-kit**: Database migration and introspection tools

## UI and Styling
- **Tailwind CSS**: Utility-first CSS framework
- **shadcn/ui**: Component library built on Radix UI primitives
- **@radix-ui/***: Accessible component primitives for complex UI elements
- **Framer Motion**: Animation library for React components
- **class-variance-authority**: Component variant management

## Animation and Interactions
- **@gsap/react**: Advanced animation library integration
- **@studio-freight/lenis**: Smooth scrolling library
- **@react-spring/web**: Spring-physics based animations

## Development Tools
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **@replit/vite-plugin-cartographer**: Development tooling for Replit environment
- **PostCSS**: CSS processing with Tailwind CSS integration

## State Management and Data Fetching
- **@tanstack/react-query**: Server state management and caching
- **wouter**: Lightweight client-side routing
- **react-hook-form**: Form state management with validation
- **@hookform/resolvers**: Form validation resolvers

## Validation and Utilities
- **zod**: Runtime type validation and schema validation
- **drizzle-zod**: Integration between Drizzle ORM and Zod for schema validation
- **clsx**: Conditional className utility
- **tailwind-merge**: Tailwind class merging utility