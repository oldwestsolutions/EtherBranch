terraform {
  required_version = ">= 1.5.0"
  required_providers {
    kubernetes = {
      source  = "hashicorp/kubernetes"
      version = ">= 2.24.0"
    }
  }
}

# Configure with your cluster credentials (e.g. via KUBE_CONFIG_PATH or the
# kubernetes provider block). This example deploys the EtherBranch service.
provider "kubernetes" {
  config_path = var.kube_config_path
}

resource "kubernetes_deployment" "etherbranch" {
  metadata {
    name   = var.name
    labels = { app = var.name }
  }

  spec {
    replicas = var.replicas

    selector {
      match_labels = { app = var.name }
    }

    template {
      metadata {
        labels = { app = var.name }
      }

      spec {
        container {
          name  = "etherbranch"
          image = "${var.image_repository}:${var.image_tag}"

          port {
            container_port = 4000
          }

          env {
            name  = "PORT"
            value = "4000"
          }

          readiness_probe {
            http_get {
              path = "/health"
              port = 4000
            }
            initial_delay_seconds = 5
            period_seconds        = 10
          }
        }
      }
    }
  }
}

resource "kubernetes_service" "etherbranch" {
  metadata {
    name   = var.name
    labels = { app = var.name }
  }

  spec {
    selector = { app = var.name }

    port {
      port        = 80
      target_port = 4000
    }

    type = "ClusterIP"
  }
}
