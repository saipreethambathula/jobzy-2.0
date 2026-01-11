const express = require("express");
const router = express.Router();
const db = require("../db");
const { verifyAdmin } = require("../middleware/auth");

// ================= CREATE JOB (Admin only) =================
router.post("/", verifyAdmin, (req, res) => {
  const {
    company_name,
    role_name,
    location,
    skills,
    img_link,
    apply_link,
    description,
  } = req.body;

  if (!company_name || !role_name)
    return res.status(400).json({ message: "Required fields missing" });

  db.run(
    `INSERT INTO jobs 
     (company_name, role_name, location, skills, img_link, apply_link, description)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      company_name,
      role_name,
      location,
      skills,
      img_link,
      apply_link,
      description,
    ],
    function (err) {
      if (err) return res.status(500).json({ message: err.message });
      res.json({ message: "Job created", jobId: this.lastID });
    }
  );
});

// ================= GET ALL JOBS (Public) =================
router.get("/", (req, res) => {
  db.all("SELECT * FROM jobs", [], (err, rows) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(rows);
  });
});

// ================= GET SINGLE JOB (Public) =================
router.get("/:id", (req, res) => {
  db.get("SELECT * FROM jobs WHERE id = ?", [req.params.id], (err, job) => {
    if (err) return res.status(500).json({ message: err.message });
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.json(job);
  });
});

// ================= UPDATE JOB (Admin only) =================
router.put("/:id", verifyAdmin, (req, res) => {
  const {
    company_name,
    role_name,
    location,
    skills,
    img_link,
    apply_link,
    description,
  } = req.body;

  db.run(
    `UPDATE jobs 
     SET company_name = ?, role_name = ?, location = ?, skills = ?, img_link = ?, apply_link = ?, description = ?
     WHERE id = ?`,
    [
      company_name,
      role_name,
      location,
      skills,
      img_link,
      apply_link,
      description,
      req.params.id,
    ],
    function (err) {
      if (err) return res.status(500).json({ message: err.message });
      if (this.changes === 0)
        return res.status(404).json({ message: "Job not found" });
      res.json({ message: "Job updated" });
    }
  );
});

// ================= DELETE JOB (Admin only) =================
router.delete("/:id", verifyAdmin, (req, res) => {
  db.run("DELETE FROM jobs WHERE id = ?", [req.params.id], function (err) {
    if (err) return res.status(500).json({ message: err.message });
    if (this.changes === 0)
      return res.status(404).json({ message: "Job not found" });
    res.json({ message: "Job deleted" });
  });
});

module.exports = router;
