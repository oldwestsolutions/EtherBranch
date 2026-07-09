# Docker

Build and run the EtherBranch Express example as a container.

```bash
# From the repository root
docker build -f docker/Dockerfile -t etherbranch-example .
docker run -p 4000:4000 etherbranch-example
# or
docker compose -f docker/docker-compose.yml up --build
```

Open http://localhost:4000. The service runs in offline mock mode unless `ETHERBRANCH_API_KEY` is set.
