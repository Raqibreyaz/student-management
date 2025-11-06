import { buffer } from "stream/consumers";
import { connection } from "../src/db.js";
import { asyncHandler, getId, getStreamData } from "../src/utils.js";

// creating table with rule that (rollno,class) pair will always be unique
connection
  .query(
    `CREATE TABLE IF NOT EXISTS student (
        id INT AUTO_INCREMENT PRIMARY KEY,
        rollno INT NOT NULL,
        name VARCHAR(100) NOT NULL,
        class INT NOT NULL, 
        dob DATE NOT NULL,
        CONSTRAINT unique_rollno_class UNIQUE (rollno,class)
    )`
  )
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });

export const get_students = asyncHandler(async (req, res) => {
  let [result] = await connection.query("SELECT * FROM student");

  result = result.map((row) => ({
    ...row,
    dob: row.dob.toISOString().slice(0, 10),
  }));

  res.writeHead(200, { "Content-Type": "application/json" });
  res.write(JSON.stringify(result));
});

export const get_student = asyncHandler(async (req, res) => {
  const studentId = getId(req);

  let [result] = await connection.query(
    "SELECT * FROM student WHERE id = ?",
    studentId
  );

  result = result.map((row) => ({
    ...row,
    dob: row.dob.toISOString().slice(0, 10),
  }));

  res.writeHead(200, { "Content-Type": "application/json" });
  res.write(JSON.stringify(result));
});

export const add_student = asyncHandler(async (req, res) => {
  /*
  {
    name,
    rollno,
    class,
    dob
  }
  */
  let body = await buffer(req).then((bodyBuffer) => bodyBuffer.toString());
  body = JSON.parse(body);

  await connection.query(
    `INSERT INTO student (name,rollno,class,dob) VALUES (?,?,?,?)`,
    [body.name, body.rollno, body.class, body.dob]
  );

  res.writeHead(200, { "Content-Type": "text/plain" });
  res.write("student added successfully");
});

export const add_multiple_students = asyncHandler(async (req, res) => {
  /*
  [
    {
      name,
      rollno,
      class,
      dob
    }
  ]
  */
  let body = await buffer(req).then((bodyBuffer) => bodyBuffer.toString());
  body = JSON.parse(body);
  body = body.map((st) => [st.name, st.rollno, st.class, st.dob]);

  await connection.query(
    `INSERT INTO student (name,rollno,class,dob) VALUES ?`,
    [body]
  );

  res.writeHead(200, { "Content-Type": "text/plain" });
  res.write("students added successfully");
});

export const update_student = asyncHandler(async (req, res) => {
  const studentId = getId(req);

  // get the new details from client
  /*
  body = {
    name,
    rollno,
    class,
    dob
  }  
  */
  let body = await getStreamData(req);
  body = JSON.parse(body);

  // update with new details after receive
  await connection.query(
    `UPDATE student
    SET name = ?, rollno = ?, class = ?, dob = ?
    WHERE id = ?`,
    [body.name, body.rollno, body.class, body.dob, studentId]
  );

  res.writeHead(200, { "Content-Type": "text/plain" });
  res.write("student updated successfully");
});

export const delete_student = asyncHandler(async (req, res) => {
  const studentId = getId(req);

  await connection.query(`DELETE FROM student WHERE id = ?`, [studentId]);

  res.writeHead(200, { "Content-Type": "text/plain" });
  res.write("student deleted successfully");
});
