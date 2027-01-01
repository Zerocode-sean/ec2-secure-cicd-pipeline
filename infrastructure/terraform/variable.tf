variable "aws_region" {
  description = "The AWS region to deploy resources in"
  type        = string
  default     = tfvars.aws_region
}

variable "aws_profile" {
  description = "The AWS profile to use for authentication"
  type        = string
  default     = tfvars.aws_profile

}

variable "project_name" {
  description = "The name of the project"
  type        = string
  default     = tfvars.aws_project_name

}

variable "environment" {
  description = "The environment to deploy to"
  type        = string
  default     = tfvars.aws_environment

}

variable "availability_zone" {
  description = "The availability zone to deploy to"
  type        = string
  default     = tfvars.aws_availability_zone

}

variable "instance_type" {
  description = "The type of EC2 instance to launch"
  type        = string
  default     = tfvars.aws_instance_type

}