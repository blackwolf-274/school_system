import { Router } from "express";
import { pool, query } from "../config/db";
import { authorize } from "../middleware/auth";
import { wrap, HttpError } from "../middleware/errorHandler";

export const opsRouter = Router();

/* ---------- Dashboard ---------- */
opsRouter.get("/dashboard", wrap(async (_req, res) => {
  const [students, forms, trades, machines, loans, hostel, money, notices, att] = await Promise.all([
    query(`SELECT COUNT(*)::int total, COUNT(*) FILTER (WHERE gender='M')::int male, COUNT(*) FILTER (WHERE gender='F')::int female,
           COUNT(*) FILTER (WHERE boarding_status='Boarder')::int boarders FROM students WHERE status='Active'`),
    query(`SELECT c.form_level, COUNT(s.id)::int count FROM classes c LEFT JOIN students s ON s.class_id=c.id AND s.status='Active' GROUP BY c.form_level ORDER BY c.form_level`),
    query(`SELECT t.code, t.name, t.capacity, COUNT(s.id)::int enrolled FROM trades t LEFT JOIN students s ON s.trade_id=t.id AND s.status='Active' GROUP BY t.id ORDER BY t.code`),
    query(`SELECT condition, COUNT(*)::int count FROM inventory_items WHERE category='Heavy Machinery' GROUP BY condition`),
    query(`SELECT COUNT(*)::int active, COUNT(*) FILTER (WHERE due_on < CURRENT_DATE)::int overdue FROM tool_loans WHERE status<>'Returned'`),
    query(`SELECT COALESCE((SELECT SUM(capacity) FROM hostel_rooms),0)::int capacity, (SELECT COUNT(*) FROM bed_allocations)::int occupied`),
    query(`SELECT COALESCE(SUM(amount),0)::float received, COALESCE((SELECT SUM(amount) FROM expenditures WHERE status='Approved'),0)::float spent FROM grants`),
    query(`SELECT * FROM notices ORDER BY posted_on DESC, id DESC LIMIT 4`),
    query(`SELECT COUNT(*)::int marked, COUNT(*) FILTER (WHERE status='Present')::int present FROM attendance WHERE date=CURRENT_DATE`),
  ]);
  res.json({
    students: students.rows[0], forms: forms.rows, trades: trades.rows, machinery: machines.rows,
    loans: loans.rows[0], hostel: hostel.rows[0], finance: money.rows[0], notices: notices.rows, attendance: att.rows[0],
  });
}));

/* ---------- Attendance ---------- */
opsRouter.get("/attendance", wrap(async (req, res) => {
  const classId = req.query.class_id; const date = req.query.date || new Date().toISOString().slice(0, 10);
  if (!classId) throw new HttpError(400, "class_id is required");
  const { rows } = await query(
    `SELECT s.id AS student_id, s.admission_no, CONCAT_WS(' ', s.first_name, s.last_name) AS student_name, s.gender,
            a.status, a.note FROM students s LEFT JOIN attendance a ON a.student_id=s.id AND a.date=$2
     WHERE s.class_id=$1 AND s.status='Active' ORDER BY s.admission_no`, [classId, date]);
  res.json(rows);
}));
opsRouter.post("/attendance", authorize("headmaster", "academic_master", "hod", "instructor", "matron"), wrap(async (req, res) => {
  const { class_id, date, records } = req.body || {};
  if (!class_id || !date || !Array.isArray(records)) throw new HttpError(400, "class_id, date and records are required");
  const c = await pool.connect();
  try {
    await c.query("BEGIN");
    for (const r of records) {
      if (!r.status) continue;
      const st=(await c.query("SELECT id FROM students WHERE id=$1 AND class_id=$2 AND status='Active'",[r.student_id,class_id])).rows[0];
      if(!st)throw new HttpError(400,"Student is not active in this class");
      await c.query(
        `INSERT INTO attendance (student_id,class_id,date,status,note,recorded_by) VALUES ($1,$2,$3,$4,$5,$6)
         ON CONFLICT (student_id,date) DO UPDATE SET status=EXCLUDED.status, note=EXCLUDED.note, recorded_by=EXCLUDED.recorded_by`,
        [r.student_id, class_id, date, r.status, r.note || null, req.user?.id]);
    }
    await c.query("COMMIT");
  } catch (e) { await c.query("ROLLBACK"); throw e; } finally { c.release(); }
  res.json({ message: "Attendance saved" });
}));

/* ---------- Tool loans (transactional stock movement) ---------- */
opsRouter.get("/tool-loans", wrap(async (_req, res) => {
  await query(`UPDATE tool_loans SET status='Overdue' WHERE status='Active' AND due_on < CURRENT_DATE`);
  const { rows } = await query(
    `SELECT l.*, i.name AS item_name, i.asset_tag, COALESCE(NULLIF(CONCAT_WS(' ', s.first_name, s.last_name),''), st.full_name) AS borrower
     FROM tool_loans l JOIN inventory_items i ON i.id=l.item_id LEFT JOIN students s ON s.id=l.student_id LEFT JOIN staff st ON st.id=l.staff_id
     ORDER BY l.status='Returned', l.issued_on DESC`);
  res.json(rows);
}));
opsRouter.post("/tool-loans", authorize("headmaster", "hod", "storekeeper"), wrap(async (req, res) => {
  const { item_id, borrower_type, student_id, staff_id, quantity = 1, days = 7, remarks } = req.body || {};
  if (!item_id || !borrower_type) throw new HttpError(400, "Item and borrower are required");
  if (!["Student","Instructor"].includes(borrower_type))throw new HttpError(400,"Invalid borrower type");
  if (!Number.isInteger(Number(quantity)) || Number(quantity)<1)throw new HttpError(400,"Quantity must be a positive whole number");
  if (!Number.isInteger(Number(days)) || Number(days)<1 || Number(days)>365)throw new HttpError(400,"Loan days must be between 1 and 365");
  if (borrower_type === "Student" && !student_id) throw new HttpError(400, "Choose the student");
  if (borrower_type === "Instructor" && !staff_id) throw new HttpError(400, "Choose the instructor");
  const c = await pool.connect();
  try {
    await c.query("BEGIN");
    const it = (await c.query("SELECT * FROM inventory_items WHERE id=$1 FOR UPDATE", [item_id])).rows[0];
    if (!it) throw new HttpError(404, "Item not found");
    if (it.condition === "Out of Service") throw new HttpError(400, "This item is out of service");
    if (it.available < Number(quantity)) throw new HttpError(400, `Only ${it.available} available`);
    await c.query("UPDATE inventory_items SET available=available-$1 WHERE id=$2", [quantity, item_id]);
    const { rows } = await c.query(
      `INSERT INTO tool_loans (item_id,borrower_type,student_id,staff_id,quantity,due_on,remarks)
       VALUES ($1,$2,$3,$4,$5,CURRENT_DATE + $6::int,$7) RETURNING *`,
      [item_id, borrower_type, borrower_type === "Student" ? student_id : null, borrower_type === "Instructor" ? staff_id : null, quantity, days, remarks || null]);
    await c.query("COMMIT");
    res.status(201).json(rows[0]);
  } catch (e) { await c.query("ROLLBACK"); throw e; } finally { c.release(); }
}));
opsRouter.post("/tool-loans/:id/return", authorize("headmaster", "hod", "storekeeper"), wrap(async (req, res) => {
  const c = await pool.connect();
  try {
    await c.query("BEGIN");
    const l = (await c.query("SELECT * FROM tool_loans WHERE id=$1 FOR UPDATE", [req.params.id])).rows[0];
    if (!l) throw new HttpError(404, "Loan not found");
    if (l.status === "Returned") throw new HttpError(400, "Already returned");
    await c.query("UPDATE tool_loans SET status='Returned', returned_on=CURRENT_DATE WHERE id=$1", [l.id]);
    await c.query("UPDATE inventory_items SET available=LEAST(quantity, available+$1) WHERE id=$2", [l.quantity, l.item_id]);
    await c.query("COMMIT");
    res.json({ message: "Returned" });
  } catch (e) { await c.query("ROLLBACK"); throw e; } finally { c.release(); }
}));

/* ---------- Library loans ---------- */
opsRouter.get("/book-loans", wrap(async (_req, res) => {
  await query(`UPDATE book_loans SET status='Overdue' WHERE status='Issued' AND due_on < CURRENT_DATE`);
  const { rows } = await query(
    `SELECT l.*, b.title, b.barcode, COALESCE(NULLIF(CONCAT_WS(' ', s.first_name, s.last_name),''), st.full_name) AS borrower
     FROM book_loans l JOIN books b ON b.id=l.book_id LEFT JOIN students s ON s.id=l.student_id LEFT JOIN staff st ON st.id=l.staff_id
     ORDER BY l.status='Returned', l.issued_on DESC`);
  res.json(rows);
}));
opsRouter.post("/book-loans", authorize("headmaster", "librarian"), wrap(async (req, res) => {
  const { book_id, student_id, staff_id, days = 14 } = req.body || {};
  if (!book_id || (!student_id && !staff_id)) throw new HttpError(400, "Book and borrower are required");
  if (student_id && staff_id)throw new HttpError(400,"Choose only one borrower");
  if (!Number.isInteger(Number(days)) || Number(days)<1 || Number(days)>365)throw new HttpError(400,"Loan days must be between 1 and 365");
  const c = await pool.connect();
  try {
    await c.query("BEGIN");
    const b = (await c.query("SELECT * FROM books WHERE id=$1 FOR UPDATE", [book_id])).rows[0];
    if (!b) throw new HttpError(404, "Book not found");
    if (b.available < 1) throw new HttpError(400, "No copies available");
    await c.query("UPDATE books SET available=available-1 WHERE id=$1", [book_id]);
    const { rows } = await c.query(
      "INSERT INTO book_loans (book_id,student_id,staff_id,due_on) VALUES ($1,$2,$3,CURRENT_DATE + $4::int) RETURNING *",
      [book_id, student_id || null, student_id ? null : staff_id, days]);
    await c.query("COMMIT");
    res.status(201).json(rows[0]);
  } catch (e) { await c.query("ROLLBACK"); throw e; } finally { c.release(); }
}));
opsRouter.post("/book-loans/:id/return", authorize("headmaster", "librarian"), wrap(async (req, res) => {
  const c = await pool.connect();
  try {
    await c.query("BEGIN");
    const l = (await c.query("SELECT * FROM book_loans WHERE id=$1 FOR UPDATE", [req.params.id])).rows[0];
    if (!l) throw new HttpError(404, "Loan not found");
    if (l.status === "Returned") throw new HttpError(400, "Already returned");
    await c.query("UPDATE book_loans SET status='Returned', returned_on=CURRENT_DATE WHERE id=$1", [l.id]);
    await c.query("UPDATE books SET available=LEAST(quantity, available+1) WHERE id=$1", [l.book_id]);
    await c.query("COMMIT");
    res.json({ message: "Returned" });
  } catch (e) { await c.query("ROLLBACK"); throw e; } finally { c.release(); }
}));

/* ---------- Bed allocations ---------- */
opsRouter.get("/beds", wrap(async (req, res) => {
  const params: unknown[] = []; let where = "";
  if (req.query.room_id) { params.push(req.query.room_id); where = "WHERE b.room_id=$1"; }
  const { rows } = await query(
    `SELECT b.*, r.room_no, h.name AS hostel_name, s.admission_no, CONCAT_WS(' ', s.first_name, s.last_name) AS student_name, c.name AS class_name
     FROM bed_allocations b JOIN hostel_rooms r ON r.id=b.room_id JOIN hostels h ON h.id=r.hostel_id
     JOIN students s ON s.id=b.student_id LEFT JOIN classes c ON c.id=s.class_id ${where} ORDER BY h.name, r.room_no, b.bed_no`, params);
  res.json(rows);
}));
opsRouter.post("/beds", authorize("headmaster", "matron"), wrap(async (req, res) => {
  const { room_id, student_id, bed_no } = req.body || {};
  if (!room_id || !student_id || !bed_no) throw new HttpError(400, "Room, student and bed number are required");
  const s = (await query("SELECT gender, boarding_status FROM students WHERE id=$1", [student_id])).rows[0];
  const h = (await query("SELECT h.gender FROM hostel_rooms r JOIN hostels h ON h.id=r.hostel_id WHERE r.id=$1", [room_id])).rows[0];
  if (!s || !h) throw new HttpError(404, "Student or room not found");
  if (s.boarding_status !== "Boarder") throw new HttpError(400, "Only boarding students can be given a bed");
  if (s.gender !== h.gender) throw new HttpError(400, "Student gender does not match this hall");
  const { rows } = await query("INSERT INTO bed_allocations (room_id,student_id,bed_no) VALUES ($1,$2,$3) RETURNING *", [room_id, student_id, bed_no]);
  res.status(201).json(rows[0]);
}));
opsRouter.delete("/beds/:id", authorize("headmaster", "matron"), wrap(async (req, res) => {
  await query("DELETE FROM bed_allocations WHERE id=$1", [req.params.id]);
  res.status(204).end();
}));

/* ---------- Report card (NECTA grading) ---------- */
export function necaGrade(total: number) {
  if (total >= 75) return { grade: "A", points: 1 };
  if (total >= 65) return { grade: "B", points: 2 };
  if (total >= 45) return { grade: "C", points: 3 };
  if (total >= 30) return { grade: "D", points: 4 };
  return { grade: "F", points: 5 };
}
export function division(points: number) {
  if (points <= 17) return "I";
  if (points <= 21) return "II";
  if (points <= 25) return "III";
  if (points <= 33) return "IV";
  return "0";
}
opsRouter.get("/report-card", wrap(async (req, res) => {
  const { exam_id, student_id } = req.query;
  if (!exam_id || !student_id) throw new HttpError(400, "exam_id and student_id are required");
  const student = (await query(
    `SELECT s.*, CONCAT_WS(' ', s.first_name, s.middle_name, s.last_name) AS full_name, c.name AS class_name, c.form_level, t.name AS trade_name
     FROM students s LEFT JOIN classes c ON c.id=s.class_id LEFT JOIN trades t ON t.id=s.trade_id WHERE s.id=$1`, [student_id])).rows[0];
  const exam = (await query("SELECT * FROM exams WHERE id=$1", [exam_id])).rows[0];
  if (!student || !exam) throw new HttpError(404, "Student or exam not found");
  const rows = (await query(
    `SELECT r.*, (r.ca_score + r.exam_score)::float AS total, s.name AS subject_name, s.code, s.category, s.is_practical
     FROM exam_results r JOIN subjects s ON s.id=r.subject_id WHERE r.exam_id=$1 AND r.student_id=$2 ORDER BY s.code`, [exam_id, student_id])).rows;
  const subjects = rows.map((r) => ({ ...r, ...necaGrade(Number(r.total)) }));
  const best7 = subjects.map((s) => s.points).sort((a, b) => a - b).slice(0, 7);
  const points = best7.reduce((a, b) => a + b, 0);
  const avg = subjects.length ? subjects.reduce((a, s) => a + Number(s.total), 0) / subjects.length : 0;
  const gpa = best7.length ? (best7.reduce((a, p) => a + p, 0) / best7.length) : 0;
  const att = (await query(`SELECT COUNT(*)::int days, COUNT(*) FILTER (WHERE status='Present')::int present FROM attendance WHERE student_id=$1`, [student_id])).rows[0];
  res.json({ student, exam, subjects, summary: { average: avg, points, division: best7.length >= 7 ? division(points) : "INC", gpa }, attendance: att });
}));

/* ---------- Finance summary ---------- */
opsRouter.get("/finance/summary", wrap(async (_req, res) => {
  const { rows } = await query(
    `SELECT g.category, SUM(g.amount)::float received,
       COALESCE(SUM((SELECT SUM(e.amount) FROM expenditures e WHERE e.grant_id=g.id AND e.status='Approved')),0)::float spent
     FROM grants g GROUP BY g.category ORDER BY g.category`);
  res.json(rows);
}));
