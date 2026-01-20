import db from "./sql.js";

export async function checkDBConnection() {
  try {
    await db.query("SELECT 1");
    console.log("✅SQL connected successfully");
  } catch (err) {
    console.error("SQL connection failed");
    console.error(err.message);
    throw err; 
  }
}
// So app will start only after the sql is connected