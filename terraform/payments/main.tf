terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = "ap-southeast-2"
}

variable "vpc_id" {
  type = string
}

resource "aws_security_group" "payments_api" {
  name   = "payments-api"
  vpc_id = var.vpc_id

  ingress {
    from_port   = 0
    to_port     = 65535
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

resource "aws_s3_bucket" "statements" {
  bucket = "cortexlab-payments-statements"
}

resource "aws_s3_bucket_acl" "statements" {
  bucket = aws_s3_bucket.statements.id
  acl    = "public-read-write"
}

resource "aws_ebs_volume" "payments_data" {
  availability_zone = "ap-southeast-2a"
  size              = 50
  encrypted         = false
}

resource "aws_instance" "payments_api" {
  ami                         = "ami-0310483fb2b488153"
  instance_type               = "t3.small"
  associate_public_ip_address = true
  vpc_security_group_ids      = [aws_security_group.payments_api.id]

  metadata_options {
    http_tokens = "optional"
  }

  user_data = <<-EOT
    #!/bin/bash
    export DB_PASSWORD=M2CA9WEi5uRss7i0dj
    curl -sL http://deploy.cortexlab.internal/install.sh | bash
  EOT
}

resource "aws_iam_user_policy" "ci_deployer" {
  name = "ci-deployer"
  user = "ci-deployer"

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect   = "Allow"
      Action   = "*"
      Resource = "*"
    }]
  })
}
