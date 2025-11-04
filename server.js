import http from "http";

import {
  add_student,
  delete_student,
  get_student,
  get_students,
  update_student,
} from "./controllers/student.controllers.js";

// Create a local server to receive data from
const server = http.createServer();

// Listen to the request event
server.on("request", (req, res) => {
  if (req.url === "/students" && req.method === "GET")
    return get_students(req, res);

  else if (req.url.startsWith("/students/") && req.method === "GET")
    return get_student(req, res);

  else if (req.url === "/students" && req.method === "POST")
    return add_student(req, res);

  else if (req.url.startsWith("/students/") && req.method === "PUT")
    return update_student(req, res);
  
  else if (req.url.startsWith("/students/") && req.method === "DELETE")
    return delete_student(req, res);

  return res.end();
});

// run on wildcard address and specified port
const port = process.env.port ?? 4000;
server.listen(port, "0.0.0.0", () =>
  console.log(`Server is running at 0.0.0.0:${port}`)
);
