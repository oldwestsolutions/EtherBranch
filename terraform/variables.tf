variable "name" {
  description = "Deployment and service name."
  type        = string
  default     = "etherbranch-example"
}

variable "replicas" {
  description = "Number of replicas."
  type        = number
  default     = 2
}

variable "image_repository" {
  description = "Container image repository."
  type        = string
  default     = "ghcr.io/oldwestsolutions/etherbranch-example"
}

variable "image_tag" {
  description = "Container image tag."
  type        = string
  default     = "latest"
}

variable "kube_config_path" {
  description = "Path to a kubeconfig file."
  type        = string
  default     = "~/.kube/config"
}
