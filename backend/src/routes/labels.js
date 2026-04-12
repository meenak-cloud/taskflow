const express = require('express');
const router = express.Router();
const db = require('../db/database');
const { authenticateToken } = require('../middleware/auth');

router.get('/projects/:projectId/labels', authenticateToken, (req, res) => {
  try {
    const labels = db
      .prepare(`SELECT * FROM labels WHERE project_id = ?`)
      .all(req.params.projectId);
    res.json(labels);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load labels' });
  }
});

router.post('/projects/:projectId/labels', authenticateToken, (req, res) => {
  const { name, color } = req.body;
  if (!name || !color) return res.status(400).json({ error: 'name and color required' });
  try {
    const result = db
      .prepare(`INSERT INTO labels (name, color, project_id) VALUES (?, ?, ?)`)
      .run(name, color, req.params.projectId);
    const label = db.prepare(`SELECT * FROM labels WHERE id = ?`).get(result.lastInsertRowid);
    res.status(201).json(label);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create label' });
  }
});

router.put('/labels/:id', authenticateToken, (req, res) => {
  const { name, color } = req.body;
  try {
    db.prepare(`UPDATE labels SET name = ?, color = ? WHERE id = ?`).run(name, color, req.params.id);
    const label = db.prepare(`SELECT * FROM labels WHERE id = ?`).get(req.params.id);
    res.json(label);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update label' });
  }
});

router.delete('/labels/:id', authenticateToken, (req, res) => {
  try {
    db.prepare(`DELETE FROM labels WHERE id = ?`).run(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete label' });
  }
});

module.exports = router;
