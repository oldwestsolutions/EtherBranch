# Organizations

Organizations group wallets, treasuries, and team members under role-based access control.

```ts
const org = await eb.organizations.create({ name: 'Acme Labs' });

await eb.organizations.invite(org.id, {
  email: 'dev@acme.dev',
  role: 'developer', // owner | admin | developer | finance | viewer
});

const members = await eb.organizations.members(org.id);
```

## Roles

| Role        | Capabilities                         |
| ----------- | ------------------------------------ |
| `owner`     | Full control, billing, deletion      |
| `admin`     | Manage members, wallets, contracts   |
| `developer` | API keys, payments, contracts        |
| `finance`   | Treasuries, distributions, analytics |
| `viewer`    | Read-only                            |
