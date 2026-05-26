const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cors = require("cors");
const sqlite3 = require("sqlite3");
const { open } = require("sqlite");

const app = express();
app.use(express.json());
app.use(cors());

const SECRET = "secret123";
let db;

// DB Init
(async () => {
    db = await open({
        filename: './database.db',
        driver: sqlite3.Database
    });
    
    await db.exec(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE,
            password TEXT,
            role TEXT
        )
    `);
})();

// REGISTER
app.post("/register", async (req, res) => {
  const { username, password } = req.body;

  try {
      const hashed = await bcrypt.hash(password, 10);
      await db.run('INSERT INTO users (username, password, role) VALUES (?, ?, ?)', [username, hashed, 'user']);
      res.json({ message: "User registered" });
  } catch (err) {
      if (err.message && err.message.includes("UNIQUE")) {
          return res.status(400).json({ message: "User already exists" });
      }
      res.status(500).json({ message: "Database Error" });
  }
});

// LOGIN
app.post("/login", async (req, res) => {
  const { username, password } = req.body;

  try {
      const user = await db.get('SELECT * FROM users WHERE username = ?', [username]);
      if (!user) return res.status(400).json({ message: "User not found" });

      const match = await bcrypt.compare(password, user.password);
      if (!match) return res.status(400).json({ message: "Wrong password" });

      const token = jwt.sign(
        { username: user.username, role: user.role },
        SECRET,
        { expiresIn: "1h" }
      );

      res.json({ token });
  } catch (err) {
      res.status(500).json({ message: "Database Error" });
  }
});

// AUTH
function auth(req, res, next) {
  const token = req.headers["authorization"];
  if (!token) return res.sendStatus(401);

  jwt.verify(token, SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
}

// ROLE CHECK
function role(role) {
  return (req, res, next) => {
    if (req.user.role !== role) return res.sendStatus(403);
    next();
  };
}

// PROTECTED
app.get("/dashboard", auth, (req, res) => {
  res.json({ message: "Welcome " + req.user.username });
});

// ADMIN ONLY
app.get("/admin", auth, role("admin"), (req, res) => {
  res.json({ message: "Admin access" });
});

app.listen(3000, () => console.log("Server running"));