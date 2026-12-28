# Backend — Supabase

## Project
- Project: `sanad-production`
- Ref: `voycatpfracgavakboul`
- Status: `ACTIVE_HEALTHY`
- URL: `https://voycatpfracgavakboul.supabase.co`
- Client key: publishable browser key only; no service-role key is committed.

## Implemented
- Email/password sign-up and sign-in through Supabase Auth.
- Persistent browser session with auto refresh.
- Profiles, circles, members, daily portions, completions, reminders.
- RLS enabled on every public table.
- RPCs for authenticated circle creation and invite-code joining.
- Realtime publication for circle members, completions and daily portions.
- Frontend sync for profile, circle, members, portion and completion state.
- Realtime subscription is attached to the active circle and disposed when the user leaves or changes circle.
- Sign-up redirects back to the current GitHub Pages path after email confirmation.

## Security checklist
- [x] No service-role secret in frontend or repository.
- [x] RLS enabled on all public tables.
- [x] Self-only completion and reminder writes.
- [x] Circle reads restricted to members/owners.
- [x] RPCs revoked from `anon`; authenticated access is intentional.
- [ ] Password reset and email templates need product configuration.
- [ ] Rate limits and abuse monitoring need production configuration.
- [ ] Second-user isolation requires authenticated multi-user E2E credentials; no test accounts were created.
- [ ] Backups and retention need confirmation in the Supabase dashboard.

## Verification
- All six public tables reported `rls_enabled=true`.
- Realtime publication contains `circle_members`, `completions`, and `daily_portions`.
- Supabase linter has no anonymous SECURITY DEFINER execution finding; two authenticated SECURITY DEFINER warnings remain because the authenticated RPCs intentionally create/join circles.
- Local Node tests: 4/4 passed.
- Production Vite build: passed.
- Runtime code review: passed for Auth, RPC actions, completion writes, and Realtime lifecycle.
