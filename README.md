# End-to-End AWS Cloud Infrastructure \& Automation Platform

## Project Overview

AWS infrastructure project featuring a Node.js application connected to a private Amazon RDS MySQL database.

## AWS Services

* Amazon VPC
* Amazon EC2
* Amazon EBS
* Amazon S3
* AWS Lambda
* Amazon DynamoDB
* Amazon RDS MySQL
* Amazon CloudWatch

## Architecture

User -> Internet -> EC2 (Nginx) -> Node.js -> Private RDS MySQL

S3 Upload -> Lambda -> DynamoDB

## Application Endpoints

* /app/ - Application homepage
* /app/health - Application and database health check
* /app/users - Fetch users from MySQL

## Security

* RDS is not publicly accessible.
* RDS storage encryption enabled.
* RDS access restricted to EC2 security group.
* S3 Block Public Access enabled.
* S3 default encryption enabled.
* SSH restricted to specified IP addresses.

## Project Structure

* lambda/
* node-app/
* .gitignore
* README.md

## Learning Outcomes

AWS networking, EC2 deployment, Nginx, Node.js, RDS MySQL, S3, Lambda, DynamoDB and cloud security.

## Author

AWS Cloud \& DevOps Engineer (Fresher)

\## AWS Architecture



The project uses two independent AWS workflows.



\### 1. Web Application Workflow



```text

&#x20;             Users

&#x20;               |

&#x20;            Internet

&#x20;               |

&#x20;         EC2 Instance

&#x20;            (Nginx)

&#x20;               |

&#x20;         Node.js App

&#x20;               |

&#x20;         Private RDS

&#x20;           (MySQL)

```



\### 2. File Processing Workflow



```text

&#x20;       User Uploads File

&#x20;               |

&#x20;            Amazon S3

&#x20;               |

&#x20;         AWS Lambda

&#x20;               |

&#x20;           DynamoDB

&#x20;      (File Metadata Storage)

```



\### Architecture Explanation



\- \*\*Amazon VPC:\*\* Provides isolated cloud networking.

\- \*\*Amazon EC2:\*\* Hosts the Node.js application.

\- \*\*Nginx:\*\* Acts as a reverse proxy.

\- \*\*Amazon RDS:\*\* Stores application data in MySQL.

\- \*\*Amazon S3:\*\* Stores uploaded files.

\- \*\*AWS Lambda:\*\* Processes S3 upload events automatically.

\- \*\*Amazon DynamoDB:\*\* Stores file metadata.

\- \*\*Amazon EBS:\*\* Provides persistent block storage for EC2.



\## Project Screenshots



\### Application Health Check



This endpoint verifies the application and database connectivity.



!\[Application Health Check](screenshots/health-check.png)



\### RDS MySQL Database Integration



This endpoint retrieves actual user records from the private RDS MySQL database.



!\[RDS MySQL Users](screenshots/rds-users.png)







\## AWS Architecture Diagram



```mermaid

flowchart TD

&#x20;   U\[User / Browser] --> IG\[Internet]

&#x20;   IG --> EC2\[EC2 - Public Subnet]

&#x20;   EC2 --> NG\[Nginx]

&#x20;   NG --> NODE\[Node.js Application]

&#x20;   NODE --> RDS\[(Private RDS MySQL)]



&#x20;   S3\[Amazon S3] -->|Object Created Event| L\[AWS Lambda]

&#x20;   L --> DDB\[(Amazon DynamoDB)]



&#x20;   EC2 --- VPC\[AWS VPC]

&#x20;   RDS --- VPC

```



