# Terraform

Provision the EtherBranch example service onto a Kubernetes cluster.

```bash
cd terraform
terraform init
terraform plan -var="image_tag=latest"
terraform apply
```

Configure cluster access via `kube_config_path` or the `kubernetes` provider block in `main.tf`.
Variables are documented in [`variables.tf`](./variables.tf).
