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
