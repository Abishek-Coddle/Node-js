import mysql from "mysql2";

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Abishek2002@",
  database: "university"
});

db.connect((err) => {
  if (err) {
    console.error(" DB connection failed:", err.message);
    return;
  }
  console.log(" Connected to MySQL");
});

export default db;