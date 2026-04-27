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
