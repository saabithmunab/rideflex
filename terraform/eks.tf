module "eks" {
  source  = "terraform-aws-modules/eks/aws"
  version = "~> 21.0"

  name               = var.cluster_name
  kubernetes_version = var.cluster_version

  # Kubernetes API endpoint access
  endpoint_public_access  = false
  endpoint_private_access = true



  # Give the Terraform caller Kubernetes admin access
  enable_cluster_creator_admin_permissions = true

  authentication_mode = "API"

  # OIDC for future IRSA integrations
  enable_irsa = true

  # Networking
  vpc_id     = module.vpc.vpc_id
  subnet_ids = module.vpc.private_subnets

  # EKS core add-ons
  addons = {
    coredns = {}

    kube-proxy = {}

    vpc-cni = {
      before_compute = true
    }

    eks-pod-identity-agent = {
      before_compute = true
    }
  }

  # Managed EC2 worker nodes
  eks_managed_node_groups = {
    general = {
      name = "general-node-group"

      ami_type           = "AL2023_x86_64_STANDARD"
      instance_types     = var.instance_types
      kubernetes_version = var.cluster_version

      capacity_type = "ON_DEMAND"

      min_size     = var.min_size
      max_size     = var.max_size
      desired_size = var.desired_size

      block_device_mappings = {
        xvda = {
          device_name = "/dev/xvda"

          ebs = {
            volume_size           = 30
            volume_type           = "gp3"
            encrypted             = true
            delete_on_termination = true
          }
        }
      }

      labels = {
        role = "general"
      }
    }
  }

  tags = {
    Name = var.cluster_name
  }
}