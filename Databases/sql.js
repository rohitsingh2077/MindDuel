import mysql from "mysql2";

const pool = mysql.createPool({
  host: "localhost",
  user:  process.env.SQLUSER,
  password: process.env.SQLPASSWORD,
  database: process.env.SQLDB,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

export default pool.promise();
