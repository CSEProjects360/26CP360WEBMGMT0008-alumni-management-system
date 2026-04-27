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
