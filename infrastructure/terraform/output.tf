output "terraform_account_id" {
  description = "AWS account used by Terraform"
  value       = data.aws_caller_identity.current.account_id
}

output "terraform_arn" {
  description = "AWS identity used by Terraform"
  value       = data.aws_caller_identity.current.arn
}

output "terraform_region" {
  description = "AWS region used by Terraform"
  value       = data.aws_region.current.region
}

output "al2023_ami_id" {
  description = "Latest Amazon Linux 2023 AMI ID"
  value       = data.aws_ami.al2023.id
}