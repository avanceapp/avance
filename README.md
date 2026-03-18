# Avance - Sports Event Management Platform

Welcome to Avance! We're building a modern platform that makes organizing and managing sports events a breeze. Whether you're planning a local 5K run, a charity cycling event, or a golf tournament, Avance has got you covered.

## What is Avance?

Avance is an all-in-one event management platform specifically designed for sports events. We help organizers create, manage, and promote their events while providing participants with a seamless registration and participation experience.

Currently supporting:
- 🚴 Cycling events (with elevation tracking and distance metrics)
- 🏃 Running events (various surfaces and distances)
- ⛳ Golf tournaments (with hole and par tracking)

## Getting Started

### Prerequisites

Before you begin, make sure you have these installed:
- Node.js (v14 or higher)
- pnpm (we use v9.2.0)
- A Supabase account for the database

### Installation

1. Clone the repository:
```bash
git clone https://github.com/avanceapp/avance.git
cd avance
```

2. Install dependencies:
```bash
pnpm install
```

3. Set up your environment variables:
```bash
cp .env.example .env.local
```

Then fill in your credentials:
- Database URL from Supabase
- Clerk authentication keys
- Webhook secrets

4. Set up the database:
```bash
cd packages/database
pnpm db:push  # Push the schema to your database
pnpm db:migrate  # Run any pending migrations
```

5. Start the development server:
```bash
pnpm dev
```

Your app should now be running at `http://localhost:3002`!

## Project Structure

We use a monorepo structure to keep things organized:

```
avance/
├── apps/
│   └── org/          # The main organizer dashboard application
├── packages/
│   ├── database/     # Database schemas and connections
│   ├── eslint-config/  # Shared linting rules
│   └── tsconfig/     # TypeScript configurations
└── docs/             # Documentation
```

## Available Scripts

In the root directory, you can run:

- `pnpm dev` - Start all apps in development mode
- `pnpm build` - Build all apps for production
- `pnpm lint` - Check for linting issues
- `pnpm format` - Auto-format code with Prettier

For database operations (in `packages/database`):

- `pnpm db:studio` - Open a visual database editor
- `pnpm db:push` - Push schema changes to database
- `pnpm db:migrate` - Run database migrations

## Features

### For Event Organizers
- **Dashboard** - Get a bird's-eye view of all your events
- **Event Creation** - Simple forms to create new events with all the details
- **Multi-language Support** - Currently available in English and French
- **Organization Management** - Manage team members and permissions
- **Real-time Updates** - See registrations and updates as they happen

### For Participants (Coming Soon)
- Event discovery and search
- Easy registration process
- Event details and maps
- Results and leaderboards

## Tech Stack

We've chosen modern, reliable technologies:

- **Frontend**: Next.js 14 with React 18
- **Styling**: Tailwind CSS for beautiful, responsive designs
- **Database**: PostgreSQL via Supabase with Drizzle ORM
- **Authentication**: Clerk for secure, hassle-free auth
- **Language**: TypeScript for type safety
- **Monorepo**: Turborepo for efficient builds

## Contributing

We'd love your help making Avance even better! Here's how you can contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Run tests and linting (`pnpm lint`)
5. Commit your changes using conventional commits
6. Push to your branch
7. Open a Pull Request

Please make sure to update tests as appropriate and follow our code style guidelines.

## Development Tips

- We use React Hook Form with Zod for form validation - check out existing forms for examples
- All UI components are in `/apps/org/components/ui/` - reuse them when possible
- For database changes, always create a migration
- Keep components small and focused
- Write meaningful commit messages

## Environment Variables

You'll need to set these up in your `.env.local`:

```env
# Database
DATABASE_URL=your_supabase_url_here

# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_key_here
CLERK_SECRET_KEY=your_secret_here
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up

# Webhooks
WEBHOOK_SECRET=your_webhook_secret_here
```

## Troubleshooting

### Database connection issues
- Make sure your DATABASE_URL is correct
- Check that your Supabase project is active
- Verify connection pooling settings

### Build errors
- Clear your `.next` folder and try again
- Run `pnpm install` to ensure all dependencies are installed
- Check that all environment variables are set

### Development server won't start
- Make sure port 3002 is available
- Try `pnpm install` and then `pnpm dev` again

## Roadmap

Here's what we're working on:

- [ ] Participant registration system
- [ ] Payment processing
- [ ] Email notifications
- [ ] Advanced event scheduling
- [ ] Mobile app
- [ ] Event analytics dashboard
- [ ] Social features for participants

## Support

Having issues or questions? 
- Check our [documentation](./docs/)
- Open an issue on GitHub
- Contact the maintainers

## Acknowledgments

Built with love by the Avance team. Special thanks to all our contributors and the amazing open-source community!

---

Happy organizing! 🎉