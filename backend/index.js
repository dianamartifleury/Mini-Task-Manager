const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();

const app = express();
app.use(cors());
app.use(express.json());

// DB
const db = new sqlite3.Database("./tasks.db");

// Crear tabla si no existe
db.run(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    completed INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// GET tasks
app.get("/tasks", (req, res) => {

    db.all("SELECT * FROM tasks", (err, rows) => {
    res.json(rows);
  });
});

// POST task
app.post("/tasks", (req, res) => {
  const { title } = req.body;

  // ✅ VALIDACIÓN SIMPLE
  if (!title || title.trim() === "") {
    return res.status(400).json({ error: "Title is required" });
  }

  db.run(
    "INSERT INTO tasks (title, completed) VALUES (?, 0)",
    [title],
    function (err) {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        id: this.lastID,
        title,
        completed: 0
      });
    }
  );
});
// PUT task
app.put("/tasks/:id", (req, res) => {
  const { completed } = req.body;
  db.run(
    "UPDATE tasks SET completed = ? WHERE id = ?",
    [completed, req.params.id],
    () => res.sendStatus(200)
  );
});

// DELETE task
app.delete("/tasks/:id", (req, res) => {
  db.run("DELETE FROM tasks WHERE id = ?", req.params.id, () =>
    res.sendStatus(200)
  );
});

app.listen(3000, () => console.log("🚀 API running on http://localhost:3000"));
