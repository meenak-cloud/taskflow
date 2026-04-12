import express from 'express';
import db from '../db/db.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// Middleware to check admin role
const isAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }
  next();
};

// GET /api/projects — list all projects for authenticated user
router.get('/', verifyToken, (req, res) => {
  try {
    const projects = db
      .prepare('SELECT * FROM projects WHERE owner_id = ? OR id IN (SELECT DISTINCT project_id FROM tickets WHERE assignee_id = ?)')
      .all(req.user.id, req.user.id);

    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/projects — create project
router.post('/', verifyToken, (req, res) => {
  const { name, description } = req.body;

  if (!name) {
    return res.status(400).json({ error: 'Project name required' });
  }

  try {
    const result = db
      .prepare('INSERT INTO projects (name, description, owner_id) VALUES (?, ?, ?)')
      .run(name, description || null, req.user.id);

    const project = db
      .prepare('SELECT * FROM projects WHERE id = ?')
      .get(result.lastID);

    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE /api/projects/:id — delete (admin only)
router.delete('/:id', verifyToken, isAdmin, (req, res) => {
  const { id } = req.params;

  try {
    const project = db
      .prepare('SELECT * FROM projects WHERE id = ?')
      .get(id);

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    db.prepare('DELETE FROM projects WHERE id = ?').run(id);

    res.json({ message: 'Project deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
