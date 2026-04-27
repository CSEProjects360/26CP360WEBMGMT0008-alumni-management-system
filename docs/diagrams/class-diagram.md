# Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class AlumniLearner {
    +learnerCode
    +name
    +category
    +ownerName
    +status
    +rollNo
  }
  class AlumniInstructor {
    +instructorCode
    +name
    +category
    +ownerName
    +status
    +employeeNo
  }
  class AlumniCourseBatch {
    +courseBatchCode
    +name
    +category
    +ownerName
    +status
    +batchCode
  }
  class AlumniAssessment {
    +assessmentCode
    +name
    +category
    +ownerName
    +status
    +assessmentNo
  }
  class AlumniFeeLedger {
    +feeLedgerCode
    +name
    +category
    +ownerName
    +status
    +receiptNo
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }
  AlumniLearner --> AlumniInstructor
  AlumniLearner --> AlumniCourseBatch
  AlumniLearner --> AlumniAssessment
  AlumniLearner --> AlumniFeeLedger
  User --> AuditLog
```
