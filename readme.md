# AI Education Masterclass Landing Page

## Overview

This is a high-converting React-based landing page for CampusForWisdom's AI software development masterclass. Built with extensive FOMO marketing psychology targeting Indian professionals, featuring live registration tracking, social proof elements, and designed for maximum conversion from paid ads. The session teaches how to build AI software solutions and earn ₹10+ lakh monthly without coding.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React with TypeScript**: Modern React application using functional components and hooks
- **Vite Build System**: Fast development server and optimized production builds
- **Wouter Router**: Lightweight client-side routing for single-page navigation
- **Tailwind CSS + shadcn/ui**: Utility-first styling with pre-built component library
- **TanStack Query**: Server state management for API calls and caching
- **React Hook Form + Zod**: Form handling with schema validation

### Backend Architecture
- **Express.js Server**: RESTful API server handling registration and payment endpoints
- **TypeScript**: Type-safe server-side development
- **In-Memory Storage**: Simple storage implementation with sample data seeding
- **Session-based Architecture**: Request logging and error handling middleware

### Database Design
- **Drizzle ORM**: Type-safe database operations with PostgreSQL dialect
- **Two Main Tables**:
  - `users`: Basic user authentication (id, username, password)
  - `registrations`: Course registrations with payment tracking (name, email, phone, profession, payment status)
- **Schema Validation**: Zod schemas for runtime type checking and API validation

### Registration Processing
- **Simple Registration**: Direct registration without payment gateway (to be added later per user request)
- **Registration Tracking**: Live counter showing registrations with social proof elements
- **FOMO Elements**: Urgent messaging about limited seats and closing registration

### UI/UX Features
- **Responsive Design**: Mobile-first approach with sticky CTA elements
- **Real-time Counters**: Live enrollment tracking with automatic refresh intervals
- **Social Proof Elements**: Recent registration activity and enrollment statistics
- **Progressive Enhancement**: Graceful degradation when Stripe keys are missing

## External Dependencies

### Payment Services
- **Stripe**: Payment processing platform for handling course payments
  - Requires `STRIPE_SECRET_KEY` and `VITE_STRIPE_PUBLIC_KEY` environment variables
  - Supports payment intents and confirmation workflows

### Database
- **PostgreSQL**: Primary database using Neon serverless PostgreSQL
  - Configured via `DATABASE_URL` environment variable
  - Drizzle migrations managed in `./migrations` directory

### Development Tools
- **Replit Integration**: Development environment optimizations
  - Vite plugins for runtime error handling and code mapping
  - Cartographer integration for enhanced debugging

### UI Component Libraries
- **Radix UI**: Headless component primitives for accessibility and behavior
- **Lucide React**: Icon library for consistent iconography
- **Class Variance Authority**: Utility for component variant management

### Build and Development
- **ESBuild**: Fast JavaScript bundler for production builds
- **TypeScript**: Static type checking across client, server, and shared code
- **PostCSS**: CSS processing with Tailwind CSS compilation
