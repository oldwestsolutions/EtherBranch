# CLI Guide

Install the official CLI:

```bash
pnpm add -g @etherbranch/cli
```

## Commands

```bash
etherbranch init [dir]              # scaffold a new integration
etherbranch login --api-key <key>  # store credentials in ~/.etherbranch/config.json
etherbranch doctor                 # diagnose your local environment
etherbranch contracts list         # list contract templates
etherbranch contracts deploy <template> --arg key=value
etherbranch payments create --asset USDC --amount 25.00 --to 0x...
etherbranch payments list --limit 10
etherbranch wallets                # list linked wallets
etherbranch treasury               # list treasuries
etherbranch rewards --token 0x... --to 0x... --amount 100
etherbranch analytics              # analytics summary
```

## Credentials

The CLI reads the API key from `ETHERBRANCH_API_KEY` first, then `~/.etherbranch/config.json`
(written by `etherbranch login`). Run `etherbranch doctor` to confirm everything is wired up.
