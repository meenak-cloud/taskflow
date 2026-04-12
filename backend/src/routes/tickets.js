import express from 'express';
import db from '../db/db.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// GET /api/tickets?project_id=X — list tickets for a project
router.get('/', verifyToken, (req, res) => {
  const { project_id } = req.query;

  if (!project_id) {
    return res.status(400).json({ error: 'project_id query parameter required' });
  }

  try {
    const tickets = db
      .prepare('SELECT * FROM tickets WHERE project_id = ? ORDER BY created_at DESC')
      .all(project_id);

    res.json(tickets);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/tickets/:id — get single ticket
router.get('/:id', verifyToken, (req, res) => {
  const { id } = req.params;

  try {
    const ticket = db
      .prepare('SELECT * FROM tickets WHERE id = ?')
      .get(id);

    if (!ticket) {
      return res.status(404).json({ error: 'Ticket not found' });
    }

    res.json(ticket);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/tickets — create ticket
router.post('/', verifyToken, (req, res) => {
  const { title, description, status, priority, project_id, assignee_id } = req.body;

  if (!title || !project_id) {
    return res.status(400).json({ error: 'Title and project_id required' });
  }

  try {
    const result = db
      .prepare(
        'INSERT INTO tickets (title, description, status, priority, project_id, assignee_id) VALUES (?, ?, ?, ?, ?, ?)'
      )
      .run(
        title,
        description || null,
        status || 'todo',
        (priority || 'medium').toUpperCase(),
        project_id,
        assignee_id || null
      );

    const ticket = db
      .prepare('SELECT * FROM tickets WHERE id = ?')
      .get(result.lastID);

    res.status(201).json(ticket);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// PUT /api/tickets/:id — update ticket
router.put('/:id', verifyToken, (req, res) => {
  const { id } = req.params;
  const { title, description, status, priority, assignee_id } = req.body;

  try {
    const ticket = db
      .prepare('SELECT * FROM tickets WHERE id = ?')
      .get(id);

    if (!ticket) {
      return res.status(404).json({ error: 'Ticket not found' });
    }

    db.prepare(
      'UPDATE tickets SET title = ?, description = ?, status = ?, priority = ?, assignee_id = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?'
    ).run(
      title !== undefined ? title : ticket.title,
      description !== undefined ? description : ticket.description,
      status !== undefined ? status : ticket.status,
      priority !== undefined ? priority : ticket.priority,
      assignee_id !== undefined ? assignee_id : ticket.assignee_id,
      id
    );

    const updatedTicket = db
      .prepare('SELECT * FROM tickets WHERE id = ?')
      .get(id);

    res.json(updatedTicket);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE /api/tickets/:id — delete ticket
router.delete('/:id', verifyToken, (req, res) => {
  const { id } = req.params;

  try {
    const ticket = db
      .prepare('SELECT * FROM tickets WHERE id = ?')
      .get(id);

    if (!ticket) {
      return res.status(404).json({ error: 'Ticket not found' });
    }

    db.prepare('DELETE FROM tickets WHERE id = ?').run(id);

    res.json({ message: 'Ticket deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/tickets/:id/comments — get comments for ticket
router.get('/:id/comments', verifyToken, (req, res) => {
  const { id } = req.params;

  try {
    const ticket = db
      .prepare('SELECT * FROM tickets WHERE id = ?')
      .get(id);

    if (!ticket) {
      return res.status(404).json({ error: 'Ticket not found' });
    }

    const comments = db
      .prepare(
        'SELECT c.*, u.name as author_name FROM comments c JOIN users u ON c.author_id = u.id WHERE c.ticket_id = ? ORDER BY c.created_at DESC'
      )
      .all(id);

    res.json(comments);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/tickets/:id/comments — add comment
router.post('/:id/comments', verifyToken, (req, res) => {
  const { id } = req.params;
  const { content } = req.body;

  if (!content) {
    return res.status(400).json({ error: 'Comment content required' });
  }

  try {
    const ticket = db
      .prepare('SELECT * FROM tickets WHERE id = ?')
      .get(id);

    if (!ticket) {
      return res.status(404).json({ error: 'Ticket not found' });
    }

    const result = db
      .prepare('INSERT INTO comments (content, ticket_id, author_id) VALUES (?, ?, ?)')
      .run(content, id, req.user.id);

    const comment = db
      .prepare(
        'SELECT c.*, u.name as author_name FROM comments c JOIN users u ON c.author_id = u.id WHERE c.id = ?'
      )
      .get(result.lastID);

    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
