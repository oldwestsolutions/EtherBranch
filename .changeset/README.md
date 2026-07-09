# Changesets

This directory is managed by [Changesets](https://github.com/changesets/changesets). It is used to
version and publish the EtherBranch packages.

To add a changeset describing your change, run:

```bash
pnpm changeset
```

Commit the generated markdown file alongside your change. Release automation consumes these files to
produce version bumps and changelog entries.
