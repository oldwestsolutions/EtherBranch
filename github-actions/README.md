# Reusable GitHub Actions

Composite actions you can reference from any workflow in this organization.

## `setup`

Installs pnpm, Node.js, and workspace dependencies.

```yaml
- uses: oldwestsolutions/EtherBranch/github-actions/setup@main
  with:
    node-version: '20'
```

The repository's own CI/CD workflows live in [`.github/workflows`](../.github/workflows).
