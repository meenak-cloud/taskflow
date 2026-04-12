const express = require('express');
const router = express.Router();
const db = require('../db/database');
const { authenticateToken } = require('../middleware/auth');

router.get('/', authenticateToken, (req, res) => {
  try {
    const statusBreakdown = db
      .prepare(
        `SELECT status, COUNT(*) as count FROM tickets GROUP BY status`
      )
      .all();

    const priorityBreakdown = db
      .prepare(
        `SELECT priority, COUNT(*) as count FROM tickets GROUP BY priority`
      )
      .all();

    const ticketsOverTime = db
      .prepare(
        `SELECT DATE(created_at) as date, COUNT(*) as count
         FROM tickets
         WHERE created_at >= DATE('now', '-30 days')
         GROUP BY DATE(created_at)
         ORDER BY date ASC`
      )
      .all();

    const totalRow = db.prepare('SELECT COUNT(*) as total FROM tickets').get();
    const doneRow = db
      .prepare("SELECT COUNT(*) as done FROM tickets WHERE status = 'done'")
      .get();

    const completionRate =
      totalRow.total > 0 ? (doneRow.done / totalRow.total) * 100 : 0;

    res.json({
      statusBreakdown,
      priorityBreakdown,
      ticketsOverTime,
      completionRate,
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to load reports' });
  }
});

module.exports = router;
