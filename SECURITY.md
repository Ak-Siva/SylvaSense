# Security Policy

## Supported versions

Security fixes should target the latest code on the default `main` branch.

## Reporting a vulnerability

Please do not report exploitable vulnerabilities, credentials, or private user data in public issues or discussions.

Use GitHub's private vulnerability reporting feature for this repository if it is enabled. If private reporting is unavailable, contact the repository maintainer privately through a verified GitHub contact channel and provide only the minimum information needed to reproduce the issue.

Please include:

- A concise description and potential impact.
- Affected component or file path.
- Reproduction steps or a proof of concept that does not expose real user data.
- Any suggested mitigation.

Please allow maintainers reasonable time to investigate and prepare a fix before public disclosure.

## Secret handling

- Never commit Google service-account JSON, private keys, access tokens, passwords, or production environment files.
- Keep `GEE_SERVICE_ACCOUNT_JSON` on the backend host as a protected environment variable.
- Do not put secrets in `VITE_*` variables: Vite embeds these values into public frontend assets.
- If a credential is accidentally committed, revoke or rotate it immediately. Removing it from the latest commit does not make the exposed credential safe.
