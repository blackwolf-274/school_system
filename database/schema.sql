-- Tanga Technical Secondary School Management System - PostgreSQL schema
-- Government school: no student fee tables exist by design (Elimu Bure).
CREATE EXTENSION IF NOT EXISTS pgcrypto;

DROP TABLE IF EXISTS expenditures, grants, notices, certificates, book_loans, books,
  bed_allocations, hostel_rooms, hostels, attendance, exam_results, exams, timetable,
  tool_loans, inventory_items, students, subjects, classes, trades, staff, users,
  academic_years CASCADE;

CREATE TABLE academic_years (
  id SERIAL PRIMARY KEY, name VARCHAR(20) UNIQUE NOT NULL,
  start_date DATE NOT NULL, end_date DATE NOT NULL, is_current BOOLEAN DEFAULT FALSE
);

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  full_name VARCHAR(120) NOT NULL,
  role VARCHAR(30) NOT NULL CHECK (role IN ('super_admin','headmaster','academic_master','hod','instructor','storekeeper','librarian','matron','bursar')),
  department VARCHAR(120),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE staff (
  id SERIAL PRIMARY KEY,
  employment_code VARCHAR(30) UNIQUE NOT NULL,
  full_name VARCHAR(120) NOT NULL,
  designation VARCHAR(120) NOT NULL,
  category VARCHAR(30) NOT NULL DEFAULT 'Teaching' CHECK (category IN ('Teaching','Workshop','Administrative','Medical','Support')),
  department VARCHAR(120),
  qualification VARCHAR(160),
  phone VARCHAR(30), email VARCHAR(120),
  gender CHAR(1) CHECK (gender IN ('M','F')),
  date_employed DATE,
  user_id INT REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE trades (
  id SERIAL PRIMARY KEY,
  code VARCHAR(10) UNIQUE NOT NULL,
  name VARCHAR(160) NOT NULL,
  description TEXT,
  capacity INT NOT NULL DEFAULT 60,
  workshop_bay VARCHAR(60),
  chief_instructor_id INT REFERENCES staff(id) ON DELETE SET NULL
);

CREATE TABLE classes (
  id SERIAL PRIMARY KEY,
  name VARCHAR(40) NOT NULL,
  form_level INT NOT NULL CHECK (form_level BETWEEN 1 AND 6),
  stream VARCHAR(40),
  combination VARCHAR(40),
  class_teacher_id INT REFERENCES staff(id) ON DELETE SET NULL,
  capacity INT DEFAULT 45,
  UNIQUE (name)
);

CREATE TABLE subjects (
  id SERIAL PRIMARY KEY,
  code VARCHAR(12) UNIQUE NOT NULL,
  name VARCHAR(120) NOT NULL,
  category VARCHAR(40) NOT NULL CHECK (category IN ('Workshop Practical','Engineering Science','Technical Theory','General Science','General Studies')),
  is_practical BOOLEAN DEFAULT FALSE
);

CREATE TABLE students (
  id SERIAL PRIMARY KEY,
  admission_no VARCHAR(30) UNIQUE NOT NULL,
  necta_reg_no VARCHAR(40),
  psle_index_no VARCHAR(40),
  psle_score INT,
  first_name VARCHAR(60) NOT NULL,
  middle_name VARCHAR(60),
  last_name VARCHAR(60) NOT NULL,
  gender CHAR(1) NOT NULL CHECK (gender IN ('M','F')),
  date_of_birth DATE,
  class_id INT REFERENCES classes(id) ON DELETE SET NULL,
  trade_id INT REFERENCES trades(id) ON DELETE SET NULL,
  boarding_status VARCHAR(20) NOT NULL DEFAULT 'Boarder' CHECK (boarding_status IN ('Boarder','Day Scholar')),
  guardian_name VARCHAR(120),
  guardian_phone VARCHAR(30),
  guardian_relation VARCHAR(40),
  home_region VARCHAR(60),
  blood_group VARCHAR(5),
  medical_alerts TEXT,
  status VARCHAR(20) NOT NULL DEFAULT 'Active' CHECK (status IN ('Active','Graduated','Transferred','Suspended')),
  admission_date DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_students_class ON students(class_id);
CREATE INDEX idx_students_trade ON students(trade_id);

CREATE TABLE inventory_items (
  id SERIAL PRIMARY KEY,
  asset_tag VARCHAR(40) UNIQUE NOT NULL,
  name VARCHAR(160) NOT NULL,
  category VARCHAR(40) NOT NULL CHECK (category IN ('Heavy Machinery','Hand Tool','Testing Instrument','Consumable')),
  serial_no VARCHAR(80),
  trade_id INT REFERENCES trades(id) ON DELETE SET NULL,
  location VARCHAR(80),
  quantity INT NOT NULL DEFAULT 1 CHECK (quantity >= 0),
  available INT NOT NULL DEFAULT 1 CHECK (available >= 0 AND available <= quantity),
  condition VARCHAR(30) NOT NULL DEFAULT 'Operational' CHECK (condition IN ('Operational','Maintenance Required','Out of Service')),
  acquired_on DATE
);

CREATE TABLE tool_loans (
  id SERIAL PRIMARY KEY,
  item_id INT NOT NULL REFERENCES inventory_items(id) ON DELETE CASCADE,
  borrower_type VARCHAR(20) NOT NULL CHECK (borrower_type IN ('Student','Instructor')),
  student_id INT REFERENCES students(id) ON DELETE CASCADE,
  staff_id INT REFERENCES staff(id) ON DELETE CASCADE,
  quantity INT NOT NULL DEFAULT 1 CHECK (quantity > 0),
  issued_on DATE NOT NULL DEFAULT CURRENT_DATE,
  due_on DATE NOT NULL DEFAULT (CURRENT_DATE + 7),
  returned_on DATE,
  status VARCHAR(20) NOT NULL DEFAULT 'Active' CHECK (status IN ('Active','Returned','Overdue')),
  remarks TEXT
);

CREATE TABLE timetable (
  id SERIAL PRIMARY KEY,
  class_id INT NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  subject_id INT NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  staff_id INT REFERENCES staff(id) ON DELETE SET NULL,
  day_of_week VARCHAR(10) NOT NULL CHECK (day_of_week IN ('Monday','Tuesday','Wednesday','Thursday','Friday')),
  start_time TIME NOT NULL, end_time TIME NOT NULL,
  venue VARCHAR(80)
);

CREATE TABLE exams (
  id SERIAL PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  exam_type VARCHAR(30) NOT NULL CHECK (exam_type IN ('Continuous Assessment','Midterm','Terminal','Annual','Mock')),
  term INT NOT NULL DEFAULT 1 CHECK (term IN (1,2)),
  academic_year VARCHAR(20) NOT NULL,
  start_date DATE
);

CREATE TABLE exam_results (
  id SERIAL PRIMARY KEY,
  exam_id INT NOT NULL REFERENCES exams(id) ON DELETE CASCADE,
  student_id INT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  subject_id INT NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  ca_score NUMERIC(5,2) DEFAULT 0 CHECK (ca_score BETWEEN 0 AND 40),
  exam_score NUMERIC(5,2) DEFAULT 0 CHECK (exam_score BETWEEN 0 AND 60),
  practical_score NUMERIC(5,2) CHECK (practical_score BETWEEN 0 AND 100),
  remarks TEXT,
  UNIQUE (exam_id, student_id, subject_id)
);

CREATE TABLE attendance (
  id SERIAL PRIMARY KEY,
  student_id INT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  class_id INT REFERENCES classes(id) ON DELETE SET NULL,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  status VARCHAR(30) NOT NULL CHECK (status IN ('Present','Absent','Sick Bay','Workshop Permission')),
  note TEXT,
  recorded_by INT REFERENCES users(id) ON DELETE SET NULL,
  UNIQUE (student_id, date)
);
CREATE INDEX idx_attendance_date ON attendance(date);

CREATE TABLE hostels (
  id SERIAL PRIMARY KEY,
  name VARCHAR(80) UNIQUE NOT NULL,
  gender CHAR(1) NOT NULL CHECK (gender IN ('M','F')),
  warden VARCHAR(120),
  description TEXT
);

CREATE TABLE hostel_rooms (
  id SERIAL PRIMARY KEY,
  hostel_id INT NOT NULL REFERENCES hostels(id) ON DELETE CASCADE,
  room_no VARCHAR(20) NOT NULL,
  floor INT DEFAULT 0,
  capacity INT NOT NULL DEFAULT 8 CHECK (capacity > 0),
  UNIQUE (hostel_id, room_no)
);

CREATE TABLE bed_allocations (
  id SERIAL PRIMARY KEY,
  room_id INT NOT NULL REFERENCES hostel_rooms(id) ON DELETE CASCADE,
  student_id INT NOT NULL UNIQUE REFERENCES students(id) ON DELETE CASCADE,
  bed_no VARCHAR(10) NOT NULL,
  allocated_on DATE DEFAULT CURRENT_DATE,
  UNIQUE (room_id, bed_no)
);

CREATE TABLE books (
  id SERIAL PRIMARY KEY,
  isbn VARCHAR(30),
  title VARCHAR(200) NOT NULL,
  author VARCHAR(160),
  edition VARCHAR(40),
  barcode VARCHAR(40) UNIQUE,
  shelf VARCHAR(30),
  category VARCHAR(60) DEFAULT 'Technical Manual',
  trade_id INT REFERENCES trades(id) ON DELETE SET NULL,
  quantity INT NOT NULL DEFAULT 1 CHECK (quantity >= 0),
  available INT NOT NULL DEFAULT 1 CHECK (available >= 0 AND available <= quantity)
);

CREATE TABLE book_loans (
  id SERIAL PRIMARY KEY,
  book_id INT NOT NULL REFERENCES books(id) ON DELETE CASCADE,
  student_id INT REFERENCES students(id) ON DELETE CASCADE,
  staff_id INT REFERENCES staff(id) ON DELETE CASCADE,
  issued_on DATE NOT NULL DEFAULT CURRENT_DATE,
  due_on DATE NOT NULL DEFAULT (CURRENT_DATE + 14),
  returned_on DATE,
  status VARCHAR(20) NOT NULL DEFAULT 'Issued' CHECK (status IN ('Issued','Returned','Overdue'))
);

CREATE TABLE certificates (
  id SERIAL PRIMARY KEY,
  certificate_no VARCHAR(40) UNIQUE NOT NULL,
  student_id INT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  division VARCHAR(10) NOT NULL CHECK (division IN ('I','II','III','IV','0')),
  competence VARCHAR(160),
  conduct VARCHAR(40) DEFAULT 'Very Good',
  date_of_leaving DATE NOT NULL DEFAULT CURRENT_DATE,
  issued_by VARCHAR(120),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE grants (
  id SERIAL PRIMARY KEY,
  reference_no VARCHAR(40) UNIQUE NOT NULL,
  source VARCHAR(40) NOT NULL CHECK (source IN ('TAMISEMI','MoEST','Development Partner','Other Government')),
  category VARCHAR(60) NOT NULL CHECK (category IN ('Capitation Grant','Workshop & Machinery Rehabilitation','Boarding & Food Subsidy','Science & Chemical Consumables','Free Education Operational Fund')),
  amount NUMERIC(14,2) NOT NULL CHECK (amount > 0),
  received_on DATE NOT NULL DEFAULT CURRENT_DATE,
  description TEXT
);

CREATE TABLE expenditures (
  id SERIAL PRIMARY KEY,
  voucher_no VARCHAR(40) UNIQUE NOT NULL,
  grant_id INT NOT NULL REFERENCES grants(id) ON DELETE RESTRICT,
  description TEXT NOT NULL,
  amount NUMERIC(14,2) NOT NULL CHECK (amount > 0),
  spent_on DATE NOT NULL DEFAULT CURRENT_DATE,
  approved_by VARCHAR(120),
  status VARCHAR(20) NOT NULL DEFAULT 'Approved' CHECK (status IN ('Pending','Approved','Rejected'))
);

CREATE TABLE notices (
  id SERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  body TEXT NOT NULL,
  category VARCHAR(40) NOT NULL CHECK (category IN ('Workshop Safety Alert','Government Circular','Academic Notice','General Info')),
  audience VARCHAR(40) NOT NULL DEFAULT 'All School' CHECK (audience IN ('All School','Instructors','Boarding Students','Examination Classes')),
  is_urgent BOOLEAN DEFAULT FALSE,
  posted_by VARCHAR(120),
  posted_on DATE DEFAULT CURRENT_DATE
);

-- Integrity rules enforced inside the database
CREATE OR REPLACE FUNCTION check_grant_balance() RETURNS TRIGGER AS $$
DECLARE bal NUMERIC;
BEGIN
  PERFORM id FROM grants WHERE id=NEW.grant_id FOR UPDATE;
  IF NEW.status = 'Approved' THEN
    SELECT g.amount - COALESCE((SELECT SUM(e.amount) FROM expenditures e WHERE e.grant_id=g.id AND e.status='Approved' AND e.id <> COALESCE(NEW.id,-1)),0)
      INTO bal FROM grants g WHERE g.id = NEW.grant_id;
    IF NEW.amount > bal THEN
      RAISE EXCEPTION 'Expenditure exceeds remaining grant balance (%)', bal USING ERRCODE = '23514';
    END IF;
  END IF;
  RETURN NEW;
END $$ LANGUAGE plpgsql;
CREATE TRIGGER trg_grant_balance BEFORE INSERT OR UPDATE ON expenditures FOR EACH ROW EXECUTE FUNCTION check_grant_balance();

CREATE OR REPLACE FUNCTION check_room_capacity() RETURNS TRIGGER AS $$
DECLARE cap INT; used INT;
BEGIN
  SELECT capacity INTO cap FROM hostel_rooms WHERE id = NEW.room_id FOR UPDATE;
  SELECT COUNT(*) INTO used FROM bed_allocations WHERE room_id = NEW.room_id AND id <> COALESCE(NEW.id,-1);
  IF used >= cap THEN RAISE EXCEPTION 'Room is full' USING ERRCODE = '23514'; END IF;
  RETURN NEW;
END $$ LANGUAGE plpgsql;
CREATE TRIGGER trg_room_capacity BEFORE INSERT OR UPDATE ON bed_allocations FOR EACH ROW EXECUTE FUNCTION check_room_capacity();
