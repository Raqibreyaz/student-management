import { connection } from "../src/db.js";
import { asyncHandler, getId } from "../src/utils.js";
import { buffer } from "stream/consumers";

connection
  .query(
    `CREATE TABLE IF NOT EXISTS marks(
        student_id INT PRIMARY KEY,
        english INT NOT NULL,
        science INT NOT NULL,
        maths INT NOT NULL,
        hindi INT NOT NULL,
        FOREIGN KEY (student_id) REFERENCES student(id) ON DELETE CASCADE
    )`
  )
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });

export const add_marks = asyncHandler(async (req, res) => {
  const studentId = getId(req);
  /*
  body = {
    english,
    hindi,
    maths,
    science
    }
  */
  let body = await buffer(req).then((bodyBuffer) => bodyBuffer.toString());
  body = JSON.parse(body);

  // add the student's marks to database
  await connection.query(
    `INSERT INTO marks(student_id,english,hindi,maths,science) VALUES (?,?,?,?,?)`,
    [studentId, body.english, body.hindi, body.maths, body.science]
  );

  res.writeHead(200, { "Content-Type": "application/json" });
  res.write(JSON.stringify({ message: "marks added successfully" }));
});

export const add_marks_of_multiple = asyncHandler(async (req, res) => {
  /*
  body = [{
      student_id,
      english,
      hindi,
      maths,
      science
    }]
  */
  let body = await buffer(req).then((bodyBuffer) => bodyBuffer.toString());
  body = JSON.parse(body);
  body = body.map((st) => [
    st.student_id,
    st.english,
    st.hindi,
    st.maths,
    st.science,
  ]);

  // add the student's marks to database
  await connection.query(
    `INSERT INTO marks(student_id,english,hindi,maths,science) VALUES ?`,
    [body]
  );

  res.writeHead(200, { "Content-Type": "application/json" });
  res.write(JSON.stringify({ message: "marks added successfully" }));
});

export const update_marks = asyncHandler(async (req, res) => {
  const studentId = getId(req);
  /*
  body = {
    english,
    hindi,
    maths,
    science
    }
  */
  let body = await buffer(req).then((bodyBuffer) => bodyBuffer.toString());
  body = JSON.parse(body);

  // add the student's marks to database
  await connection.query(
    `UPDATE marks SET english = ?, hindi = ?, maths = ?, science = ? WHERE student_id = ?`,
    [body.english, body.hindi, body.maths, body.science, studentId]
  );

  res.writeHead(200, { "Content-Type": "application/json" });
  res.write(JSON.stringify({ message: "marks updated successfully" }));
});

export const delete_marks = asyncHandler(async (req, res) => {
  const studentId = getId(req);
  await connection.query(
    `
    DELETE FROM marks WHERE student_id = ?
    `,
    [studentId]
  );

  res.writeHead(200, { "Content-Type": "application/json" });
  res.write(JSON.stringify({ message: "marks deleted successfully" }));
});

/*
{
    name,
    rollno,
    class,
    dob,
    english,
    hindi,
    maths,
    science,
    total_marks,
    percentage
}
*/
export const get_marks = asyncHandler(async (req, res) => {
  const studentId = getId(req);

  // join both the tables to achieve desired result on basis of student id column
  let [result] = await connection.query(
    `
        SELECT 
            s.id AS student_id,
            s.name AS name,
            s.rollno AS rollno,
            s.class AS class,
            s.dob AS dob,
            m.english AS english,
            m.hindi AS hindi,
            m.maths AS maths,
            m.science AS science,
            (m.english + m.hindi + m.maths + m.science) AS total_marks,
            ((m.english + m.hindi + m.maths  + m.science) / 4) AS percentage
        FROM 
            student s
        JOIN
            marks m ON s.id = m.student_id
        WHERE
            s.id = ?
        `,
    studentId
  );

  result = result.map((r) => ({ ...r, dob: r.dob.toISOString().slice(0, 10) }));

  res.writeHead(200, { "Content-Type": "application/json" });
  res.write(JSON.stringify(result));
});

/*
[
    {
        name,
        rollno,
        class,
        dob,
        english,
        hindi,
        maths,
        science,
        total_marks,
        percentage
    }
]
*/
export const get_marks_of_all = asyncHandler(async (req, res) => {
  // join both the tables on the basis of student_id column
  let [result] = await connection.query(`
        SELECT 
            s.id AS  student_id,
            s.name AS name,
            s.rollno AS rollno,
            s.class AS class,
            s.dob AS dob,
            m.english AS english,
            m.hindi AS hindi,
            m.maths AS maths,
            m.science AS science,
            (m.english + m.hindi + m.maths + m.science) AS total_marks,
            ((m.english + m.hindi + m.maths + m.science) / 4) AS percentage
        FROM
            student s
        JOIN
            marks m ON s.id = m.student_id
        `);

  result = result.map((r) => ({ ...r, dob: r.dob.toISOString().slice(0, 10) }));

  res.writeHead(200, { "Content-Type": "application/json" });
  res.write(JSON.stringify(result));
});
