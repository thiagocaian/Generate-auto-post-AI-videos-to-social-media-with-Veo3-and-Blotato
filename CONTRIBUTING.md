# Contributing

The live site (cytron.com.au) deploys from `cursor/cytronai-audit-booking-1b52`,
the default branch. That branch is protected: changes go in through a pull request.

1. Update: `git fetch origin` and start from `origin/cursor/cytronai-audit-booking-1b52`.
2. Branch: `feat/...`, `fix/...`, `security/...` or `docs/...`. One task per branch.
3. Keep changes small. Follow AGENTS.md (style, claims, what never to touch).
4. Check: `npm run lint`, `npx tsc --noEmit`, `npm run build`. Report real results.
5. Commit with a short conventional message (`feat:`, `fix:`, `docs:`…).
6. Push the branch and open a pull request with `gh pr create`; fill in the template.
7. The owner reviews and merges. Agents never merge, force push or delete remote branches.

Never commit secrets or client data. See AGENTS.md for the full rules.
