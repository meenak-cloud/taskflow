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

// GET /api/users — list all users (admin only)
router.get('/', verifyToken, isAdmin, (req, res) => {
  try {
    const users = db
      .prepare('SELECT id, name, email, role, created_at FROM users')
      .all();

    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// PUT /api/users/:id — update user role (admin only)
router.put('/:id', verifyToken, isAdmin, (req, res) => {
  const { id } = req.params;
  const { role } = req.body;

  if (!role || !['admin', 'member'].includes(role)) {
    return res.status(400).json({ error: 'Valid role required (admin or member)' });
  }

  try {
    const user = db
      .prepare('SELECT * FROM users WHERE id = ?')
      .get(id);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    db.prepare('UPDATE users SET role = ? WHERE id = ?').run(role, id);

    const updatedUser = db
      .prepare('SELECT id, name, email, role, created_at FROM users WHERE id = ?')
      .get(id);

    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE /api/users/:id — delete user (admin only)
router.delete('/:id', verifyToken, isAdmin, (req, res) => {
  const { id } = req.params;

  if (parseInt(id) === req.user.id) {
    return res.status(400).json({ error: 'Cannot delete your own account' });
  }

  try {
    const user = db
      .prepare('SELECT * FROM users WHERE id = ?')
      .get(id);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    db.prepare('DELETE FROM users WHERE id = ?').run(id);

    res.json({ message: 'User deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
