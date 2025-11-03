import { connection } from "../server";
import { asyncHandler } from "../utils";

// creating table
await connection
  .query(
    `CREATE TABLE IF NOT EXISTS student (
        id INT AUTO_INCREMENT PRIMARY KEY,
        rollno INT UNIQUE,
        name VARCHAR(100),
        class INT, 
        dob DATE
    )`
  )
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });

export const get_students = asyncHandler(async (req, res) => {
  const [result] = await connection.query("SELECT * FROM student");

  res.writeHead(200, { "Content-Type": "application/json" });
  res.write(JSON.stringify(result));
});

export const get_student = asyncHandler(async (req, res) => {
  const [result] = await connection.query(
    "SELECT * FROM student WHERE id = ?",
    req.body.id
  );

  res.writeHead(200, { "Content-Type": "application/json" });
  res.write(JSON.stringify(result));
});

export const add_student = asyncHandler(async (req, res) => {
  await connection.query(
    `INSERT INTO student (name,rollno,class,dob) VALUES ?`,
    [req.body.students]
  );

  res.writeHead(200, { "Content-Type": "text/plain" });
  res.write("student added successfully");
});

export const update_student = asyncHandler(async (req, res) => {
  await connection.query(
    `UPDATE INTO student WHERE id = ? VALUES (?,?,?,?)`,
    req.body.student
  );

  res.writeHead(200, { "Content-Type": "text/plain" });
  res.write("student updated successfully");
});

export const delete_student = asyncHandler(async (req, res) => {
  await connection.query(`DELETE INTO student WHERE id = ?`, req.body.id);

  res.writeHead(200, { "Content-Type": "text/plain" });
  res.write("student deleted successfully");
});
