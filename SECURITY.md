# Security Policy

## Reporting a vulnerability

If you discover a security vulnerability in EtherBranch, please report it privately.

- **Do not** open a public issue for security reports.
- Use [GitHub Security Advisories](https://github.com/oldwestsolutions/EtherBranch/security/advisories/new)
  to report privately, or email `security@etherbranch.dev`.
- Include a description, reproduction steps, and impact assessment.

We aim to acknowledge reports promptly and will coordinate a fix and disclosure timeline with you.

## Supported versions

The latest minor release line receives security updates.

## Handling secrets

- Never commit API keys, private keys, or signing secrets.
- Keep secret (`sk_…`) keys server-side; use a proxy for client apps.
- Always verify webhook signatures with the raw request body before trusting a payload.

See [docs/security.md](./docs/security.md) for best practices.
