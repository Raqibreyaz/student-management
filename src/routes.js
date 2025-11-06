import {
  add_student,
  add_multiple_students,
  delete_student,
  get_student,
  get_students,
  update_student,
} from "../controllers/student.controllers.js";
import {
  add_marks,
  add_marks_of_multiple,
  delete_marks,
  get_marks,
  get_marks_of_all,
  update_marks,
} from "../controllers/marks.controllers.js";

export const routes = {
  GET: [
    { path: "/students", handler: get_students, exact: true },
    { path: "/marks", handler: get_marks_of_all, exact: true },
    { path: "/students/", handler: get_student, exact: false },
    { path: "/marks/", handler: get_marks, exact: false },
  ],
  POST: [
    { path: "/students", handler: add_student, exact: true },
    { path: "/students/batch", handler: add_multiple_students, exact: true },
    { path: "/marks/batch", handler: add_marks_of_multiple, exact: true},
    { path: "/marks/", handler: add_marks, exact: false },
  ],
  PUT: [
    { path: "/students/", handler: update_student, exact: false },
    { path: "/marks/", handler: update_marks, exact: false },
  ],
  DELETE: [
    { path: "/students/", handler: delete_student, exact: false },
    { path: "/marks/", handler: delete_marks, exact: false },
  ],
};
