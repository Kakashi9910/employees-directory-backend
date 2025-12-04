import express from "express";
import cors from "cors";
import { pool } from "./db.js";

const app = express();
app.use(cors());
app.use(express.json());

// Get all employees
app.get("/api/employees", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM employees");
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add employee
app.post("/api/employees", async (req, res) => {
  const { name, department, role, contact, age, joining_date } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO employees (name, department, role, contact, age, date_of_joining)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [name, department, role, contact, age, joining_date]
    );
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete employee
app.delete("/api/employees/:id", async (req, res) => {
  try {
    await pool.query("DELETE FROM employees WHERE id=$1", [req.params.id]);
    res.json({ message: "Deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(4000, () => console.log("Server running on port 4000"));
