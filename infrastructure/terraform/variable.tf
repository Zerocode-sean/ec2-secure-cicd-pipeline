variable "aws_region" {
  description = "The AWS region to deploy resources in"
  type        = string
  default     = "us-east-1"
}

variable "aws_profile" {
  description = "The AWS profile to use for authentication"
  type        = string
  default     = "john-devops"

}

variable "project_name" {
  description = "The name of the project"
  type        = string
  default     = "ec2-secure-cicd-pipeline"

}

variable "environment" {
  description = "The environment to deploy to"
  type        = string
  default     = "development"

}

variable "availability_zone" {
  description = "The availability zone to deploy to"
  type        = string
  default     = "us-east-1b"

}

variable "instance_type" {
  description = "The type of EC2 instance to launch"
  type        = string
  default     = "t3.micro"

}