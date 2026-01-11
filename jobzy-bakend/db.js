const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const db = new sqlite3.Database(
  path.join(__dirname, "database.sqlite"),
  (err) => {
    if (err) console.error("SQLite error:", err);
    else console.log("SQLite connected");
  }
);

// USERS TABLE
db.run(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT NOT NULL
  )
`);

// JOBS TABLE (exact fields)
db.run(`
  CREATE TABLE IF NOT EXISTS jobs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    company_name TEXT NOT NULL,
    role_name TEXT NOT NULL,
    location TEXT,
    skills TEXT,
    img_link TEXT,
    apply_link TEXT,
    description TEXT
  )
`);

// Seed initial jobs (only once)
db.get("SELECT COUNT(*) AS count FROM jobs", (err, row) => {
  if (err) {
    console.error("Seed check failed:", err);
    return;
  }

  if (row.count === 0) {
    const seedJobs = `
      INSERT INTO jobs 
      (company_name, role_name, location, skills, img_link, apply_link, description)
      VALUES
      (
        'Google',
        'Frontend Developer',
        'Bangalore',
        'React, JavaScript, HTML, CSS',
        'https://logo.clearbit.com/google.com',
        'https://careers.google.com',
        'Build and optimize user-facing web applications.'
      ),
      (
        'Amazon',
        'Backend Developer',
        'Hyderabad',
        'Node.js, SQL, REST APIs',
        'https://logo.clearbit.com/amazon.com',
        'https://amazon.jobs',
        'Develop scalable backend services.'
      );
    `;

    db.run(seedJobs, (seedErr) => {
      if (seedErr) {
        console.error("Job seeding failed:", seedErr);
      } else {
        console.log("Initial jobs seeded");
      }
    });
  }
});

module.exports = db;
