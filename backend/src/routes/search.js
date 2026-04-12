const express = require('express');
const router = express.Router();
const db = require('../db/database');
const { authenticateToken } = require('../middleware/auth');

router.get('/', authenticateToken, (req, res) => {
  const q = (req.query.q || '').trim();
  if (q.length < 2) return res.json({ tickets: [], projects: [], users: [] });

  try {
    const like = `%${q}%`;

    const tickets = db
      .prepare(
        `SELECT t.*, p.name as project_name, u.name as assignee_name
         FROM tickets t
         LEFT JOIN projects p ON t.project_id = p.id
         LEFT JOIN users u ON t.assignee_id = u.id
         WHERE t.title LIKE ? OR t.description LIKE ?
         LIMIT 10`
      )
      .all(like, like);

    const projects = db
      .prepare(
        `SELECT * FROM projects WHERE name LIKE ? OR description LIKE ? LIMIT 10`
      )
      .all(like, like);

    const users = db
      .prepare(
        `SELECT id, name, email, role, created_at FROM users WHERE name LIKE ? OR email LIKE ? LIMIT 10`
      )
      .all(like, like);

    res.json({ tickets, projects, users });
  } catch (err) {
    res.status(500).json({ error: 'Search failed' });
  }
});

module.exports = router;
