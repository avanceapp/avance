# CLAUDE.md - Avance Project Context

## Project Overview
Avance is a sports event management platform built as a Turborepo monorepo. It enables organizers to create and manage sporting events (cycling, golfing, running) with a comprehensive dashboard and visitor-facing interface.

## Tech Stack
- **Monorepo**: Turborepo v2.x with pnpm workspaces
- **Frontend**: Next.js 14.0.4 (App Router) with TypeScript 5.8.2
- **Styling**: Tailwind CSS 3.3.1 with Radix UI components
- **Authentication**: Clerk (with webhook integration for user/organization management)
- **Database**: Drizzle ORM with SQLite (Turso Cloud)
- **Internationalization**: next-intl with English and French support
- **Forms**: React Hook Form with Zod validation
- **Package Manager**: pnpm 9.2.0
- **Code Quality**: ESLint, Prettier, commitizen

## Project Structure
```
avance/
├── apps/
│   └── org/                 # Organizer dashboard app (port 3002)
│       ├── app/
│       │   └── [locale]/     # i18n routing
│       │       ├── (auth)/   # Auth pages (sign-in, sign-up, create-organization)
│       │       ├── (organizer)/ # Dashboard, event creation
│       │       ├── (visitor)/   # Public facing pages
│       │       └── webhook/    # Clerk webhook endpoints
│       ├── components/      # Shared components
│       ├── config/         # Site and i18n configuration
│       └── hooks/          # Custom React hooks
├── packages/
│   ├── database/           # Database layer with Drizzle ORM
│   │   ├── schema/        # Table schemas (events, organizers, users)
│   │   └── drizzle/       # Migration files
│   ├── eslint-config/     # Shared ESLint configurations
│   └── tsconfig/          # Shared TypeScript configurations
└── docs/                   # Development documentation
```

## Key Commands
### Development
```bash
pnpm install              # Install dependencies
pnpm dev                  # Run all apps in parallel
pnpm build               # Build all apps
pnpm lint                # Lint all apps
pnpm format              # Format with Prettier
pnpm manypkg:fix         # Fix package.json inconsistencies
```

### Database Commands (from packages/database)
```bash
pnpm db:generate         # Generate Drizzle migrations
pnpm db:migrate          # Run migrations
pnpm db:push            # Push schema to Turso database
pnpm db:studio          # Open Drizzle Studio
```

### Real-time Features
```bash
# Access live event tracking (with dev server running)
# Organizer view: http://localhost:3002/events/1/live?role=organizer
# Participant view: http://localhost:3002/events/1/live?role=participant
```

## Database Schema
The database uses a polymorphic pattern for different event types:
- **Core tables**: events, organizers, users
- **Event type tables**: cycling_events, golfing_events, running_events
- Each event type extends the base event with specific fields

## Authentication Flow
1. Clerk handles user authentication (sign-up, sign-in)
2. Webhooks sync user/organization data with local database
3. Organization membership is managed via Clerk webhooks
4. RedirectToSignIn component handles auth redirects

## Internationalization
- Supported locales: English (en), French (fr)
- Messages stored in `/apps/org/messages/`
- Locale detection via middleware
- URL structure: `/[locale]/...`

## Environment Variables
Required environment variables:
- `DATABASE_URL`: Turso database URL (libsql://...)
- `DATABASE_AUTH_TOKEN`: Turso authentication token
- `NEXT_PUBLIC_CLERK_*`: Clerk authentication keys
- `CLERK_SECRET_KEY`: Clerk backend secret
- `WEBHOOK_SECRET`: Clerk webhook verification

## UI Components
- Uses Radix UI primitives with custom styling
- Components located in `/apps/org/components/ui/`
- Tailwind CSS with custom animations
- Dark mode support via CSS variables

## Forms and Validation
- React Hook Form for form management
- Zod schemas for validation
- Example: Event creation form at `/apps/org/app/[locale]/(organizer)/event/create/form.tsx`

## Development Guidelines
1. **Type Safety**: Use TypeScript strictly, avoid `any` types
2. **Component Structure**: Keep components modular and reusable
3. **Database Operations**: Use Drizzle ORM, avoid raw SQL
4. **Styling**: Use Tailwind classes, avoid inline styles
5. **i18n**: All user-facing text should use translation keys
6. **Forms**: Use React Hook Form with Zod validation
7. **Error Handling**: Implement proper error boundaries
8. **Code Style**: Follow ESLint rules, use Prettier formatting
9. **Documentation**: Keep README.md updated when adding new features or changing setup steps

## Testing Strategy
- Unit tests for utility functions and hooks
- Integration tests for API routes and webhooks
- E2E tests for critical user flows
- Run tests before committing

## Current Implementation Status
- ✅ Authentication system with Clerk
- ✅ Basic event creation form
- ✅ Database schema with Drizzle (Turso/SQLite)
- ✅ Real-time event tracking system
- ✅ Live participant position updates
- ✅ Server-Sent Events for real-time updates
- ✅ Geolocation tracking for participants
- ✅ Internationalization setup
- ✅ Dashboard structure
- 🚧 Event management features
- 🚧 Visitor-facing pages
- 📋 Payment integration
- 📋 Email notifications
- 📋 Advanced event features

## Key Files to Review
- `/apps/org/middleware.ts` - Auth and i18n middleware
- `/packages/database/schema/` - Database models
- `/apps/org/app/[locale]/(organizer)/event/create/form.tsx` - Form patterns
- `/apps/org/app/[locale]/webhook/` - Webhook handling
- `/apps/org/components/ui/` - UI component library

## Common Tasks
### Adding a New Event Type
1. Add schema in `/packages/database/schema/events.ts`
2. Generate migration: `pnpm db:generate`
3. Run migration: `pnpm db:migrate`
4. Update form validation in event creation
5. Add type-specific UI components

### Adding a New Translation
1. Add keys to `/apps/org/messages/en.json`
2. Add translations to `/apps/org/messages/fr.json`
3. Use via `useTranslations` hook

### Creating a New UI Component
1. Create component in `/apps/org/components/ui/`
2. Use Radix UI primitives when applicable
3. Apply Tailwind classes for styling
4. Export from index if needed

## Performance Considerations
- Use dynamic imports for heavy components
- Implement proper image optimization
- Cache API responses where appropriate
- Use React.memo for expensive renders
- Implement virtual scrolling for long lists

## Security Best Practices
- Validate all user inputs with Zod
- Use Clerk webhooks for secure data sync
- Implement RBAC for organization features
- Sanitize database queries with Drizzle
- Keep environment variables secure
- Validate webhook signatures

## Deployment Notes
- Ensure all environment variables are set
- Run database migrations before deployment
- Build process validates TypeScript
- Use Vercel or similar for deployment
- Configure Clerk production keys

## Future Enhancements
- Advanced event scheduling
- Payment processing integration
- Email notification system
- Mobile app development
- Analytics dashboard
- Social features for participants
- Event recommendation engine
- Advanced search and filtering

## Support Resources
- Turborepo: https://turbo.build/repo/docs
- Next.js: https://nextjs.org/docs
- Clerk: https://clerk.com/docs
- Drizzle: https://orm.drizzle.team/docs
- Radix UI: https://www.radix-ui.com/
- Tailwind CSS: https://tailwindcss.com/docs