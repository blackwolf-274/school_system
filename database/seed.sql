-- Sample data for Tanga Technical Secondary School. Default password for all users: password123
INSERT INTO academic_years (name,start_date,end_date,is_current) VALUES ('2026','2026-01-12','2026-12-04',TRUE);

INSERT INTO users (username,password_hash,full_name,role,department) VALUES
('admin',      crypt('password123', gen_salt('bf',10)),'Eng. Said Mohammed','super_admin','ICT Unit'),
('headmaster', crypt('password123', gen_salt('bf',10)),'Mwl. Markmaster Luzilo','headmaster','Administration'),
('academic',   crypt('password123', gen_salt('bf',10)),'Mwl. Kim','academic_master','Academics'),
('mech_hod',   crypt('password123', gen_salt('bf',10)),'Eng. Juma Rashid','hod','Mechanical Engineering'),
('instructor_elec', crypt('password123', gen_salt('bf',10)),'Eng. Emmanuel Massawe','instructor','Electrical Engineering'),
('storekeeper',crypt('password123', gen_salt('bf',10)),'Bw. Ali Bakari','storekeeper','Workshop Stores'),
('librarian',  crypt('password123', gen_salt('bf',10)),'Bi. Rehema Mrisho','librarian','Library'),
('matron',     crypt('password123', gen_salt('bf',10)),'Bi. Zawadi Shabani','matron','Boarding'),
('bursar',     crypt('password123', gen_salt('bf',10)),'Bw. Hamisi Omari','bursar','Accounts');

INSERT INTO staff (employment_code,full_name,designation,category,department,qualification,phone,gender,date_employed,user_id) VALUES
('TTS-001','Mwl. Peter Mwakatobe','Headmaster','Administrative','Administration','M.Ed (UDSM)','0713000001','M','2012-07-01',2),
('TTS-002','Mwl. Fatma Khalfan','Academic Master','Teaching','Academics','B.Sc Ed (Mathematics)','0713000002','F','2014-01-10',3),
('TTS-003','Eng. Juma Rashid','Head of Mechanical Dept','Workshop','Mechanical Engineering','B.Eng Mechanical (DIT)','0713000003','M','2011-03-15',4),
('TTS-004','Eng. Emmanuel Massawe','Electrical Workshop Lead','Workshop','Electrical Engineering','B.Eng Electrical (UDSM)','0713000004','M','2015-08-01',5),
('TTS-005','Bw. Ali Bakari','Storekeeper','Support','Workshop Stores','Diploma Procurement','0713000005','M','2016-02-01',6),
('TTS-006','Eng. Neema Kweka','Civil Workshop Master','Workshop','Civil Engineering','B.Eng Civil (ARU)','0713000006','F','2017-01-09',NULL),
('TTS-007','Bw. Salum Mbwana','Automotive Instructor','Workshop','Automotive Mechanics','FTC Automotive','0713000007','M','2013-06-01',NULL),
('TTS-008','Mwl. Grace Lyimo','Physics Teacher','Teaching','Science','B.Sc Ed (Physics)','0713000008','F','2018-01-08',NULL),
('TTS-009','Eng. Yusuf Kombo','Electronics Instructor','Workshop','Electronics & Telecom','B.Eng Telecom (DIT)','0713000009','M','2019-01-07',NULL),
('TTS-010','Bw. Rajab Sefu','Welding Workshop Master','Workshop','Welding & Fabrication','FTC Welding','0713000010','M','2010-09-01',NULL),
('TTS-011','Dkt. Amina Juma','School Nurse','Medical','Dispensary','Diploma Clinical Medicine','0713000011','F','2020-01-06',NULL),
('TTS-012','Mwl. Daudi Mollel','English Teacher','Teaching','Languages','B.A Ed (English)','0713000012','M','2016-01-11',NULL);

INSERT INTO trades (code,name,description,capacity,workshop_bay,chief_instructor_id) VALUES
('MECH','Mechanical Engineering & Precision Machining','Lathes, drill presses, milling and fitting',80,'Workshop Bay A',3),
('ELEC','Electrical Engineering & Industrial Power Installation','Domestic and industrial wiring, motors and controls',80,'Workshop Bay B',4),
('CIVIL','Civil Engineering & Building Construction','Masonry, surveying and technical drawing',70,'Workshop Bay C',6),
('AUTO','Automotive & Heavy Plant Mechanics','Engines, transmissions and heavy plant',60,'Workshop Bay D',7),
('ETEL','Electronics & Telecommunications','Circuits, radio and communication systems',60,'Workshop Bay E',9),
('WELD','Welding, Metal Fabrication & Foundry','Arc, gas welding and foundry work',50,'Workshop Bay F',10);

INSERT INTO classes (name,form_level,stream,combination,class_teacher_id,capacity) VALUES
('Form 1A',1,'A',NULL,8,45),('Form 2A',2,'A',NULL,12,45),('Form 3A',3,'A',NULL,2,45),
('Form 4A',4,'A',NULL,3,45),('Form 5 PCM',5,NULL,'PCM',8,40),('Form 6 PGM',6,NULL,'PGM',2,40);

INSERT INTO subjects (code,name,category,is_practical) VALUES
('CP', 'Computer Programming', 'Technical Subject', TRUE),
('CA', 'Computer Application', 'General Studies', TRUE)
('TCH-DRW','Technical Drawing','Technical Theory',FALSE),
('WS-MECH','Mechanical Workshop Practice','Workshop Practical',TRUE),
('WS-ELEC','Electrical Workshop Practice','Workshop Practical',TRUE),
('ENG-SCI','Engineering Science','Engineering Science',FALSE),
('MATH','Basic Mathematics','General Studies',FALSE),
('ENGL','English Language','General Studies',FALSE),
('LS', 'Life Skills', 'General Studeis', FALSE),

INSERT INTO students (admission_no,necta_reg_no,psle_index_no,psle_score,first_name,middle_name,last_name,gender,date_of_birth,class_id,trade_id,boarding_status,guardian_name,guardian_phone,guardian_relation,home_region,blood_group,medical_alerts) VALUES
('TTS/2026/001','S0123/0001','PS0701001/001',245,'Baraka','John','Mushi','M','2010-03-12',1,1,'Boarder','John Mushi','0754100001','Father','Kilimanjaro','O+',NULL),
('TTS/2026/002','S0123/0002','PS0701002/014',238,'Halima','Said','Mohamed','F','2010-06-22',1,2,'Boarder','Said Mohamed','0754100002','Father','Tanga','A+','Asthma - carries inhaler'),
('TTS/2025/011','S0123/0011','PS0702001/021',230,'Elia','Peter','Mollel','M','2009-01-30',2,3,'Day Scholar','Peter Mollel','0754100003','Father','Tanga','B+',NULL),
('TTS/2025/012','S0123/0012','PS0702011/008',241,'Neema','Joseph','Kimaro','F','2009-11-02',2,5,'Boarder','Rose Kimaro','0754100004','Mother','Arusha','O-',NULL),
('TTS/2024/021','S0123/0021','PS0703001/030',229,'Rashidi','Ally','Mbaraka','M','2008-08-19',3,4,'Boarder','Ally Mbaraka','0754100005','Father','Morogoro','AB+',NULL),
('TTS/2024/022','S0123/0022','PS0703005/002',250,'Upendo','Daniel','Massawe','F','2008-04-07',3,2,'Boarder','Daniel Massawe','0754100006','Father','Dar es Salaam','A-','Penicillin allergy'),
('TTS/2023/031','S0123/0031','PS0704001/017',236,'Khamis','Omari','Hassan','M','2007-12-15',4,1,'Boarder','Omari Hassan','0754100007','Father','Pemba','O+',NULL),
('TTS/2023/032','S0123/0032','PS0704009/005',247,'Agnes','Paul','Shirima','F','2007-05-28',4,6,'Day Scholar','Paul Shirima','0754100008','Father','Tanga','B-',NULL),
('TTS/2022/041','S0123/0041','PS0705001/011',252,'Ibrahim','Musa','Kassim','M','2006-09-09',5,2,'Boarder','Musa Kassim','0754100009','Father','Dodoma','O+',NULL),
('TTS/2021/051','S0123/0051','PS0706001/003',249,'Mwanaisha','Ali','Juma','F','2005-02-14',6,5,'Boarder','Ali Juma','0754100010','Father','Zanzibar','A+',NULL);

INSERT INTO inventory_items (asset_tag,name,category,serial_no,trade_id,location,quantity,available,condition,acquired_on) VALUES
('MCH-LTH-01','Centre Lathe Machine 1500mm','Heavy Machinery','LT-88231',1,'Workshop Bay A',1,1,'Operational','2018-05-10'),
('MCH-MIL-01','Universal Milling Machine','Heavy Machinery','UM-55120',1,'Workshop Bay A',1,1,'Maintenance Required','2016-03-02'),
('MCH-DRL-02','Pillar Drill Press','Heavy Machinery','PD-22019',1,'Workshop Bay A',2,2,'Operational','2019-09-14'),
('ELC-MTR-01','Digital Multimeter','Testing Instrument','DM-1001',2,'Workshop Bay B',25,22,'Operational','2022-01-20'),
('ELC-INS-01','Insulation Resistance Tester','Testing Instrument','IR-5502',2,'Workshop Bay B',4,4,'Operational','2021-07-11'),
('HND-SPN-01','Combination Spanner Set','Hand Tool',NULL,4,'Workshop Bay D',30,28,'Operational','2023-02-05'),
('WLD-ARC-01','Arc Welding Machine 250A','Heavy Machinery','AW-7712',6,'Workshop Bay F',6,6,'Operational','2020-10-01'),
('WLD-ROD-01','Welding Electrodes 3.2mm (pkt)','Consumable',NULL,6,'Stores',120,120,'Operational','2026-01-15'),
('CIV-THE-01','Theodolite Survey Instrument','Testing Instrument','TH-3310',3,'Workshop Bay C',3,3,'Out of Service','2012-04-18');

INSERT INTO tool_loans (item_id,borrower_type,student_id,staff_id,quantity,issued_on,due_on,status) VALUES
(4,'Student',2,NULL,1,CURRENT_DATE-2,CURRENT_DATE+5,'Active'),
(4,'Instructor',NULL,4,2,CURRENT_DATE-10,CURRENT_DATE-3,'Active'),
(6,'Student',5,NULL,2,CURRENT_DATE-1,CURRENT_DATE+6,'Active');

INSERT INTO timetable (class_id,subject_id,staff_id,day_of_week,start_time,end_time,venue) VALUES
(1,7,2,'Monday','08:00','09:20','Room 1A'),(1,2,3,'Monday','09:40','12:00','Workshop Bay A'),
(1,8,12,'Tuesday','08:00','09:20','Room 1A'),(1,1,6,'Tuesday','09:40','11:00','Drawing Office'),
(2,3,4,'Wednesday','08:00','10:40','Workshop Bay B'),(3,5,8,'Thursday','08:00','09:20','Physics Lab'),
(4,4,4,'Friday','08:00','09:20','Room 4A'),(5,5,8,'Monday','10:00','11:20','Physics Lab');

INSERT INTO exams (name,exam_type,term,academic_year,start_date) VALUES
('Term I Midterm 2026','Midterm',1,'2026','2026-03-16'),
('Term I Terminal 2026','Terminal',1,'2026','2026-06-01');

INSERT INTO exam_results (exam_id,student_id,subject_id,ca_score,exam_score,practical_score,remarks)
SELECT 2, s.id, sub.id,
  20 + ((s.id*7 + sub.id*3) % 19),
  25 + ((s.id*11 + sub.id*5) % 34),
  CASE WHEN sub.is_practical THEN 55 + ((s.id*13 + sub.id) % 44) ELSE NULL END,
  'Good effort'
FROM students s CROSS JOIN subjects sub;

INSERT INTO attendance (student_id,class_id,date,status)
SELECT id, class_id, CURRENT_DATE, CASE WHEN id % 7 = 0 THEN 'Sick Bay' WHEN id % 5 = 0 THEN 'Workshop Permission' ELSE 'Present' END FROM students;

INSERT INTO hostels (name,gender,warden,description) VALUES
('Usambara Hall','M','Bw. Saidi Kibwana','Senior boys hall'),
('Pangani Hall','F','Bi. Zawadi Shabani','Girls hall'),
('Mkwakwani Hall','M','Bw. Abdallah Rajab','Junior boys hall'),
('Amboni Hall','F','Bi. Mwanahawa Ali','Senior girls hall');

INSERT INTO hostel_rooms (hostel_id,room_no,floor,capacity) VALUES
(1,'U-101',1,8),(1,'U-102',1,8),(2,'P-101',1,6),(2,'P-201',2,6),(3,'M-001',0,10),(4,'A-101',1,6);

INSERT INTO bed_allocations (room_id,student_id,bed_no) VALUES
(5,1,'B1'),(3,2,'B1'),(3,4,'B2'),(1,5,'B1'),(6,6,'B1'),(1,7,'B2'),(2,9,'B1'),(6,10,'B2');

INSERT INTO books (isbn,title,author,edition,barcode,shelf,category,trade_id,quantity,available) VALUES
('978-0750687676','Mechanical Engineering Principles','John Bird','3rd','LIB-0001','T-01','Technical Manual',1,15,14),
('978-0415731324','Electrical Installation Work','Brian Scaddan','8th','LIB-0002','T-02','Technical Manual',2,12,12),
('978-0367774','Building Construction Handbook','Roy Chudley','12th','LIB-0003','T-03','Technical Manual',3,10,10),
('978-1138786332','Automotive Engines','Tom Denton','5th','LIB-0004','T-04','Technical Manual',4,8,8),
('978-9976-61','Physics for Secondary Schools Form 3','TIE','2019','LIB-0005','S-01','NECTA Textbook',NULL,40,40),
('978-9976-62','Basic Mathematics Form 1','TIE','2020','LIB-0006','S-02','NECTA Textbook',NULL,50,50);

INSERT INTO book_loans (book_id,student_id,issued_on,due_on,status) VALUES (1,7,CURRENT_DATE-3,CURRENT_DATE+11,'Issued');

INSERT INTO certificates (certificate_no,student_id,division,competence,conduct,date_of_leaving,issued_by) VALUES
('TTS/LC/2025/001',10,'I','Distinction in Workshop Practicals','Excellent','2025-11-28','Mwl. Peter Mwakatobe');

INSERT INTO grants (reference_no,source,category,amount,received_on,description) VALUES
('TAM/CG/2026/01','TAMISEMI','Capitation Grant',18500000,'2026-01-20','Q1 capitation disbursement'),
('MOE/WS/2026/01','MoEST','Workshop & Machinery Rehabilitation',42000000,'2026-02-11','Lathe and milling refurbishment'),
('TAM/BF/2026/01','TAMISEMI','Boarding & Food Subsidy',65000000,'2026-01-25','Term I boarding food provision'),
('MOE/SC/2026/01','MoEST','Science & Chemical Consumables',7800000,'2026-03-03','Laboratory reagents'),
('TAM/FE/2026/01','TAMISEMI','Free Education Operational Fund',12300000,'2026-02-01','Operational expenses');

INSERT INTO expenditures (voucher_no,grant_id,description,amount,spent_on,approved_by,status) VALUES
('PV-2026-001',1,'Stationery & examination printing',4200000,'2026-02-05','Mwl. Peter Mwakatobe','Approved'),
('PV-2026-002',2,'Milling machine spindle replacement',15600000,'2026-03-10','Mwl. Peter Mwakatobe','Approved'),
('PV-2026-003',3,'Maize flour and beans supply - February',21000000,'2026-02-28','Mwl. Peter Mwakatobe','Approved'),
('PV-2026-004',4,'Chemistry reagents purchase',3100000,'2026-03-15','Mwl. Fatma Khalfan','Pending');

INSERT INTO notices (title,body,category,audience,is_urgent,posted_by) VALUES
('Mandatory PPE in all workshops','All students must wear overalls, safety boots and goggles in Workshop Bays A-F. No PPE, no entry.','Workshop Safety Alert','All School',TRUE,'Eng. Juma Rashid'),
('Capitation grant Q1 received','TAMISEMI has disbursed the Q1 capitation grant under the Elimu Bure programme.','Government Circular','Instructors',FALSE,'Mwl. Peter Mwakatobe'),
('Form 4 mock examinations','Form Four mock examinations begin on 3rd August. Timetables are on the notice board.','Academic Notice','Examination Classes',FALSE,'Mwl. Fatma Khalfan');
