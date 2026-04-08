import express, { Request, Response } from "express";
import db from "./db.js";

const app = express();
const PORT = 3000;

app.use(express.json());


app.get("/myName", (req: Request, res: Response) => {
  console.log("Name is logged in.");

  res.json({
    message: "Check console for name log status"
  });
});


app.get("/get-data", (req: Request, res: Response) => {
  const query = "SELECT * FROM student";

  db.query(query, (err: any, results: any) => {
    if (err) {
      console.error(" Error fetching data:", err.message);

      return res.status(500).json({
        error: "Database error",
        details: err.message
      });
    }

    res.status(200).json({
      message: "Data fetched successfully",
      data: results
    });
  });
});

/**
 * Start server
 */
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});