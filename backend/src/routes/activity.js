const express = require('express');
const router = express.Router();
const db = require('../db/database');
const { authenticateToken } = require('../middleware/auth');

router.get('/', authenticateToken, (req, res) => {
  try {
    const limit = Math.min(parseInt(req.query.limit) || 20, 100);
    const activities = db
      .prepare(
        `SELECT a.*, u.name as user_name
         FROM activity_logs a
         LEFT JOIN users u ON a.user_id = u.id
         ORDER BY a.created_at DESC
         LIMIT ?`
      )
      .all(limit);
    res.json(activities);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load activity' });
  }
});

module.exports = router;
