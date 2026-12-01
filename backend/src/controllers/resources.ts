import { ResourceConfig } from "./crud";

const ADMIN = ["headmaster"];
const ACAD = ["headmaster", "academic_master"];
const WORKSHOP = ["headmaster", "hod", "storekeeper"];

export const resources: Record<string, ResourceConfig> = {
  staff: {
    table: "staff", writeRoles: ADMIN, search: ["t.full_name", "t.employment_code", "t.department", "t.designation"], filters: ["category"],
    columns: ["employment_code", "full_name", "designation", "category", "department", "qualification", "phone", "email", "gender", "date_employed"],
    orderBy: "t.employment_code",
  },
  trades: {
    table: "trades", writeRoles: ["headmaster", "hod"], orderBy: "t.code",
    columns: ["code", "name", "description", "capacity", "workshop_bay", "chief_instructor_id"],
    select: `SELECT t.*, s.full_name AS chief_instructor, (SELECT COUNT(*)::int FROM students st WHERE st.trade_id=t.id AND st.status='Active') AS enrolled
             FROM trades t LEFT JOIN staff s ON s.id=t.chief_instructor_id`,
  },
  classes: {
    table: "classes", writeRoles: ACAD, orderBy: "t.form_level, t.name",
    columns: ["name", "form_level", "stream", "combination", "class_teacher_id", "capacity"],
    select: `SELECT t.*, s.full_name AS class_teacher, (SELECT COUNT(*)::int FROM students st WHERE st.class_id=t.id AND st.status='Active') AS enrolled
             FROM classes t LEFT JOIN staff s ON s.id=t.class_teacher_id`,
  },
  subjects: {
    table: "subjects", writeRoles: ACAD, orderBy: "t.code", search: ["t.name", "t.code"], filters: ["category"],
    columns: ["code", "name", "category", "is_practical"],
  },
  students: {
    table: "students", writeRoles: ACAD, orderBy: "t.admission_no",
    search: ["t.first_name", "t.last_name", "t.admission_no", "t.necta_reg_no"], filters: ["class_id", "trade_id", "boarding_status", "status", "gender"],
    columns: ["admission_no", "necta_reg_no", "psle_index_no", "psle_score", "first_name", "middle_name", "last_name", "gender", "date_of_birth", "class_id", "trade_id", "boarding_status", "guardian_name", "guardian_phone", "guardian_relation", "home_region", "blood_group", "medical_alerts", "status", "admission_date"],
    select: `SELECT t.*, CONCAT_WS(' ', t.first_name, t.middle_name, t.last_name) AS full_name, c.name AS class_name, tr.name AS trade_name, tr.code AS trade_code,
               h.name AS hostel_name, hr.room_no, b.bed_no
             FROM students t LEFT JOIN classes c ON c.id=t.class_id LEFT JOIN trades tr ON tr.id=t.trade_id
             LEFT JOIN bed_allocations b ON b.student_id=t.id LEFT JOIN hostel_rooms hr ON hr.id=b.room_id LEFT JOIN hostels h ON h.id=hr.hostel_id`,
  },
  inventory: {
    table: "inventory_items", writeRoles: WORKSHOP, orderBy: "t.asset_tag",
    search: ["t.name", "t.asset_tag", "t.serial_no"], filters: ["category", "condition", "trade_id"],
    columns: ["asset_tag", "name", "category", "serial_no", "trade_id", "location", "quantity", "available", "condition", "acquired_on"],
    select: `SELECT t.*, tr.code AS trade_code FROM inventory_items t LEFT JOIN trades tr ON tr.id=t.trade_id`,
  },
  timetable: {
    table: "timetable", writeRoles: ACAD, filters: ["class_id", "day_of_week"],
    orderBy: "array_position(ARRAY['Monday','Tuesday','Wednesday','Thursday','Friday']::varchar[], t.day_of_week), t.start_time",
    columns: ["class_id", "subject_id", "staff_id", "day_of_week", "start_time", "end_time", "venue"],
    select: `SELECT t.*, c.name AS class_name, s.name AS subject_name, s.code AS subject_code, st.full_name AS instructor
             FROM timetable t JOIN classes c ON c.id=t.class_id JOIN subjects s ON s.id=t.subject_id LEFT JOIN staff st ON st.id=t.staff_id`,
  },
  exams: {
    table: "exams", writeRoles: ACAD,
    columns: ["name", "exam_type", "term", "academic_year", "start_date"],
  },
  results: {
    table: "exam_results", writeRoles: [...ACAD, "hod", "instructor"], filters: ["exam_id", "student_id", "subject_id"],
    orderBy: "st.admission_no, s.code",
    columns: ["exam_id", "student_id", "subject_id", "ca_score", "exam_score", "practical_score", "remarks"],
    select: `SELECT t.*, (t.ca_score + t.exam_score) AS total, s.name AS subject_name, s.code AS subject_code,
               CONCAT_WS(' ', st.first_name, st.last_name) AS student_name, st.admission_no, e.name AS exam_name
             FROM exam_results t JOIN subjects s ON s.id=t.subject_id JOIN students st ON st.id=t.student_id JOIN exams e ON e.id=t.exam_id`,
  },
  hostels: {
    table: "hostels", writeRoles: ["headmaster", "matron"], orderBy: "t.name",
    columns: ["name", "gender", "warden", "description"],
    select: `SELECT t.*, COALESCE((SELECT SUM(capacity)::int FROM hostel_rooms r WHERE r.hostel_id=t.id),0) AS capacity,
               (SELECT COUNT(*)::int FROM bed_allocations b JOIN hostel_rooms r ON r.id=b.room_id WHERE r.hostel_id=t.id) AS occupied
             FROM hostels t`,
  },
  rooms: {
    table: "hostel_rooms", writeRoles: ["headmaster", "matron"], filters: ["hostel_id"], orderBy: "h.name, t.room_no",
    columns: ["hostel_id", "room_no", "floor", "capacity"],
    select: `SELECT t.*, h.name AS hostel_name, h.gender, (SELECT COUNT(*)::int FROM bed_allocations b WHERE b.room_id=t.id) AS occupied
             FROM hostel_rooms t JOIN hostels h ON h.id=t.hostel_id`,
  },
  books: {
    table: "books", writeRoles: ["headmaster", "librarian"], orderBy: "t.title",
    search: ["t.title", "t.author", "t.isbn", "t.barcode"], filters: ["category", "trade_id"],
    columns: ["isbn", "title", "author", "edition", "barcode", "shelf", "category", "trade_id", "quantity", "available"],
    select: `SELECT t.*, tr.code AS trade_code FROM books t LEFT JOIN trades tr ON tr.id=t.trade_id`,
  },
  certificates: {
    table: "certificates", writeRoles: ["headmaster"],
    columns: ["certificate_no", "student_id", "division", "competence", "conduct", "date_of_leaving", "issued_by"],
    select: `SELECT t.*, CONCAT_WS(' ', s.first_name, s.middle_name, s.last_name) AS student_name, s.admission_no, s.necta_reg_no, s.gender,
               s.date_of_birth, s.admission_date, tr.name AS trade_name
             FROM certificates t JOIN students s ON s.id=t.student_id LEFT JOIN trades tr ON tr.id=s.trade_id`,
  },
  grants: {
    table: "grants", writeRoles: ["headmaster", "bursar"], orderBy: "t.received_on DESC",
    columns: ["reference_no", "source", "category", "amount", "received_on", "description"],
    select: `SELECT t.*, COALESCE((SELECT SUM(amount) FROM expenditures e WHERE e.grant_id=t.id AND e.status='Approved'),0) AS spent
             FROM grants t`,
  },
  expenditures: {
    table: "expenditures", writeRoles: ["headmaster", "bursar"], orderBy: "t.spent_on DESC", filters: ["grant_id", "status"],
    columns: ["voucher_no", "grant_id", "description", "amount", "spent_on", "approved_by", "status"],
    select: `SELECT t.*, g.reference_no AS grant_ref, g.category AS grant_category FROM expenditures t JOIN grants g ON g.id=t.grant_id`,
  },
  notices: {
    table: "notices", writeRoles: ["headmaster", "academic_master", "hod"], orderBy: "t.posted_on DESC, t.id DESC", filters: ["category"],
    columns: ["title", "body", "category", "audience", "is_urgent", "posted_by", "posted_on"],
  },
};
