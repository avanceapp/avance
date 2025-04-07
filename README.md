# Avance

`pnpm` monorepo created with Turborepo.
Uses Typescript, Next.js, Prisma as the base stack.

- [Development workflow](docs/dev-workflow.md)

## Apps and Packages

- `org`: organizer dashboard
- `database`: a package for abstracting database interaction utilities
- `eslint-config-web`: `eslint` configurations for next based apps
- `tsconfig`: `tsconfig.json`s used throughout the monorepo

## Build

To build all apps and packages, run the following command:

```bash
pnpm run build
```

## Develop

To develop all apps and packages, run the following command:

```bash
pnpm run dev
```
