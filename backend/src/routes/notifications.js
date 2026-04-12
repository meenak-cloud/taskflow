const express = require('express');
const router = express.Router();
const db = require('../db/database');
const { authenticateToken } = require('../middleware/auth');

router.get('/', authenticateToken, (req, res) => {
  try {
    const notifications = db
      .prepare(
        `SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC LIMIT 50`
      )
      .all(req.user.id);
    res.json(notifications);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load notifications' });
  }
});

router.patch('/:id/read', authenticateToken, (req, res) => {
  try {
    db.prepare(
      `UPDATE notifications SET read = 1 WHERE id = ? AND user_id = ?`
    ).run(req.params.id, req.user.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update notification' });
  }
});

router.patch('/read-all', authenticateToken, (req, res) => {
  try {
    db.prepare(
      `UPDATE notifications SET read = 1 WHERE user_id = ?`
    ).run(req.user.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update notifications' });
  }
});

router.delete('/:id', authenticateToken, (req, res) => {
  try {
    db.prepare(
      `DELETE FROM notifications WHERE id = ? AND user_id = ?`
    ).run(req.params.id, req.user.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete notification' });
  }
});

module.exports = router;
