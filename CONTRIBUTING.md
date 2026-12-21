# Contributing to SylvaSense

Thank you for considering a contribution.

## Before you start

- Check existing issues and pull requests to avoid duplicate work.
- For a significant feature or architecture change, open an issue first to discuss the scope.
- Keep changes focused and avoid unrelated frontend or backend rewrites.

## Development setup

Follow the setup instructions in [README.md](README.md). The frontend is in `sylvasense-new-frontend`; the Earth Engine API is in `sylvasense-new-backend`.

## Branch naming

Use descriptive branch names, for example:

- `feat/satellite-layer-controls`
- `fix/image-upload-validation`
- `docs/api-setup`
- `chore/ci-workflow`

## Pull request process

1. Create a branch from the latest `main`.
2. Make the smallest complete change that addresses the issue.
3. Keep formatting and naming consistent with nearby code.
4. Update documentation when behavior, configuration, or setup changes.
5. Run the frontend production build when frontend files change.
6. Test affected backend routes and processing paths when backend files change.
7. Open a pull request with the purpose, implementation summary, testing performed, and screenshots for UI changes.

## Quality and safety expectations

- Never commit API keys, service-account files, tokens, passwords, or private datasets.
- Do not silently change API contracts used by the frontend.
- Validate user input and handle unavailable satellite data clearly.
- Do not describe estimates as ground-truth measurements without suitable validation.
- Preserve existing approved dashboard behavior unless the change explicitly requires otherwise.

## Commit messages

Prefer clear, imperative messages such as:

- `feat: add satellite layer selector`
- `fix: handle empty Earth Engine collections`
- `docs: explain local backend setup`
- `test: cover AGB input validation`
