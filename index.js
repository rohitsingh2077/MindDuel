//internal modules
import express from "express";
const app = express();

//external modules
import dotenv from "dotenv";
dotenv.config({ path: './.env' });

const PORT =process.env.PORT || 3003;

async function startServer(){
  try {
    const { checkDBConnection } = await import("./Databases/sqlCheck.js");
    await checkDBConnection();
    app.listen(PORT ,()=>{
      console.log(`server is running live on http://localhost:${PORT}`);
    })
  }catch (error) {
    console.log(`server not connected`);
    process.exit(1);
  }
}
startServer();