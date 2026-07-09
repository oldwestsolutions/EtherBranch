# Kubernetes

Plain manifests for deploying the EtherBranch example service.

```bash
# Optional: create secrets
kubectl create secret generic etherbranch-secrets \
  --from-literal=api-key=sk_live_... \
  --from-literal=webhook-secret=whsec_...

kubectl apply -f kubernetes/deployment.yaml
kubectl apply -f kubernetes/service.yaml
```

For templated, environment-specific deploys, use the [Helm chart](../helm).
