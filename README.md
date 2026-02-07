# FlowBoard

AI-assisted collaborative visual boards for teams to organize ideas, research, data, and workflows as connected flowchart nodes.

## Tech Stack

- React 19 + TypeScript
- Vite 5
- React Router 6
- Tailwind CSS v3 with CSS custom properties
- Shadcn/ui (Radix UI primitives)
- TanStack React Query
- React Hook Form + Zod
- Sonner (toasts)
- Recharts

## Setup

```bash
npm install
npm run build
```

> **Note:** Ensure devDependencies are installed. If `npm run build` fails with "vite: not found", run `NODE_ENV=development npm install` first.

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Production build
- `npm run preview` - Preview production build
- `npm run typecheck` - Run TypeScript check
- `npm run lint` - Run ESLint

## Key Pages

- `/` - Landing page
- `/auth/login`, `/auth/signup` - Authentication
- `/dashboard` - Dashboard overview
- `/dashboard/projects` - Projects grid
- `/board/:boardId` - Visual canvas
- `/templates` - Template catalog
- `/import-export` - Import/Export
- `/settings` - User and org settings
- `/about` - Help and documentation

## Design System

Colors follow the FlowBoard UI Guide:
- Primary: #0B63FF (FlowBoard Blue)
- Success: #17B978
- Warning: #FFB020
- Error: #E02424
