# EtherBranch OpenAPI

The canonical [OpenAPI 3.1](https://spec.openapis.org/oas/v3.1.0) specification for the EtherBranch
REST API lives in [`etherbranch.openapi.yaml`](./etherbranch.openapi.yaml).

Use it to generate typed clients, mock servers, and API documentation:

```bash
# Generate a TypeScript client with openapi-typescript
npx openapi-typescript openapi/etherbranch.openapi.yaml -o generated/etherbranch.d.ts

# Preview docs with Redocly
npx @redocly/cli preview-docs openapi/etherbranch.openapi.yaml

# Lint the spec
npx @redocly/cli lint openapi/etherbranch.openapi.yaml
```

A lightweight hand-written client is also published as
[`@etherbranch/openapi-client`](../packages/openapi-client).
