# ArabGameList Client Architecture

Starter structure built for team collaboration with Next.js 16 (App Router), Tailwind CSS v4, shadcn/ui, Redux Toolkit + redux-persist, and Zod.

## Folder Map

- `app/` — App Router routes, global layout (`layout.tsx`), `loading.tsx`, `not-found.tsx`, and `(auth)/` routes (`/signin`, `/signup`, plus `/login` & `/register` redirects).
- `components/ui/` — shadcn/ui primitives (`Button`, `Card`, `Input`, `Label`, `Badge`, `Separator`, `Skeleton`).
- `components/animation/` — Lightweight entrance animations (`FadeIn`).
- `components/molecules/` — Composite UI blocks (`GameCard`, `FormField`, `ThemeToggle`).
- `components/organisms/` — Page sections & chrome (`Navbar`, `Footer`, `GameCatalog`).
- `hooks/` — Typed Redux hooks (`use-redux.ts`) and theme persistence (`use-theme.ts`).
- `lib/` — Core utilities (`cn` in `lib/utils.ts`).
- `providers/` — Client providers (`AppProvider` wrapping Redux & `PersistGate`).
- `store/` — Redux store (`store/index.ts`), SSR-safe storage (`store/storage.ts`), and slices (`authSlice.ts`, `gamesSlice.ts`).
- `types/` — Shared TypeScript interfaces (`Game`, `GameStatus`, `User`, `AuthState`).
- `utils/` — Display formatters and constants (`formatters.ts`).
- `validations/` — Zod schemas and field-error extraction (`validations/auth.ts`).

## Connecting Backend APIs

1. Replace the synchronous `signInSuccess` / `signUpSuccess` dispatches in `signin-form.tsx` and `signup-form.tsx` with async thunks (`createAsyncThunk`) pointing to your backend endpoints.
2. Load initial catalog items from the `server/` API instead of `initialGames` in `store/slices/gamesSlice.ts`.
3. Add more shadcn/ui primitives anytime using `npx shadcn@latest add <component>` (configured in `components.json`).
