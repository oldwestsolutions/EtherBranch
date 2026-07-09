# Helm

Deploy an EtherBranch service with Helm.

```bash
helm install etherbranch ./helm/etherbranch \
  --set image.tag=latest \
  --set existingSecret=etherbranch-secrets

helm upgrade etherbranch ./helm/etherbranch --set replicaCount=3
```

See [`etherbranch/values.yaml`](./etherbranch/values.yaml) for all configurable values.
