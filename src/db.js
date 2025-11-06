import mysql from "mysql2/promise";

const catchable = (err) => {
  console.error(err);
  process.exit(1);
};

// Create the connection to database
export const connection = await mysql
  .createConnection({
    host: process.env.HOST ?? "localhost",
    user: "root",
    password: process.env.DB_PASSWORD,
    decimalNumbers: true,
  })
  .catch(catchable);

// creating the database
await connection.query("CREATE DATABASE IF NOT EXISTS test").catch(catchable);

// use the database
await connection.query("USE test").catch(catchable);
