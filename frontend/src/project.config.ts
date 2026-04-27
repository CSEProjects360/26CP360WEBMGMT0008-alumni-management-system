export const projectConfig: any = {
  "projectName": "alumni-management-system",
  "displayName": "Alumni Management",
  "shortDescription": "Alumni Management for education management workflows, dashboard tracking, domain records, reports, and audit history.",
  "longDescription": "A student-ready alumni management generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation.",
  "targetUsers": [
    "Academic Admin",
    "Teacher",
    "Student Coordinator",
    "Account Clerk"
  ],
  "useCases": [
    "Manage alumni learners for Alumni Management",
    "Track alumni instructors and operational ownership",
    "Run enroll learner workflow",
    "Generate alumni reports and audit history"
  ],
  "projectCategory": "web",
  "projectCategoryName": "Web Application",
  "category": "Management",
  "layoutVariant": "split-console",
  "visualIdentity": {
    "icon": "GraduationCap",
    "heroTitle": "Alumni Management Workspace",
    "heroSubtitle": "Alumni Management workspace for alumni learners, alumni instructors, alumni course batches, alumni assessments, guided workflows, reports, and audit history.",
    "vectorTitle": "Alumni Management vector dashboard",
    "vectorMotifs": [
      "Alumni Learners",
      "Alumni Instructors",
      "Alumni Course Batches",
      "Alumni Assessments",
      "Alumni Fee Ledgers"
    ],
    "badge": "Academic Major Project",
    "vectorStyle": "education-workflow"
  },
  "sidebarGroups": [
    {
      "group": "Academic Operations",
      "items": [
        {
          "label": "Dashboard",
          "icon": "GraduationCap",
          "route": "/dashboard",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 1
        },
        {
          "label": "Alumni Learners",
          "icon": "UsersRound",
          "route": "/alumni-learners",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 2
        },
        {
          "label": "Alumni Instructors",
          "icon": "UserRoundCheck",
          "route": "/alumni-instructors",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 3
        },
        {
          "label": "Alumni Course Batches",
          "icon": "BookOpen",
          "route": "/alumni-course-batches",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 4
        },
        {
          "label": "Alumni Assessments",
          "icon": "ClipboardCheck",
          "route": "/alumni-assessments",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 5
        },
        {
          "label": "Alumni Fee Ledgers",
          "icon": "Receipt",
          "route": "/alumni-fee-ledgers",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 6
        },
        {
          "label": "Enroll Learner",
          "icon": "ClipboardCheck",
          "route": "/alumni-workflows/enroll-learner",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 7
        },
        {
          "label": "Record Attendance",
          "icon": "ClipboardCheck",
          "route": "/alumni-workflows/record-attendance",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 8
        },
        {
          "label": "Publish Academic Report",
          "icon": "ClipboardCheck",
          "route": "/alumni-workflows/publish-academic-report",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 9
        },
        {
          "label": "Reports",
          "icon": "FileBarChart",
          "route": "/reports",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 10
        },
        {
          "label": "Audit Trail",
          "icon": "History",
          "route": "/audit-logs",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 11
        }
      ]
    }
  ],
  "entities": [
    {
      "name": "AlumniLearner",
      "plural": "Alumni Learners",
      "route": "/alumni-learners",
      "icon": "UsersRound",
      "fields": [
        {
          "name": "learnerCode",
          "label": "Alumni Learner Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Alumni Learner Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Alumni Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Alumni Learner Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "rollNo",
          "label": "Alumni Roll Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "className",
          "label": "Alumni Class / Batch",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "guardianName",
          "label": "Alumni Guardian Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Alumni Learners",
        "createAction": "Add Alumni Learner",
        "intro": "Alumni Management uses alumni learners to handle alumni operations with domain-specific tracking.",
        "searchPlaceholder": "Search alumni learners by code, name, category, owner, or status...",
        "emptyState": "No alumni learners have been added yet.",
        "successMessage": "Alumni Learner saved successfully.",
        "validationMessage": "Please enter valid alumni learners details."
      },
      "seed": [
        {
          "learnerCode": "AL-2026-0001",
          "name": "Aarav Sharma",
          "category": "Alumni Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "rollNo": "AL-2026-0001",
          "className": "Class 8-A",
          "guardianName": "Aarav Sharma",
          "title": "Alumni Semester Enrollment File"
        },
        {
          "learnerCode": "AL-2026-0002",
          "name": "Diya Patel",
          "category": "Alumni Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "rollNo": "AL-2026-0002",
          "className": "Class 9-B",
          "guardianName": "Diya Patel",
          "title": "Alumni Scholarship Review List"
        },
        {
          "learnerCode": "AL-2026-0003",
          "name": "Rohan Mehta",
          "category": "Alumni Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "rollNo": "AL-2026-0003",
          "className": "Batch 2026",
          "guardianName": "Rohan Mehta",
          "title": "Alumni Certificate Issue Queue"
        },
        {
          "learnerCode": "AL-2026-0004",
          "name": "Ananya Rao",
          "category": "Alumni Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "rollNo": "AL-2026-0004",
          "className": "Grade 10-C",
          "guardianName": "Ananya Rao",
          "title": "Alumni Class 10 Science Batch"
        },
        {
          "learnerCode": "AL-2026-0005",
          "name": "Kabir Singh",
          "category": "Alumni Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "rollNo": "AL-2026-0005",
          "className": "Class 8-A",
          "guardianName": "Kabir Singh",
          "title": "Alumni Semester Enrollment File"
        },
        {
          "learnerCode": "AL-2026-0006",
          "name": "Isha Nair",
          "category": "Alumni Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "rollNo": "AL-2026-0006",
          "className": "Class 9-B",
          "guardianName": "Isha Nair",
          "title": "Alumni Scholarship Review List"
        },
        {
          "learnerCode": "AL-2026-0007",
          "name": "Arjun Verma",
          "category": "Alumni Review",
          "ownerName": "Arjun Verma",
          "status": "Active",
          "rollNo": "AL-2026-0007",
          "className": "Batch 2026",
          "guardianName": "Arjun Verma",
          "title": "Alumni Certificate Issue Queue"
        },
        {
          "learnerCode": "AL-2026-0008",
          "name": "Meera Iyer",
          "category": "Alumni Support",
          "ownerName": "Meera Iyer",
          "status": "Pending Review",
          "rollNo": "AL-2026-0008",
          "className": "Grade 10-C",
          "guardianName": "Meera Iyer",
          "title": "Alumni Class 10 Science Batch"
        },
        {
          "learnerCode": "AL-2026-0009",
          "name": "Vivaan Joshi",
          "category": "Alumni Operations",
          "ownerName": "Vivaan Joshi",
          "status": "Approved",
          "rollNo": "AL-2026-0009",
          "className": "Class 8-A",
          "guardianName": "Vivaan Joshi",
          "title": "Alumni Semester Enrollment File"
        },
        {
          "learnerCode": "AL-2026-0010",
          "name": "Sara Khan",
          "category": "Alumni Service",
          "ownerName": "Sara Khan",
          "status": "In Progress",
          "rollNo": "AL-2026-0010",
          "className": "Class 9-B",
          "guardianName": "Sara Khan",
          "title": "Alumni Scholarship Review List"
        }
      ]
    },
    {
      "name": "AlumniInstructor",
      "plural": "Alumni Instructors",
      "route": "/alumni-instructors",
      "icon": "UserRoundCheck",
      "fields": [
        {
          "name": "instructorCode",
          "label": "Alumni Instructor Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Alumni Instructor Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Alumni Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Alumni Instructor Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "employeeNo",
          "label": "Alumni Employee Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "subject",
          "label": "Alumni Subject",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "department",
          "label": "Alumni Department",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Alumni Instructors",
        "createAction": "Manage Alumni Instructor",
        "intro": "Alumni Management uses alumni instructors to handle alumni operations with domain-specific tracking.",
        "searchPlaceholder": "Search alumni instructors by code, name, category, owner, or status...",
        "emptyState": "No alumni instructors have been added yet.",
        "successMessage": "Alumni Instructor saved successfully.",
        "validationMessage": "Please enter valid alumni instructors details."
      },
      "seed": [
        {
          "instructorCode": "AI-2026-0001",
          "name": "Aarav Sharma",
          "category": "Alumni Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "employeeNo": "AI-2026-0001",
          "subject": "Northstar Operations Alumni Instructor",
          "department": "Alumni Operations",
          "title": "Alumni Semester Enrollment File"
        },
        {
          "instructorCode": "AI-2026-0002",
          "name": "Diya Patel",
          "category": "Alumni Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "employeeNo": "AI-2026-0002",
          "subject": "Greenfield Services Alumni Instructor",
          "department": "Alumni Service",
          "title": "Alumni Scholarship Review List"
        },
        {
          "instructorCode": "AI-2026-0003",
          "name": "Rohan Mehta",
          "category": "Alumni Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "employeeNo": "AI-2026-0003",
          "subject": "BluePeak Solutions Alumni Instructor",
          "department": "Alumni Review",
          "title": "Alumni Certificate Issue Queue"
        },
        {
          "instructorCode": "AI-2026-0004",
          "name": "Ananya Rao",
          "category": "Alumni Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "employeeNo": "AI-2026-0004",
          "subject": "MetroCare Group Alumni Instructor",
          "department": "Alumni Support",
          "title": "Alumni Class 10 Science Batch"
        },
        {
          "instructorCode": "AI-2026-0005",
          "name": "Kabir Singh",
          "category": "Alumni Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "employeeNo": "AI-2026-0005",
          "subject": "Sunrise Associates Alumni Instructor",
          "department": "Alumni Operations",
          "title": "Alumni Semester Enrollment File"
        },
        {
          "instructorCode": "AI-2026-0006",
          "name": "Isha Nair",
          "category": "Alumni Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "employeeNo": "AI-2026-0006",
          "subject": "Vertex Admin Office Alumni Instructor",
          "department": "Alumni Service",
          "title": "Alumni Scholarship Review List"
        }
      ]
    },
    {
      "name": "AlumniCourseBatch",
      "plural": "Alumni Course Batches",
      "route": "/alumni-course-batches",
      "icon": "BookOpen",
      "fields": [
        {
          "name": "courseBatchCode",
          "label": "Alumni CourseBatch Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Alumni CourseBatch Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Alumni Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Alumni CourseBatch Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "batchCode",
          "label": "Alumni Batch Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "courseName",
          "label": "Alumni Course Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "schedule",
          "label": "Alumni Schedule",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Alumni Course Batches",
        "createAction": "Manage Alumni CourseBatch",
        "intro": "Alumni Management uses alumni course batches to handle alumni operations with domain-specific tracking.",
        "searchPlaceholder": "Search alumni course batches by code, name, category, owner, or status...",
        "emptyState": "No alumni course batches have been added yet.",
        "successMessage": "Alumni Course Batch saved successfully.",
        "validationMessage": "Please enter valid alumni course batches details."
      },
      "seed": [
        {
          "courseBatchCode": "ACB-2026-0001",
          "name": "Class 8-A",
          "category": "Alumni Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "batchCode": "ACB-2026-0001",
          "courseName": "Aarav Sharma",
          "schedule": "Northstar Operations Alumni Course Batche 1",
          "title": "Alumni Semester Enrollment File"
        },
        {
          "courseBatchCode": "ACB-2026-0002",
          "name": "Class 9-B",
          "category": "Alumni Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "batchCode": "ACB-2026-0002",
          "courseName": "Diya Patel",
          "schedule": "Greenfield Services Alumni Course Batche 2",
          "title": "Alumni Scholarship Review List"
        },
        {
          "courseBatchCode": "ACB-2026-0003",
          "name": "Batch 2026",
          "category": "Alumni Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "batchCode": "ACB-2026-0003",
          "courseName": "Rohan Mehta",
          "schedule": "BluePeak Solutions Alumni Course Batche 3",
          "title": "Alumni Certificate Issue Queue"
        },
        {
          "courseBatchCode": "ACB-2026-0004",
          "name": "Grade 10-C",
          "category": "Alumni Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "batchCode": "ACB-2026-0004",
          "courseName": "Ananya Rao",
          "schedule": "MetroCare Group Alumni Course Batche 4",
          "title": "Alumni Class 10 Science Batch"
        },
        {
          "courseBatchCode": "ACB-2026-0005",
          "name": "Class 8-A",
          "category": "Alumni Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "batchCode": "ACB-2026-0005",
          "courseName": "Kabir Singh",
          "schedule": "Sunrise Associates Alumni Course Batche 5",
          "title": "Alumni Semester Enrollment File"
        },
        {
          "courseBatchCode": "ACB-2026-0006",
          "name": "Class 9-B",
          "category": "Alumni Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "batchCode": "ACB-2026-0006",
          "courseName": "Isha Nair",
          "schedule": "Vertex Admin Office Alumni Course Batche 6",
          "title": "Alumni Scholarship Review List"
        }
      ]
    },
    {
      "name": "AlumniAssessment",
      "plural": "Alumni Assessments",
      "route": "/alumni-assessments",
      "icon": "ClipboardCheck",
      "fields": [
        {
          "name": "assessmentCode",
          "label": "Alumni Assessment Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Alumni Assessment Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Alumni Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Alumni Assessment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "assessmentNo",
          "label": "Alumni Assessment Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "assessmentType",
          "label": "Alumni Assessment Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "marks",
          "label": "Alumni Marks",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Alumni Assessments",
        "createAction": "Manage Alumni Assessment",
        "intro": "Alumni Management uses alumni assessments to handle alumni operations with domain-specific tracking.",
        "searchPlaceholder": "Search alumni assessments by code, name, category, owner, or status...",
        "emptyState": "No alumni assessments have been added yet.",
        "successMessage": "Alumni Assessment saved successfully.",
        "validationMessage": "Please enter valid alumni assessments details."
      },
      "seed": [
        {
          "assessmentCode": "AA-2026-0001",
          "name": "Aarav Sharma",
          "category": "Alumni Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "assessmentNo": "AA-2026-0001",
          "assessmentType": "Alumni Operations",
          "marks": "Northstar Operations Alumni Assessment 1",
          "title": "Alumni Semester Enrollment File"
        },
        {
          "assessmentCode": "AA-2026-0002",
          "name": "Diya Patel",
          "category": "Alumni Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "assessmentNo": "AA-2026-0002",
          "assessmentType": "Alumni Service",
          "marks": "Greenfield Services Alumni Assessment 2",
          "title": "Alumni Scholarship Review List"
        },
        {
          "assessmentCode": "AA-2026-0003",
          "name": "Rohan Mehta",
          "category": "Alumni Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "assessmentNo": "AA-2026-0003",
          "assessmentType": "Alumni Review",
          "marks": "BluePeak Solutions Alumni Assessment 3",
          "title": "Alumni Certificate Issue Queue"
        },
        {
          "assessmentCode": "AA-2026-0004",
          "name": "Ananya Rao",
          "category": "Alumni Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "assessmentNo": "AA-2026-0004",
          "assessmentType": "Alumni Support",
          "marks": "MetroCare Group Alumni Assessment 4",
          "title": "Alumni Class 10 Science Batch"
        },
        {
          "assessmentCode": "AA-2026-0005",
          "name": "Kabir Singh",
          "category": "Alumni Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "assessmentNo": "AA-2026-0005",
          "assessmentType": "Alumni Operations",
          "marks": "Sunrise Associates Alumni Assessment 5",
          "title": "Alumni Semester Enrollment File"
        },
        {
          "assessmentCode": "AA-2026-0006",
          "name": "Isha Nair",
          "category": "Alumni Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "assessmentNo": "AA-2026-0006",
          "assessmentType": "Alumni Service",
          "marks": "Vertex Admin Office Alumni Assessment 6",
          "title": "Alumni Scholarship Review List"
        }
      ]
    },
    {
      "name": "AlumniFeeLedger",
      "plural": "Alumni Fee Ledgers",
      "route": "/alumni-fee-ledgers",
      "icon": "Receipt",
      "fields": [
        {
          "name": "feeLedgerCode",
          "label": "Alumni FeeLedger Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Alumni FeeLedger Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Alumni Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Alumni FeeLedger Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "receiptNo",
          "label": "Alumni Receipt Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "amount",
          "label": "Alumni Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentStatus",
          "label": "Alumni Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Alumni Fee Ledgers",
        "createAction": "Manage Alumni FeeLedger",
        "intro": "Alumni Management uses alumni fee ledgers to handle alumni operations with domain-specific tracking.",
        "searchPlaceholder": "Search alumni fee ledgers by code, name, category, owner, or status...",
        "emptyState": "No alumni fee ledgers have been added yet.",
        "successMessage": "Alumni Fee Ledger saved successfully.",
        "validationMessage": "Please enter valid alumni fee ledgers details."
      },
      "seed": [
        {
          "feeLedgerCode": "AFL-2026-0001",
          "name": "Aarav Sharma",
          "category": "Alumni Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "receiptNo": "AFL-2026-0001",
          "amount": 1250,
          "paymentStatus": "Active",
          "title": "Alumni Semester Enrollment File"
        },
        {
          "feeLedgerCode": "AFL-2026-0002",
          "name": "Diya Patel",
          "category": "Alumni Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "receiptNo": "AFL-2026-0002",
          "amount": 2500,
          "paymentStatus": "Pending Review",
          "title": "Alumni Scholarship Review List"
        },
        {
          "feeLedgerCode": "AFL-2026-0003",
          "name": "Rohan Mehta",
          "category": "Alumni Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "receiptNo": "AFL-2026-0003",
          "amount": 3750,
          "paymentStatus": "Approved",
          "title": "Alumni Certificate Issue Queue"
        },
        {
          "feeLedgerCode": "AFL-2026-0004",
          "name": "Ananya Rao",
          "category": "Alumni Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "receiptNo": "AFL-2026-0004",
          "amount": 5000,
          "paymentStatus": "In Progress",
          "title": "Alumni Class 10 Science Batch"
        },
        {
          "feeLedgerCode": "AFL-2026-0005",
          "name": "Kabir Singh",
          "category": "Alumni Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "receiptNo": "AFL-2026-0005",
          "amount": 6250,
          "paymentStatus": "Closed",
          "title": "Alumni Semester Enrollment File"
        },
        {
          "feeLedgerCode": "AFL-2026-0006",
          "name": "Isha Nair",
          "category": "Alumni Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "receiptNo": "AFL-2026-0006",
          "amount": 7500,
          "paymentStatus": "Escalated",
          "title": "Alumni Scholarship Review List"
        }
      ]
    }
  ],
  "workflows": [
    {
      "name": "EnrollLearner",
      "label": "Enroll Learner",
      "description": "Enroll Learner for alumni management with clear steps, ownership, and audit-ready status updates.",
      "route": "/alumni-workflows/enroll-learner",
      "steps": [
        "Verify Admission Details",
        "Assign Batch",
        "Collect Documents",
        "Confirm Enrollment"
      ],
      "actions": [
        "Verify Admission Details",
        "Assign Batch",
        "Collect Documents",
        "Confirm Enrollment"
      ],
      "serviceMethod": "enrollLearner",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "RecordAttendance",
      "label": "Record Attendance",
      "description": "Record Attendance for alumni management with clear steps, ownership, and audit-ready status updates.",
      "route": "/alumni-workflows/record-attendance",
      "steps": [
        "Select Batch",
        "Mark Present Learners",
        "Review Absentees",
        "Save Attendance"
      ],
      "actions": [
        "Select Batch",
        "Mark Present Learners",
        "Review Absentees",
        "Save Attendance"
      ],
      "serviceMethod": "recordAttendance",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "PublishAcademicReport",
      "label": "Publish Academic Report",
      "description": "Publish Academic Report for alumni management with clear steps, ownership, and audit-ready status updates.",
      "route": "/alumni-workflows/publish-academic-report",
      "steps": [
        "Collect Assessments",
        "Calculate Result",
        "Review Performance",
        "Publish Report"
      ],
      "actions": [
        "Collect Assessments",
        "Calculate Result",
        "Review Performance",
        "Publish Report"
      ],
      "serviceMethod": "publishAcademicReport",
      "pluginHook": "generateWorkflowActions"
    }
  ],
  "pluginHooks": [
    "beforeCreateEntity",
    "afterCreateEntity",
    "calculateDerivedFields",
    "generateWorkflowActions",
    "seedDomainData"
  ],
  "theme": {
    "accent": "education-alumni",
    "sidebarTitle": "Alumni Management for education management workflows, dashboard tracking, domain records, reports, and audit history."
  },
  "themeConfig": {
    "projectName": "alumni-management",
    "displayName": "Alumni Management",
    "domain": "education",
    "designTemplateId": "education-split-console",
    "designTemplateName": "Alumni Management Split Console",
    "style": "education-major-project",
    "styleDescription": "Alumni Management layout with education-workflow visuals and domain-specific controls.",
    "colors": {
      "primary": "#2563eb",
      "accent": "#f59e0b",
      "background": "#f8fafc",
      "surface": "#ffffff",
      "muted": "#dbeafe",
      "text": "#111827"
    },
    "radius": "10px",
    "density": "comfortable",
    "vector": "education-workflow",
    "vectorFamily": "education-alumni",
    "illustration": {
      "title": "Alumni Management visual",
      "motifs": [
        "Alumni Learners",
        "Alumni Instructors",
        "Alumni Course Batches",
        "Alumni Assessments"
      ]
    },
    "sidebarVariant": "split-console",
    "cardStyle": "insight-panel",
    "layout": {
      "variant": "split-console"
    }
  },
  "dashboardTitle": "Alumni Management Command Center",
  "dashboardIntro": "Alumni Management shows alumni learners, alumni instructors, alumni course batches, alumni assessments, workflows, alerts, and reports.",
  "workflowPanelTitle": "Alumni Management Workflow Board",
  "tableSearchPlaceholder": "Search alumni learners, alumni instructors, alumni course batches...",
  "emptyState": "No alumni learners found for this filter.",
  "navigationLabels": [
    {
      "to": "/dashboard",
      "label": "Dashboard",
      "icon": "GraduationCap",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/alumni-learners",
      "label": "Alumni Learners",
      "icon": "UsersRound",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/alumni-instructors",
      "label": "Alumni Instructors",
      "icon": "UserRoundCheck",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/alumni-course-batches",
      "label": "Alumni Course Batches",
      "icon": "BookOpen",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/alumni-assessments",
      "label": "Alumni Assessments",
      "icon": "ClipboardCheck",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/alumni-fee-ledgers",
      "label": "Alumni Fee Ledgers",
      "icon": "Receipt",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/alumni-workflows/enroll-learner",
      "label": "Enroll Learner",
      "icon": "ClipboardCheck",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/alumni-workflows/record-attendance",
      "label": "Record Attendance",
      "icon": "ClipboardCheck",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/alumni-workflows/publish-academic-report",
      "label": "Publish Academic Report",
      "icon": "ClipboardCheck",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/reports",
      "label": "Reports",
      "icon": "FileBarChart",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/audit-logs",
      "label": "Audit Trail",
      "icon": "History",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    }
  ],
  "dashboardCards": [
    {
      "key": "domain:AlumniLearner",
      "title": "Total Learners",
      "helper": "count metric from AlumniLearner",
      "sourceEntity": "AlumniLearner",
      "metric": "count",
      "value": "46"
    },
    {
      "key": "domain:AlumniInstructor",
      "title": "Active Instructors",
      "helper": "pendingCount metric from AlumniInstructor",
      "sourceEntity": "AlumniInstructor",
      "metric": "pendingCount",
      "value": "29"
    },
    {
      "key": "domain:AlumniCourseBatch",
      "title": "Open Assessments",
      "helper": "sumValue metric from AlumniCourseBatch",
      "sourceEntity": "AlumniCourseBatch",
      "metric": "sumValue",
      "value": "21"
    },
    {
      "key": "domain:AlumniAssessment",
      "title": "Pending Fees",
      "helper": "todayCount metric from AlumniAssessment",
      "sourceEntity": "AlumniAssessment",
      "metric": "todayCount",
      "value": "33"
    }
  ],
  "domainModules": [
    {
      "title": "Alumni Learners",
      "description": "Alumni Learners module with Alumni Learner Code, Alumni Learner Name, Alumni Category, Education Management Owner.",
      "metric": "39",
      "tone": "blue"
    },
    {
      "title": "Alumni Instructors",
      "description": "Alumni Instructors module with Alumni Instructor Code, Alumni Instructor Name, Alumni Category, Education Management Owner.",
      "metric": "19",
      "tone": "emerald"
    },
    {
      "title": "Alumni Course Batches",
      "description": "Alumni Course Batches module with Alumni CourseBatch Code, Alumni CourseBatch Name, Alumni Category, Education Management Owner.",
      "metric": "33",
      "tone": "amber"
    },
    {
      "title": "Alumni Assessments",
      "description": "Alumni Assessments module with Alumni Assessment Code, Alumni Assessment Name, Alumni Category, Education Management Owner.",
      "metric": "14",
      "tone": "rose"
    },
    {
      "title": "Alumni Fee Ledgers",
      "description": "Alumni Fee Ledgers module with Alumni FeeLedger Code, Alumni FeeLedger Name, Alumni Category, Education Management Owner.",
      "metric": "15",
      "tone": "violet"
    }
  ],
  "workflowSteps": [
    "Verify Admission Details",
    "Assign Batch",
    "Collect Documents",
    "Confirm Enrollment"
  ],
  "quickActions": [
    "Enroll Learner",
    "Record Attendance",
    "Publish Academic Report"
  ],
  "insightPanels": [
    {
      "title": "Enroll Learner",
      "value": "8",
      "description": "Enroll Learner for alumni management with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Record Attendance",
      "value": "20",
      "description": "Record Attendance for alumni management with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Publish Academic Report",
      "value": "7",
      "description": "Publish Academic Report for alumni management with clear steps, ownership, and audit-ready status updates."
    }
  ],
  "formSchema": [
    {
      "name": "learnerCode",
      "label": "Alumni Learner Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true,
      "unique": true
    },
    {
      "name": "name",
      "label": "Alumni Learner Name",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "category",
      "label": "Alumni Category",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "ownerName",
      "label": "Education Management Owner",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "status",
      "label": "Alumni Learner Status",
      "type": "select",
      "required": true,
      "table": true,
      "form": true,
      "options": [
        "Active",
        "Pending Review",
        "Approved",
        "Closed"
      ]
    },
    {
      "name": "rollNo",
      "label": "Alumni Roll Number",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "className",
      "label": "Alumni Class / Batch",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "guardianName",
      "label": "Alumni Guardian Name",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    }
  ],
  "recordPage": {
    "entityName": "AlumniLearner",
    "title": "Alumni Learners",
    "route": "/alumni-learners",
    "createAction": "Add Alumni Learner",
    "intro": "Alumni Management uses alumni learners to handle alumni operations with domain-specific tracking.",
    "searchPlaceholder": "Search alumni learners by code, name, category, owner, or status...",
    "emptyState": "No alumni learners have been added yet.",
    "fields": [
      {
        "name": "learnerCode",
        "label": "Alumni Learner Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Alumni Learner Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Alumni Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Education Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Alumni Learner Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "rollNo",
        "label": "Alumni Roll Number",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "className",
        "label": "Alumni Class / Batch",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "guardianName",
        "label": "Alumni Guardian Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      }
    ],
    "columns": [
      {
        "key": "learnerCode",
        "label": "Alumni Learner Code"
      },
      {
        "key": "name",
        "label": "Alumni Learner Name"
      },
      {
        "key": "category",
        "label": "Alumni Category"
      },
      {
        "key": "ownerName",
        "label": "Education Management Owner"
      },
      {
        "key": "status",
        "label": "Alumni Learner Status"
      },
      {
        "key": "rollNo",
        "label": "Alumni Roll Number"
      },
      {
        "key": "className",
        "label": "Alumni Class / Batch"
      },
      {
        "key": "guardianName",
        "label": "Alumni Guardian Name"
      }
    ]
  },
  "transactionPage": {
    "entityName": "AlumniInstructor",
    "title": "Alumni Instructors",
    "route": "/alumni-instructors",
    "createAction": "Manage Alumni Instructor",
    "intro": "Alumni Management uses alumni instructors to handle alumni operations with domain-specific tracking.",
    "searchPlaceholder": "Search alumni instructors by code, name, category, owner, or status...",
    "emptyState": "No alumni instructors have been added yet.",
    "fields": [
      {
        "name": "instructorCode",
        "label": "Alumni Instructor Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Alumni Instructor Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Alumni Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Education Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Alumni Instructor Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "employeeNo",
        "label": "Alumni Employee Number",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "subject",
        "label": "Alumni Subject",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "department",
        "label": "Alumni Department",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending",
          "Approved",
          "Closed"
        ]
      }
    ],
    "columns": [
      {
        "key": "instructorCode",
        "label": "Alumni Instructor Code"
      },
      {
        "key": "name",
        "label": "Alumni Instructor Name"
      },
      {
        "key": "category",
        "label": "Alumni Category"
      },
      {
        "key": "ownerName",
        "label": "Education Management Owner"
      },
      {
        "key": "status",
        "label": "Alumni Instructor Status"
      },
      {
        "key": "employeeNo",
        "label": "Alumni Employee Number"
      },
      {
        "key": "subject",
        "label": "Alumni Subject"
      },
      {
        "key": "department",
        "label": "Alumni Department"
      }
    ]
  },
  "entityPages": {
    "AlumniLearner": {
      "entityName": "AlumniLearner",
      "title": "Alumni Learners",
      "route": "/alumni-learners",
      "createAction": "Add Alumni Learner",
      "intro": "Alumni Management uses alumni learners to handle alumni operations with domain-specific tracking.",
      "searchPlaceholder": "Search alumni learners by code, name, category, owner, or status...",
      "emptyState": "No alumni learners have been added yet.",
      "fields": [
        {
          "name": "learnerCode",
          "label": "Alumni Learner Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Alumni Learner Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Alumni Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Alumni Learner Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "rollNo",
          "label": "Alumni Roll Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "className",
          "label": "Alumni Class / Batch",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "guardianName",
          "label": "Alumni Guardian Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "learnerCode",
          "label": "Alumni Learner Code"
        },
        {
          "key": "name",
          "label": "Alumni Learner Name"
        },
        {
          "key": "category",
          "label": "Alumni Category"
        },
        {
          "key": "ownerName",
          "label": "Education Management Owner"
        },
        {
          "key": "status",
          "label": "Alumni Learner Status"
        },
        {
          "key": "rollNo",
          "label": "Alumni Roll Number"
        },
        {
          "key": "className",
          "label": "Alumni Class / Batch"
        },
        {
          "key": "guardianName",
          "label": "Alumni Guardian Name"
        }
      ]
    },
    "AlumniInstructor": {
      "entityName": "AlumniInstructor",
      "title": "Alumni Instructors",
      "route": "/alumni-instructors",
      "createAction": "Manage Alumni Instructor",
      "intro": "Alumni Management uses alumni instructors to handle alumni operations with domain-specific tracking.",
      "searchPlaceholder": "Search alumni instructors by code, name, category, owner, or status...",
      "emptyState": "No alumni instructors have been added yet.",
      "fields": [
        {
          "name": "instructorCode",
          "label": "Alumni Instructor Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Alumni Instructor Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Alumni Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Alumni Instructor Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "employeeNo",
          "label": "Alumni Employee Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "subject",
          "label": "Alumni Subject",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "department",
          "label": "Alumni Department",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "instructorCode",
          "label": "Alumni Instructor Code"
        },
        {
          "key": "name",
          "label": "Alumni Instructor Name"
        },
        {
          "key": "category",
          "label": "Alumni Category"
        },
        {
          "key": "ownerName",
          "label": "Education Management Owner"
        },
        {
          "key": "status",
          "label": "Alumni Instructor Status"
        },
        {
          "key": "employeeNo",
          "label": "Alumni Employee Number"
        },
        {
          "key": "subject",
          "label": "Alumni Subject"
        },
        {
          "key": "department",
          "label": "Alumni Department"
        }
      ]
    },
    "AlumniCourseBatch": {
      "entityName": "AlumniCourseBatch",
      "title": "Alumni Course Batches",
      "route": "/alumni-course-batches",
      "createAction": "Manage Alumni CourseBatch",
      "intro": "Alumni Management uses alumni course batches to handle alumni operations with domain-specific tracking.",
      "searchPlaceholder": "Search alumni course batches by code, name, category, owner, or status...",
      "emptyState": "No alumni course batches have been added yet.",
      "fields": [
        {
          "name": "courseBatchCode",
          "label": "Alumni CourseBatch Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Alumni CourseBatch Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Alumni Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Alumni CourseBatch Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "batchCode",
          "label": "Alumni Batch Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "courseName",
          "label": "Alumni Course Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "schedule",
          "label": "Alumni Schedule",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "courseBatchCode",
          "label": "Alumni CourseBatch Code"
        },
        {
          "key": "name",
          "label": "Alumni CourseBatch Name"
        },
        {
          "key": "category",
          "label": "Alumni Category"
        },
        {
          "key": "ownerName",
          "label": "Education Management Owner"
        },
        {
          "key": "status",
          "label": "Alumni CourseBatch Status"
        },
        {
          "key": "batchCode",
          "label": "Alumni Batch Code"
        },
        {
          "key": "courseName",
          "label": "Alumni Course Name"
        },
        {
          "key": "schedule",
          "label": "Alumni Schedule"
        }
      ]
    },
    "AlumniAssessment": {
      "entityName": "AlumniAssessment",
      "title": "Alumni Assessments",
      "route": "/alumni-assessments",
      "createAction": "Manage Alumni Assessment",
      "intro": "Alumni Management uses alumni assessments to handle alumni operations with domain-specific tracking.",
      "searchPlaceholder": "Search alumni assessments by code, name, category, owner, or status...",
      "emptyState": "No alumni assessments have been added yet.",
      "fields": [
        {
          "name": "assessmentCode",
          "label": "Alumni Assessment Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Alumni Assessment Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Alumni Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Alumni Assessment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "assessmentNo",
          "label": "Alumni Assessment Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "assessmentType",
          "label": "Alumni Assessment Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "marks",
          "label": "Alumni Marks",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "assessmentCode",
          "label": "Alumni Assessment Code"
        },
        {
          "key": "name",
          "label": "Alumni Assessment Name"
        },
        {
          "key": "category",
          "label": "Alumni Category"
        },
        {
          "key": "ownerName",
          "label": "Education Management Owner"
        },
        {
          "key": "status",
          "label": "Alumni Assessment Status"
        },
        {
          "key": "assessmentNo",
          "label": "Alumni Assessment Number"
        },
        {
          "key": "assessmentType",
          "label": "Alumni Assessment Type"
        },
        {
          "key": "marks",
          "label": "Alumni Marks"
        }
      ]
    },
    "AlumniFeeLedger": {
      "entityName": "AlumniFeeLedger",
      "title": "Alumni Fee Ledgers",
      "route": "/alumni-fee-ledgers",
      "createAction": "Manage Alumni FeeLedger",
      "intro": "Alumni Management uses alumni fee ledgers to handle alumni operations with domain-specific tracking.",
      "searchPlaceholder": "Search alumni fee ledgers by code, name, category, owner, or status...",
      "emptyState": "No alumni fee ledgers have been added yet.",
      "fields": [
        {
          "name": "feeLedgerCode",
          "label": "Alumni FeeLedger Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Alumni FeeLedger Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Alumni Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Alumni FeeLedger Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "receiptNo",
          "label": "Alumni Receipt Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "amount",
          "label": "Alumni Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentStatus",
          "label": "Alumni Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "feeLedgerCode",
          "label": "Alumni FeeLedger Code"
        },
        {
          "key": "name",
          "label": "Alumni FeeLedger Name"
        },
        {
          "key": "category",
          "label": "Alumni Category"
        },
        {
          "key": "ownerName",
          "label": "Education Management Owner"
        },
        {
          "key": "status",
          "label": "Alumni FeeLedger Status"
        },
        {
          "key": "receiptNo",
          "label": "Alumni Receipt Number"
        },
        {
          "key": "amount",
          "label": "Alumni Amount"
        },
        {
          "key": "paymentStatus",
          "label": "Alumni Payment Status"
        }
      ]
    }
  },
  "reportSections": [
    {
      "heading": "Project Overview",
      "description": "A student-ready alumni management generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation."
    },
    {
      "heading": "Demo Use Cases",
      "description": "Manage alumni learners for Alumni Management, Track alumni instructors and operational ownership, Run enroll learner workflow, Generate alumni reports and audit history"
    },
    {
      "heading": "Learning Outcomes",
      "description": "Alumni Management domain modelling, Education Management CRUD and dashboard design, Alumni workflow automation, Student-ready documentation, screenshots, and Docker deployment"
    }
  ],
  "docs": {
    "problemStatement": "Alumni Management needs a focused system for alumni learners, alumni instructors, alumni course batches, alumni assessments, workflows, reports, and audit visibility instead of manual spreadsheets.",
    "learningOutcomes": [
      "Alumni Management domain modelling",
      "Education Management CRUD and dashboard design",
      "Alumni workflow automation",
      "Student-ready documentation, screenshots, and Docker deployment"
    ]
  }
};
