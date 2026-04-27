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
