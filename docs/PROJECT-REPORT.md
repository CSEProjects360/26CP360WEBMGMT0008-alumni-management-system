# Alumni Management System Project Report

Generated on 2026-04-27.

# Synopsis

## Project Title

Alumni Management System

## Project Category

Education

## Synopsis

Alumni Management System is a web-based management system designed to help users manage Alumni Learners, Alumni Instructors, Alumni Course Batches, Alumni Assessments, and Alumni Fee Ledgers through a secure dashboard, structured CRUD workflows, reports, and audit history.

The project uses the Student Project Factory management template and adapts it for the alumni domain. It includes domain-specific modules, sample seed data, dashboard statistics, API documentation, and demo credentials so students can run and explain the project confidently.

## Main Features

- Enroll Learner: Enroll Learner for alumni management with clear steps, ownership, and audit-ready status updates.
- Record Attendance: Record Attendance for alumni management with clear steps, ownership, and audit-ready status updates.
- Publish Academic Report: Publish Academic Report for alumni management with clear steps, ownership, and audit-ready status updates.

## Main Modules

- Dashboard
- Alumni Learners
- Alumni Instructors
- Alumni Course Batches
- Alumni Assessments
- Alumni Fee Ledgers
- Enroll Learner
- Record Attendance
- Publish Academic Report
- Reports
- Audit Trail

## Technology Stack

- Frontend: React + Tailwind
- Backend: Spring Boot
- Database: MySQL
- API Docs: Swagger
- Runtime: Docker Compose

## Domain Entities

- Alumni Learners: Alumni Learner Code, Alumni Learner Name, Alumni Category, Education Management Owner, Alumni Learner Status, Alumni Roll Number, Alumni Class / Batch, Alumni Guardian Name
- Alumni Instructors: Alumni Instructor Code, Alumni Instructor Name, Alumni Category, Education Management Owner, Alumni Instructor Status, Alumni Employee Number, Alumni Subject, Alumni Department
- Alumni Course Batches: Alumni CourseBatch Code, Alumni CourseBatch Name, Alumni Category, Education Management Owner, Alumni CourseBatch Status, Alumni Batch Code, Alumni Course Name, Alumni Schedule
- Alumni Assessments: Alumni Assessment Code, Alumni Assessment Name, Alumni Category, Education Management Owner, Alumni Assessment Status, Alumni Assessment Number, Alumni Assessment Type, Alumni Marks
- Alumni Fee Ledgers: Alumni FeeLedger Code, Alumni FeeLedger Name, Alumni Category, Education Management Owner, Alumni FeeLedger Status, Alumni Receipt Number, Alumni Amount, Alumni Payment Status

## Domain Workflows

- Enroll Learner: Verify Admission Details -> Assign Batch -> Collect Documents -> Confirm Enrollment
- Record Attendance: Select Batch -> Mark Present Learners -> Review Absentees -> Save Attendance
- Publish Academic Report: Collect Assessments -> Calculate Result -> Review Performance -> Publish Report

## Demo Access

```txt
Email: admin@example.com
Password: Admin@123
```


---

# Abstract

Alumni Management System is developed to simplify and digitize the daily operations of a alumni management environment. Manual record keeping can cause delays, duplicate entries, weak reporting, and difficulty in tracking important activities. This system provides a centralized platform for managing Alumni Learners, Alumni Instructors, Alumni Course Batches, Alumni Assessments, and Alumni Fee Ledgers with proper authentication, validation, reports, and audit logs.

The application follows a modular architecture with separate frontend, backend, and database layers. The frontend uses React + Tailwind to provide a clean student-friendly dashboard, while the backend uses Spring Boot to expose REST APIs documented through Swagger. MySQL stores structured data such as Alumni Learners, Alumni Instructors, Alumni Course Batches, Alumni Assessments, and Alumni Fee Ledgers and configured domain workflows.

The project includes seed data based on alumni profiles with batch, program, location, and employment details, chapter coordinators and event organizers, and Enroll Learner, Record Attendance, Publish Academic Report. This makes the system easy to demonstrate during project reviews, viva sessions, and final-year submissions.


---

# Problem Statement

Organizations in the alumni domain often manage Alumni Learners, Alumni Instructors, Alumni Course Batches, Alumni Assessments, and Alumni Fee Ledgers using paper registers, spreadsheets, or disconnected tools. These methods become difficult to maintain as data volume increases.

## Existing Problems

- Data is scattered across multiple files or registers.
- Searching and updating Alumni Learners takes unnecessary time.
- Reports are prepared manually and may contain mistakes.
- Tracking Enroll Learner and recent activity is difficult.
- There is no consistent audit history for important changes.
- Students and administrators cannot easily demonstrate a complete digital workflow.

## Proposed Problem Solution

Alumni Management System solves these issues by providing a centralized web application with login, dashboard statistics, CRUD modules, reports, seed data, and documented APIs. The system is designed so that users can manage Alumni Learners, Alumni Instructors, Alumni Course Batches, Alumni Assessments, and Alumni Fee Ledgers in a structured and reliable way.


---

# Objectives

The main objective of Alumni Management System is to build a complete and easy-to-understand management system for the alumni domain.

## Primary Objectives

- Provide secure admin login and protected dashboard access.
- Manage Alumni Learners, Alumni Instructors, Alumni Course Batches, Alumni Assessments, and Alumni Fee Ledgers using CRUD operations.
- Store all project data in MySQL.
- Provide dashboard statistics such as Total Learners, Active Instructors, Open Assessments, and Pending Fees.
- Generate reports for monitoring and decision-making.
- Maintain audit logs for important user actions.
- Provide Swagger API documentation for backend testing.
- Include seed data for quick demonstration.

## Learning Objectives

- Understand full-stack project structure.
- Learn REST API design using Spring Boot.
- Practice database modeling and relationships.
- Build reusable frontend components.
- Use Docker Compose for local deployment.
- Prepare documentation required for college submission.


---

# Major Project Profile

## Project Category

Final Year Major Project

## Complexity

advanced

## Problem Depth

Alumni Management System is positioned as a final-year major project.

## Advanced Modules

- Advanced module enrichment not available.

## Major Workflows

- Workflow enrichment not available.

## Analytics Reports

- Analytics enrichment not available.

## Config-Driven Generation Scope

Generation mode: deterministic-config

- Domain configuration was used for modules, workflows, seed data, and documentation.

## Acceptance Tests

- Standard validation checks apply.


---

# System Requirements

## Functional Requirements

- The system shall allow admin login using demo credentials.
- The system shall display dashboard statistics for Alumni Management System.
- The system shall allow users to create, view, update, and delete Alumni Learners, Alumni Instructors, Alumni Course Batches, Alumni Assessments, and Alumni Fee Ledgers.
- The system shall support searching and filtering Alumni Learners.
- The system shall provide reports for key project data.
- The system shall maintain audit logs for important actions.
- The system shall expose REST APIs with Swagger documentation.

## Non-Functional Requirements

- The system should be easy to run locally.
- The UI should be simple and student-friendly.
- API responses should be structured and consistent.
- The database should support project data and domain-specific seed data.
- The project should be portable through Docker Compose.
- Documentation should be clear enough for viva and submission.

## Users

- Admin
- Staff or operator
- Viewer or report user


---

# Software Requirements

## Development Software

- Node.js 20 or later
- pnpm package manager
- Docker Desktop or Docker Engine
- MySQL, provided through Docker Compose or local configuration
- VS Code, Cursor, or another code editor
- Git

## Application Software

- Frontend: React + Tailwind
- Backend framework: Spring Boot
- Database: MySQL
- API documentation: Swagger
- Authentication: JWT-based auth structure

## Browser Requirement

Any modern browser such as Chrome, Edge, Firefox, or Safari can be used to access the frontend and Swagger documentation.


---

# Hardware Requirements

## Minimum Requirements

- Processor: Dual-core processor
- RAM: 4 GB
- Storage: 2 GB free space
- Network: Localhost access for frontend, backend, and database services

## Recommended Requirements

- Processor: Quad-core processor
- RAM: 8 GB or more
- Storage: 5 GB free space
- Docker-compatible development machine

## Deployment Environment

For college demonstration, the project can run on a laptop using Docker Compose. A separate production server is not required for basic project submission.


---

# Module Description

Alumni Management System is divided into modules so each part of the system has a clear responsibility.

## Core Modules

- Dashboard: Shows Alumni Learners, Alumni Instructors, Alumni Course Batches, Alumni Assessments, and Alumni Fee Ledgers statistics, insight panels, and domain workflow status.
- Alumni Learners: Manages alumni learners with alumni learner code, alumni learner name, alumni category, education management owner, alumni learner status, alumni roll number, alumni class / batch, alumni guardian name.
- Alumni Instructors: Manages alumni instructors with alumni instructor code, alumni instructor name, alumni category, education management owner, alumni instructor status, alumni employee number, alumni subject, alumni department.
- Alumni Course Batches: Manages alumni course batches with alumni coursebatch code, alumni coursebatch name, alumni category, education management owner, alumni coursebatch status, alumni batch code, alumni course name, alumni schedule.
- Alumni Assessments: Manages alumni assessments with alumni assessment code, alumni assessment name, alumni category, education management owner, alumni assessment status, alumni assessment number, alumni assessment type, alumni marks.
- Alumni Fee Ledgers: Manages alumni fee ledgers with alumni feeledger code, alumni feeledger name, alumni category, education management owner, alumni feeledger status, alumni receipt number, alumni amount, alumni payment status.
- Enroll Learner: Supports workflow steps such as Verify Admission Details, Assign Batch, Collect Documents, Confirm Enrollment.
- Record Attendance: Supports workflow steps such as Select Batch, Mark Present Learners, Review Absentees, Save Attendance.
- Publish Academic Report: Supports workflow steps such as Collect Assessments, Calculate Result, Review Performance, Publish Report.
- Reports: Provides summary views for Alumni Learners, Alumni Instructors, Alumni Course Batches, Alumni Assessments, and Alumni Fee Ledgers and configured workflows.
- Audit Trail: Tracks important actions performed in the system.

## Domain Entities

- Alumni Learners: Alumni Learner Code, Alumni Learner Name, Alumni Category, Education Management Owner, Alumni Learner Status, Alumni Roll Number, Alumni Class / Batch, Alumni Guardian Name
- Alumni Instructors: Alumni Instructor Code, Alumni Instructor Name, Alumni Category, Education Management Owner, Alumni Instructor Status, Alumni Employee Number, Alumni Subject, Alumni Department
- Alumni Course Batches: Alumni CourseBatch Code, Alumni CourseBatch Name, Alumni Category, Education Management Owner, Alumni CourseBatch Status, Alumni Batch Code, Alumni Course Name, Alumni Schedule
- Alumni Assessments: Alumni Assessment Code, Alumni Assessment Name, Alumni Category, Education Management Owner, Alumni Assessment Status, Alumni Assessment Number, Alumni Assessment Type, Alumni Marks
- Alumni Fee Ledgers: Alumni FeeLedger Code, Alumni FeeLedger Name, Alumni Category, Education Management Owner, Alumni FeeLedger Status, Alumni Receipt Number, Alumni Amount, Alumni Payment Status

## Domain Workflows

- Enroll Learner: Verify Admission Details -> Assign Batch -> Collect Documents -> Confirm Enrollment
- Record Attendance: Select Batch -> Mark Present Learners -> Review Absentees -> Save Attendance
- Publish Academic Report: Collect Assessments -> Calculate Result -> Review Performance -> Publish Report

## Dashboard Statistics

- Total Learners
- Active Instructors
- Open Assessments
- Pending Fees

## Unique Domain Features

- Enroll Learner: Enroll Learner for alumni management with clear steps, ownership, and audit-ready status updates.
- Record Attendance: Record Attendance for alumni management with clear steps, ownership, and audit-ready status updates.
- Publish Academic Report: Publish Academic Report for alumni management with clear steps, ownership, and audit-ready status updates.

## Seed Data Theme

- Primary Data: alumni profiles with batch, program, location, and employment details
- People / Owners: chapter coordinators and event organizers
- Workflows: Enroll Learner, Record Attendance, Publish Academic Report


---

# ER Diagram

This ER diagram describes the main database relationships for Alumni Management System.

```mermaid
erDiagram
  USERS ||--o{ AUDIT_LOGS : performs
  USERS ||--o{ DOMAIN_ITEMS : manages
  DOMAIN_ITEMS ||--o{ AUDIT_LOGS : tracks
  USERS {
    uuid id
    string name
    string email
    string role
  }
  DOMAIN_ITEMS {
    uuid id
    string entityName
    json payload
    string status
  }
  AUDIT_LOGS {
    uuid id
    string action
    string entity
    datetime createdAt
  }
```

## Domain Mapping

The data model includes users, roles, audit logs, and domain collections for Alumni Learners, Alumni Instructors, Alumni Course Batches, Alumni Assessments, Alumni Fee Ledgers. Key fields include Alumni Learners with Alumni Learner Code, Alumni Learner Name, Alumni Category, Education Management Owner, Alumni Learner Status, Alumni Roll Number, Alumni Class / Batch, Alumni Guardian Name; Alumni Instructors with Alumni Instructor Code, Alumni Instructor Name, Alumni Category, Education Management Owner, Alumni Instructor Status, Alumni Employee Number, Alumni Subject, Alumni Department; Alumni Course Batches with Alumni CourseBatch Code, Alumni CourseBatch Name, Alumni Category, Education Management Owner, Alumni CourseBatch Status, Alumni Batch Code, Alumni Course Name, Alumni Schedule; Alumni Assessments with Alumni Assessment Code, Alumni Assessment Name, Alumni Category, Education Management Owner, Alumni Assessment Status, Alumni Assessment Number, Alumni Assessment Type, Alumni Marks; Alumni Fee Ledgers with Alumni FeeLedger Code, Alumni FeeLedger Name, Alumni Category, Education Management Owner, Alumni FeeLedger Status, Alumni Receipt Number, Alumni Amount, Alumni Payment Status.

## Entity Field Summary

- Alumni Learners: Alumni Learner Code, Alumni Learner Name, Alumni Category, Education Management Owner, Alumni Learner Status, Alumni Roll Number, Alumni Class / Batch, Alumni Guardian Name
- Alumni Instructors: Alumni Instructor Code, Alumni Instructor Name, Alumni Category, Education Management Owner, Alumni Instructor Status, Alumni Employee Number, Alumni Subject, Alumni Department
- Alumni Course Batches: Alumni CourseBatch Code, Alumni CourseBatch Name, Alumni Category, Education Management Owner, Alumni CourseBatch Status, Alumni Batch Code, Alumni Course Name, Alumni Schedule
- Alumni Assessments: Alumni Assessment Code, Alumni Assessment Name, Alumni Category, Education Management Owner, Alumni Assessment Status, Alumni Assessment Number, Alumni Assessment Type, Alumni Marks
- Alumni Fee Ledgers: Alumni FeeLedger Code, Alumni FeeLedger Name, Alumni Category, Education Management Owner, Alumni FeeLedger Status, Alumni Receipt Number, Alumni Amount, Alumni Payment Status


---

# UML Diagrams

## Use Case Diagram

```mermaid
flowchart LR
  Admin((Admin))
  Staff((Staff))
  Viewer((Viewer))

  Login[Login]
  Dashboard[View Dashboard]
  ManagePrimary[Manage Alumni Learners]
  ManageWorkflow[Run Enroll Learner]
  Reports[View Reports]
  Audit[View Audit Log]

  Admin --> Login
  Staff --> Login
  Viewer --> Login
  Admin --> Dashboard
  Staff --> Dashboard
  Viewer --> Dashboard
  Admin --> ManagePrimary
  Staff --> ManagePrimary
  Admin --> ManageWorkflow
  Staff --> ManageWorkflow
  Admin --> Reports
  Viewer --> Reports
  Admin --> Audit
```

## Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class DomainItem {
    +id
    +entityName
    +payload
    +status
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }

  User "1" --> "*" DomainItem
  DomainItem "1" --> "*" AuditLog
  User "1" --> "*" AuditLog
```

## Sequence Diagram

```mermaid
sequenceDiagram
  actor Admin
  participant UI as Frontend
  participant API as Backend API
  participant DB as MySQL

  Admin->>UI: Submit login
  UI->>API: POST /api/auth/login
  API->>DB: Verify user
  DB-->>API: User found
  API-->>UI: JWT token
  Admin->>UI: Create Alumni Learners
  UI->>API: POST /api/domain/AlumniLearner
  API->>DB: Save AlumniLearner
  API-->>UI: Created response
```


---

# API Documentation

The backend exposes REST APIs for Alumni Management System. Swagger documentation is available at:

```txt
http://localhost:18080/api/docs
```

## Authentication

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/login` | Login and receive an access token |

## Common APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check backend health |
| GET | `/api/dashboard/stats` | Fetch dashboard statistics |
| GET | `/api/reports/summary` | View report summary |
| GET | `/api/audit-log` | View audit history |

## Domain APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/domain/AlumniLearner` | List Alumni Learners |
| POST | `/api/domain/AlumniLearner` | Create Alumni Learners entry |
| GET | `/api/domain/AlumniInstructor` | List Alumni Instructors |
| POST | `/api/domain/AlumniInstructor` | Create Alumni Instructors entry |
| GET | `/api/domain/AlumniCourseBatch` | List Alumni Course Batches |
| POST | `/api/domain/AlumniCourseBatch` | Create Alumni Course Batches entry |
| GET | `/api/domain/AlumniAssessment` | List Alumni Assessments |
| POST | `/api/domain/AlumniAssessment` | Create Alumni Assessments entry |
| GET | `/api/domain/AlumniFeeLedger` | List Alumni Fee Ledgers |
| POST | `/api/domain/AlumniFeeLedger` | Create Alumni Fee Ledgers entry |

## Demo Login

```json
{
  "email": "admin@example.com",
  "password": "Admin@123"
}
```


---

# Test Cases

| Test Case ID | Scenario | Steps | Expected Result |
| --- | --- | --- | --- |
| TC-001 | Admin login | Enter valid demo credentials and submit | Dashboard opens successfully |
| TC-002 | Invalid login | Enter wrong password and submit | Error message is displayed |
| TC-003 | View dashboard | Login and open dashboard | Statistics for Total Learners, Active Instructors, Open Assessments, and Pending Fees are shown |
| TC-004 | Create AlumniLearner | Open Alumni Learners page and submit valid form | New AlumniLearner entry is created |
| TC-005 | Edit record | Update an existing Alumni Learners item | Updated values are saved |
| TC-006 | Delete record | Delete an existing item after confirmation | Item is removed or marked inactive |
| TC-007 | Search Alumni Learners | Search by domain fields | Matching Alumni Learners are displayed |
| TC-008 | View reports | Open reports page | Summary report loads correctly |
| TC-009 | Swagger check | Open `/api/docs` | Swagger documentation is visible |
| TC-010 | Health check | Call `/api/health` | API returns healthy status |

## Domain-Specific Test Focus

The tester should verify that seed data correctly represents alumni profiles with batch, program, location, and employment details, chapter coordinators and event organizers, and Enroll Learner, Record Attendance, Publish Academic Report.


---

# Future Scope

Alumni Management System can be extended with more advanced features after the base project is complete.

## Possible Enhancements

- Add role-based permissions for each module.
- Add advanced analytics and charts.
- Add PDF and Excel export for reports.
- Add email or SMS notifications.
- Add file upload support for documents and receipts.
- Add multi-branch or multi-location support.
- Add mobile-friendly progressive web app behavior.
- Add automated backups for MySQL.
- Add approval workflows for important Enroll Learner actions.

## Domain-Specific Enhancements

- Enroll Learner: Enroll Learner for alumni management with clear steps, ownership, and audit-ready status updates.
- Record Attendance: Record Attendance for alumni management with clear steps, ownership, and audit-ready status updates.
- Publish Academic Report: Publish Academic Report for alumni management with clear steps, ownership, and audit-ready status updates.


---

# Conclusion

Alumni Management System provides a complete full-stack management project for the alumni domain. It solves common problems related to manual record keeping, slow searching, weak reporting, and lack of centralized data.

The system includes secure login, dashboard statistics, CRUD modules, reports, audit logs, seed data, API documentation, and Docker-based setup. The project also helps students understand frontend development, backend APIs, database design, authentication, deployment, and project documentation.

Overall, Alumni Management System is suitable for college demonstrations, viva preparation, and final-year project submission because it combines practical domain features with a clear and explainable technical architecture.

