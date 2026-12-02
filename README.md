# End-to-End AWS Cloud Infrastructure & Automation Platform

## Project Overview
AWS infrastructure project featuring a Node.js application connected to a private Amazon RDS MySQL database.

## AWS Services
- Amazon VPC
- Amazon EC2
- Amazon EBS
- Amazon S3
- AWS Lambda
- Amazon DynamoDB
- Amazon RDS MySQL
- Amazon CloudWatch

## Architecture
User -> Internet -> EC2 (Nginx) -> Node.js -> Private RDS MySQL

S3 Upload -> Lambda -> DynamoDB

## Application Endpoints
- /app/ - Application homepage
- /app/health - Application and database health check
- /app/users - Fetch users from MySQL

## Security
- RDS is not publicly accessible.
- RDS storage encryption enabled.
- RDS access restricted to EC2 security group.
- S3 Block Public Access enabled.
- S3 default encryption enabled.
- SSH restricted to specified IP addresses.

## Project Structure
- lambda/
- node-app/
- .gitignore
- README.md

## Learning Outcomes
AWS networking, EC2 deployment, Nginx, Node.js, RDS MySQL, S3, Lambda, DynamoDB and cloud security.

## Author
AWS Cloud & DevOps Engineer (Fresher)
