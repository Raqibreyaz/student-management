import http from "http";
import mysql from "mysql2/promise";
import {
  add_student,
  get_student,
  get_students,
  update_student,
  delete_student,
} from "./controllers/student.controllers.js";

const catchable = (err) => {
  console.error(err);
  process.exit(1);
};

// Create the connection to database
export const connection = await mysql
  .createConnection({
    host: process.env.HOST ?? "localhost",
    user: process.env.USER ?? "root",
    password: process.env.DB_PASSWORD,
  })
  .catch(catchable);

// creating the database
await connection.query("CREATE DATABASE IF NOT EXISTS test").catch(catchable);

// use the database
await connection.query("USE test").catch(catchable);

// Create a local server to receive data from
const server = http.createServer();

// Listen to the request event
server.on("request", (req, res) => {
  if (req.url === "/students" && req.method === "GET")
    return get_students(req, res);
  else if (req.url === "/students?id" && req.method === "GET")
    return get_student(req, res);
  else if (req.url === "/students" && req.method === "POST")
    return add_student(req, res);
  else if (req.url === "/students" && req.method === "POST")
    return update_student(req, res);
  else if (req.url === "/students" && req.method === "DELETE")
    return delete_student(req, res);
});

// run on wildcard address and specified port
const port = process.env.port ?? 4000;
server.listen(port, "0.0.0.0", () =>
  console.log(`Server is running at 0.0.0.0:${port}`)
);
