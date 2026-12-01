export interface Field{name:string;type:string;required?:boolean;options?:string[];ref?:string;default?:string|number|boolean;min?:number;max?:number;step?:string}
export interface Resource{key:string;title:string;fields:Field[];columns:string[];roles:string[];filters:string[]}
export const resources:Resource[]=[
  {
    "key": "staff",
    "title": "Staff & Instructors",
    "fields": [
      {
        "name": "employment_code",
        "required": true,
        "type": "text"
      },
      {
        "name": "full_name",
        "required": true,
        "type": "text"
      },
      {
        "name": "designation",
        "required": true,
        "type": "text"
      },
      {
        "name": "category",
        "required": false,
        "type": "select",
        "options": [
          "Teaching",
          "Workshop",
          "Administrative",
          "Medical",
          "Support"
        ],
        "default": "Teaching"
      },
      {
        "name": "department",
        "required": false,
        "type": "text"
      },
      {
        "name": "qualification",
        "required": false,
        "type": "text"
      },
      {
        "name": "phone",
        "required": false,
        "type": "text"
      },
      {
        "name": "email",
        "required": false,
        "type": "text"
      },
      {
        "name": "gender",
        "required": false,
        "type": "select",
        "options": [
          "M",
          "F"
        ]
      },
      {
        "name": "date_employed",
        "required": false,
        "type": "date"
      }
    ],
    "columns": [
      "employment_code",
      "full_name",
      "designation",
      "department",
      "phone"
    ],
    "roles": [
      "headmaster"
    ],
    "filters": [
      "category"
    ]
  },
  {
    "key": "trades",
    "title": "Technical Trades",
    "fields": [
      {
        "name": "code",
        "required": true,
        "type": "text"
      },
      {
        "name": "name",
        "required": true,
        "type": "text"
      },
      {
        "name": "description",
        "required": false,
        "type": "textarea"
      },
      {
        "name": "capacity",
        "required": false,
        "type": "number",
        "step": "1",
        "min": 1,
        "default": 60
      },
      {
        "name": "workshop_bay",
        "required": false,
        "type": "text"
      },
      {
        "name": "chief_instructor_id",
        "required": false,
        "type": "ref",
        "step": "1",
        "ref": "staff"
      }
    ],
    "columns": [
      "code",
      "name",
      "chief_instructor",
      "workshop_bay",
      "enrolled",
      "capacity"
    ],
    "roles": [
      "headmaster",
      "hod"
    ],
    "filters": []
  },
  {
    "key": "classes",
    "title": "Classes",
    "fields": [
      {
        "name": "name",
        "required": true,
        "type": "text"
      },
      {
        "name": "form_level",
        "required": true,
        "type": "number",
        "step": "1",
        "min": 1,
        "max": 6
      },
      {
        "name": "stream",
        "required": false,
        "type": "text"
      },
      {
        "name": "combination",
        "required": false,
        "type": "text"
      },
      {
        "name": "class_teacher_id",
        "required": false,
        "type": "ref",
        "step": "1",
        "ref": "staff"
      },
      {
        "name": "capacity",
        "required": false,
        "type": "number",
        "step": "1",
        "min": 1,
        "default": 45
      }
    ],
    "columns": [
      "name",
      "form_level",
      "combination",
      "class_teacher",
      "enrolled",
      "capacity"
    ],
    "roles": [
      "headmaster",
      "academic_master"
    ],
    "filters": []
  },
  {
    "key": "subjects",
    "title": "Subjects",
    "fields": [
      {
        "name": "code",
        "required": true,
        "type": "text"
      },
      {
        "name": "name",
        "required": true,
        "type": "text"
      },
      {
        "name": "category",
        "required": true,
        "type": "select",
        "options": [
          "Workshop Practical",
          "Engineering Science",
          "Technical Theory",
          "General Science",
          "General Studies"
        ]
      },
      {
        "name": "is_practical",
        "required": false,
        "type": "checkbox",
        "default": false
      }
    ],
    "columns": [
      "code",
      "name",
      "category",
      "is_practical"
    ],
    "roles": [
      "headmaster",
      "academic_master"
    ],
    "filters": [
      "category"
    ]
  },
  {
    "key": "students",
    "title": "Students",
    "fields": [
      {
        "name": "admission_no",
        "required": true,
        "type": "text"
      },
      {
        "name": "necta_reg_no",
        "required": false,
        "type": "text"
      },
      {
        "name": "psle_index_no",
        "required": false,
        "type": "text"
      },
      {
        "name": "psle_score",
        "required": false,
        "type": "number",
        "step": "1",
        "min": 0
      },
      {
        "name": "first_name",
        "required": true,
        "type": "text"
      },
      {
        "name": "middle_name",
        "required": false,
        "type": "text"
      },
      {
        "name": "last_name",
        "required": true,
        "type": "text"
      },
      {
        "name": "gender",
        "required": true,
        "type": "select",
        "options": [
          "M",
          "F"
        ]
      },
      {
        "name": "date_of_birth",
        "required": false,
        "type": "date"
      },
      {
        "name": "class_id",
        "required": false,
        "type": "ref",
        "step": "1",
        "ref": "classes"
      },
      {
        "name": "trade_id",
        "required": false,
        "type": "ref",
        "step": "1",
        "ref": "trades"
      },
      {
        "name": "boarding_status",
        "required": false,
        "type": "select",
        "options": [
          "Boarder",
          "Day Scholar"
        ],
        "default": "Boarder"
      },
      {
        "name": "guardian_name",
        "required": false,
        "type": "text"
      },
      {
        "name": "guardian_phone",
        "required": false,
        "type": "text"
      },
      {
        "name": "guardian_relation",
        "required": false,
        "type": "text"
      },
      {
        "name": "home_region",
        "required": false,
        "type": "text"
      },
      {
        "name": "blood_group",
        "required": false,
        "type": "text"
      },
      {
        "name": "medical_alerts",
        "required": false,
        "type": "textarea"
      },
      {
        "name": "status",
        "required": false,
        "type": "select",
        "options": [
          "Active",
          "Graduated",
          "Transferred",
          "Suspended"
        ],
        "default": "Active"
      },
      {
        "name": "admission_date",
        "required": false,
        "type": "date",
        "default": "today"
      }
    ],
    "columns": [
      "admission_no",
      "full_name",
      "class_name",
      "trade_code",
      "boarding_status",
      "guardian_phone",
      "status"
    ],
    "roles": [
      "headmaster",
      "academic_master"
    ],
    "filters": [
      "class_id",
      "trade_id",
      "boarding_status",
      "status",
      "gender"
    ]
  },
  {
    "key": "inventory",
    "title": "Workshop Inventory",
    "fields": [
      {
        "name": "asset_tag",
        "required": true,
        "type": "text"
      },
      {
        "name": "name",
        "required": true,
        "type": "text"
      },
      {
        "name": "category",
        "required": true,
        "type": "select",
        "options": [
          "Heavy Machinery",
          "Hand Tool",
          "Testing Instrument",
          "Consumable"
        ]
      },
      {
        "name": "serial_no",
        "required": false,
        "type": "text"
      },
      {
        "name": "trade_id",
        "required": false,
        "type": "ref",
        "step": "1",
        "ref": "trades"
      },
      {
        "name": "location",
        "required": false,
        "type": "text"
      },
      {
        "name": "quantity",
        "required": false,
        "type": "number",
        "step": "1",
        "min": 0,
        "default": 1
      },
      {
        "name": "available",
        "required": false,
        "type": "number",
        "step": "1",
        "min": 0,
        "default": 1
      },
      {
        "name": "condition",
        "required": false,
        "type": "select",
        "options": [
          "Operational",
          "Maintenance Required",
          "Out of Service"
        ],
        "default": "Operational"
      },
      {
        "name": "acquired_on",
        "required": false,
        "type": "date"
      }
    ],
    "columns": [
      "asset_tag",
      "name",
      "trade_code",
      "category",
      "available",
      "quantity",
      "condition"
    ],
    "roles": [
      "headmaster",
      "hod",
      "storekeeper"
    ],
    "filters": [
      "category",
      "condition",
      "trade_id"
    ]
  },
  {
    "key": "timetable",
    "title": "Timetable",
    "fields": [
      {
        "name": "class_id",
        "required": true,
        "type": "ref",
        "step": "1",
        "ref": "classes"
      },
      {
        "name": "subject_id",
        "required": true,
        "type": "ref",
        "step": "1",
        "ref": "subjects"
      },
      {
        "name": "staff_id",
        "required": false,
        "type": "ref",
        "step": "1",
        "ref": "staff"
      },
      {
        "name": "day_of_week",
        "required": true,
        "type": "select",
        "options": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday"
        ]
      },
      {
        "name": "start_time",
        "required": true,
        "type": "time"
      },
      {
        "name": "end_time",
        "required": true,
        "type": "time"
      },
      {
        "name": "venue",
        "required": false,
        "type": "text"
      }
    ],
    "columns": [
      "day_of_week",
      "start_time",
      "end_time",
      "class_name",
      "subject_name",
      "instructor",
      "venue"
    ],
    "roles": [
      "headmaster",
      "academic_master"
    ],
    "filters": [
      "class_id",
      "day_of_week"
    ]
  },
  {
    "key": "exams",
    "title": "Examinations",
    "fields": [
      {
        "name": "name",
        "required": true,
        "type": "text"
      },
      {
        "name": "exam_type",
        "required": true,
        "type": "select",
        "options": [
          "Continuous Assessment",
          "Midterm",
          "Terminal",
          "Annual",
          "Mock"
        ]
      },
      {
        "name": "term",
        "required": false,
        "type": "select",
        "step": "1",
        "options": [
          "1",
          "2"
        ],
        "default": 1
      },
      {
        "name": "academic_year",
        "required": true,
        "type": "text"
      },
      {
        "name": "start_date",
        "required": false,
        "type": "date"
      }
    ],
    "columns": [
      "name",
      "exam_type",
      "term",
      "academic_year",
      "start_date"
    ],
    "roles": [
      "headmaster",
      "academic_master"
    ],
    "filters": []
  },
  {
    "key": "results",
    "title": "Marks Register",
    "fields": [
      {
        "name": "exam_id",
        "required": true,
        "type": "ref",
        "step": "1",
        "ref": "exams"
      },
      {
        "name": "student_id",
        "required": true,
        "type": "ref",
        "step": "1",
        "ref": "students"
      },
      {
        "name": "subject_id",
        "required": true,
        "type": "ref",
        "step": "1",
        "ref": "subjects"
      },
      {
        "name": "ca_score",
        "required": false,
        "type": "number",
        "step": "0.01",
        "min": 0,
        "max": 40,
        "default": 0
      },
      {
        "name": "exam_score",
        "required": false,
        "type": "number",
        "step": "0.01",
        "min": 0,
        "max": 60,
        "default": 0
      },
      {
        "name": "practical_score",
        "required": false,
        "type": "number",
        "step": "0.01",
        "min": 0,
        "max": 100
      },
      {
        "name": "remarks",
        "required": false,
        "type": "textarea"
      }
    ],
    "columns": [
      "student_name",
      "subject_name",
      "exam_name",
      "ca_score",
      "exam_score",
      "practical_score",
      "total"
    ],
    "roles": [
      "headmaster",
      "academic_master",
      "hod",
      "instructor"
    ],
    "filters": [
      "exam_id",
      "student_id",
      "subject_id"
    ]
  },
  {
    "key": "hostels",
    "title": "Boarding Halls",
    "fields": [
      {
        "name": "name",
        "required": true,
        "type": "text"
      },
      {
        "name": "gender",
        "required": true,
        "type": "select",
        "options": [
          "M",
          "F"
        ]
      },
      {
        "name": "warden",
        "required": false,
        "type": "text"
      },
      {
        "name": "description",
        "required": false,
        "type": "textarea"
      }
    ],
    "columns": [
      "name",
      "gender",
      "warden",
      "occupied",
      "capacity"
    ],
    "roles": [
      "headmaster",
      "matron"
    ],
    "filters": []
  },
  {
    "key": "rooms",
    "title": "Hostel Rooms",
    "fields": [
      {
        "name": "hostel_id",
        "required": true,
        "type": "ref",
        "step": "1",
        "ref": "hostels"
      },
      {
        "name": "room_no",
        "required": true,
        "type": "text"
      },
      {
        "name": "floor",
        "required": false,
        "type": "number",
        "step": "1",
        "min": 0,
        "default": 0
      },
      {
        "name": "capacity",
        "required": false,
        "type": "number",
        "step": "1",
        "min": 1,
        "default": 8
      }
    ],
    "columns": [
      "hostel_name",
      "room_no",
      "floor",
      "occupied",
      "capacity"
    ],
    "roles": [
      "headmaster",
      "matron"
    ],
    "filters": [
      "hostel_id"
    ]
  },
  {
    "key": "books",
    "title": "Library Catalogue",
    "fields": [
      {
        "name": "isbn",
        "required": false,
        "type": "text"
      },
      {
        "name": "title",
        "required": true,
        "type": "text"
      },
      {
        "name": "author",
        "required": false,
        "type": "text"
      },
      {
        "name": "edition",
        "required": false,
        "type": "text"
      },
      {
        "name": "barcode",
        "required": false,
        "type": "text"
      },
      {
        "name": "shelf",
        "required": false,
        "type": "text"
      },
      {
        "name": "category",
        "required": false,
        "type": "text",
        "default": "Technical Manual"
      },
      {
        "name": "trade_id",
        "required": false,
        "type": "ref",
        "step": "1",
        "ref": "trades"
      },
      {
        "name": "quantity",
        "required": false,
        "type": "number",
        "step": "1",
        "min": 0,
        "default": 1
      },
      {
        "name": "available",
        "required": false,
        "type": "number",
        "step": "1",
        "min": 0,
        "default": 1
      }
    ],
    "columns": [
      "barcode",
      "title",
      "author",
      "shelf",
      "available",
      "quantity"
    ],
    "roles": [
      "headmaster",
      "librarian"
    ],
    "filters": [
      "category",
      "trade_id"
    ]
  },
  {
    "key": "certificates",
    "title": "Leaving Certificates",
    "fields": [
      {
        "name": "certificate_no",
        "required": true,
        "type": "text"
      },
      {
        "name": "student_id",
        "required": true,
        "type": "ref",
        "step": "1",
        "ref": "students"
      },
      {
        "name": "division",
        "required": true,
        "type": "select",
        "options": [
          "I",
          "II",
          "III",
          "IV",
          "0"
        ]
      },
      {
        "name": "competence",
        "required": false,
        "type": "text"
      },
      {
        "name": "conduct",
        "required": false,
        "type": "text",
        "default": "Very Good"
      },
      {
        "name": "date_of_leaving",
        "required": false,
        "type": "date",
        "default": "today"
      },
      {
        "name": "issued_by",
        "required": false,
        "type": "text"
      }
    ],
    "columns": [
      "certificate_no",
      "student_name",
      "division",
      "competence",
      "date_of_leaving"
    ],
    "roles": [
      "headmaster"
    ],
    "filters": []
  },
  {
    "key": "grants",
    "title": "Government Grants",
    "fields": [
      {
        "name": "reference_no",
        "required": true,
        "type": "text"
      },
      {
        "name": "source",
        "required": true,
        "type": "select",
        "options": [
          "TAMISEMI",
          "MoEST",
          "Development Partner",
          "Other Government"
        ]
      },
      {
        "name": "category",
        "required": true,
        "type": "select",
        "options": [
          "Capitation Grant",
          "Workshop & Machinery Rehabilitation",
          "Boarding & Food Subsidy",
          "Science & Chemical Consumables",
          "Free Education Operational Fund"
        ]
      },
      {
        "name": "amount",
        "required": true,
        "type": "number",
        "step": "0.01",
        "min": 0.01
      },
      {
        "name": "received_on",
        "required": false,
        "type": "date",
        "default": "today"
      },
      {
        "name": "description",
        "required": false,
        "type": "textarea"
      }
    ],
    "columns": [
      "reference_no",
      "source",
      "category",
      "amount",
      "spent",
      "received_on"
    ],
    "roles": [
      "headmaster",
      "bursar"
    ],
    "filters": []
  },
  {
    "key": "expenditures",
    "title": "Expenditures",
    "fields": [
      {
        "name": "voucher_no",
        "required": true,
        "type": "text"
      },
      {
        "name": "grant_id",
        "required": true,
        "type": "ref",
        "step": "1",
        "ref": "grants"
      },
      {
        "name": "description",
        "required": true,
        "type": "textarea"
      },
      {
        "name": "amount",
        "required": true,
        "type": "number",
        "step": "0.01",
        "min": 0.01
      },
      {
        "name": "spent_on",
        "required": false,
        "type": "date",
        "default": "today"
      },
      {
        "name": "approved_by",
        "required": false,
        "type": "text"
      },
      {
        "name": "status",
        "required": false,
        "type": "select",
        "options": [
          "Pending",
          "Approved",
          "Rejected"
        ],
        "default": "Approved"
      }
    ],
    "columns": [
      "voucher_no",
      "grant_ref",
      "description",
      "amount",
      "spent_on",
      "status"
    ],
    "roles": [
      "headmaster",
      "bursar"
    ],
    "filters": [
      "grant_id",
      "status"
    ]
  },
  {
    "key": "notices",
    "title": "Notice Board",
    "fields": [
      {
        "name": "title",
        "required": true,
        "type": "text"
      },
      {
        "name": "body",
        "required": true,
        "type": "textarea"
      },
      {
        "name": "category",
        "required": true,
        "type": "select",
        "options": [
          "Workshop Safety Alert",
          "Government Circular",
          "Academic Notice",
          "General Info"
        ]
      },
      {
        "name": "audience",
        "required": false,
        "type": "select",
        "options": [
          "All School",
          "Instructors",
          "Boarding Students",
          "Examination Classes"
        ],
        "default": "All School"
      },
      {
        "name": "is_urgent",
        "required": false,
        "type": "checkbox",
        "default": false
      },
      {
        "name": "posted_by",
        "required": false,
        "type": "text"
      },
      {
        "name": "posted_on",
        "required": false,
        "type": "date",
        "default": "today"
      }
    ],
    "columns": [
      "title",
      "category",
      "audience",
      "posted_on",
      "is_urgent"
    ],
    "roles": [
      "headmaster",
      "academic_master",
      "hod"
    ],
    "filters": [
      "category"
    ]
  }
];
export const resource=(key:string)=>{const d=resources.find(r=>r.key===key);if(!d)throw new Error("Unknown module");return d;};
