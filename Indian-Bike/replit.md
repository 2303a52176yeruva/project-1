# Indian Bike Advisor

## Overview

Indian Bike Advisor is a premium motorcycle recommendation platform designed for the Indian market. The application combines AI-powered recommendations with an immersive, cinematic user experience featuring 3D scroll-reveal animations. Users complete a multi-step advisor questionnaire (riding posture, engine CC range, budget) and receive personalized bike recommendations with AI-generated reasoning explaining why each bike suits their needs.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript, using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state and caching
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom dark theme (neon accents, saffron orange primary, cyan secondary)
- **Animations**: Framer Motion for scroll-based 3D reveal effects and page transitions
- **Typography**: Custom font stack (Orbitron for display, Rajdhani for tech elements, Inter for body text)

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **API Pattern**: RESTful endpoints defined in shared route contracts (`shared/routes.ts`)
- **Build System**: Custom build script using esbuild for server and Vite for client

### Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema**: Defined in `shared/schema.ts` with Zod validation via drizzle-zod
- **Migrations**: Drizzle Kit for database schema management (`db:push` command)
- **Storage Pattern**: Repository pattern implementation in `server/storage.ts`

### AI Integration
- **Provider**: OpenAI API via Replit AI Integrations
- **Use Cases**: 
  - Bike recommendation reasoning (explains why bikes match user preferences)
  - Chat functionality (conversation persistence with database)
  - Image generation capabilities
- **Implementation**: Modular integration structure in `server/replit_integrations/`

### Key Design Decisions

1. **Shared Type System**: API contracts and database schemas are defined in the `shared/` directory, ensuring type safety across client and server boundaries.

2. **Component Architecture**: Uses a hybrid approach with shadcn/ui providing base components and custom components (like `ScrollReveal`) for specialized animations.

3. **Recommendation Flow**: Multi-step wizard pattern where:
   - User selects riding posture
   - User defines CC range via slider
   - User sets budget
   - Server filters bikes by hard constraints (CC, price)
   - AI layer provides reasoning and final recommendations

4. **Session-Based Result Passing**: Recommendation results are stored in sessionStorage to pass between the advisor and results pages, avoiding URL parameter complexity.

## External Dependencies

### Database
- **PostgreSQL**: Primary database, connection via `DATABASE_URL` environment variable
- **connect-pg-simple**: Session storage for Express sessions

### AI Services
- **OpenAI API**: Accessed through Replit AI Integrations
  - Environment variables: `AI_INTEGRATIONS_OPENAI_API_KEY`, `AI_INTEGRATIONS_OPENAI_BASE_URL`
  - Models used: GPT for text, gpt-image-1 for image generation

### Third-Party Libraries
- **Batch Processing**: `p-limit` and `p-retry` for rate-limited API calls with exponential backoff
- **UI Primitives**: Full Radix UI component suite (dialogs, popovers, accordions, etc.)
- **Date Handling**: date-fns for date formatting
- **Validation**: Zod for runtime type validation throughout the stack

### Replit-Specific
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **@replit/vite-plugin-cartographer**: Development tooling (dev only)
- **@replit/vite-plugin-dev-banner**: Development banner (dev only)