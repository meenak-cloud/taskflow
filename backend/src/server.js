import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import projectRoutes from './routes/projects.js';
import ticketRoutes from './routes/tickets.js';
import userRoutes from './routes/users.js';
import reportsRoutes from './routes/reports.js';
import activityRoutes from './routes/activity.js';
import notificationsRoutes from './routes/notifications.js';
import searchRoutes from './routes/search.js';
import db from './db/db.js'; // Initialize database
import bcryptjs from 'bcryptjs';

// Auto-seed if database is empty
const userCount = db.prepare('SELECT COUNT(*) as count FROM users').get();
if (userCount.count === 0) {
  console.log('Empty database detected — seeding...');
  const hash = bcryptjs.hashSync('password123', 10);
  const adminId = db.prepare('INSERT INTO users (name, email, password_hash, role) VALUES (?,?,?,?)').run('Admin User','admin@taskflow.com', hash, 'admin').lastInsertRowid;
  const johnId  = db.prepare('INSERT INTO users (name, email, password_hash, role) VALUES (?,?,?,?)').run('John Doe','john@taskflow.com', hash, 'member').lastInsertRowid;
  const p1 = db.prepare('INSERT INTO projects (name, description, owner_id) VALUES (?,?,?)').run('Website Redesign','Redesign company website', adminId).lastInsertRowid;
  const p2 = db.prepare('INSERT INTO projects (name, description, owner_id) VALUES (?,?,?)').run('Mobile App','Build iOS and Android app', johnId).lastInsertRowid;
  const tickets = [
    ['Design homepage','Create new homepage design','in-progress','HIGH',p1,johnId],
    ['Setup database','Setup PostgreSQL database','done','HIGH',p1,adminId],
    ['Create navigation','Build responsive navigation','todo','MEDIUM',p1,johnId],
    ['Write tests','Write unit tests','todo','MEDIUM',p1,adminId],
    ['Fix CSS bugs','Fix cross-browser CSS issues','in-progress','LOW',p1,johnId],
    ['Design UI mockups','Create UI mockups for app','done','HIGH',p2,adminId],
    ['Setup backend API','Setup Express backend','in-progress','HIGH',p2,johnId],
    ['Implement auth','Implement JWT authentication','todo','HIGH',p2,adminId],
    ['Create API docs','Document API endpoints','todo','MEDIUM',p2,johnId],
    ['Deploy to staging','Deploy app to staging environment','todo','LOW',p2,adminId],
  ];
  const ins = db.prepare('INSERT INTO tickets (title,description,status,priority,project_id,assignee_id) VALUES (?,?,?,?,?,?)');
  tickets.forEach(t => ins.run(...t));
  console.log('✓ Auto-seed complete — login: admin@taskflow.com / password123');
}

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/tickets', ticketRoutes);
app.use('/api/users', userRoutes);
app.use('/api/reports', reportsRoutes);
app.use('/api/activity', activityRoutes);
app.use('/api/notifications', notificationsRoutes);
app.use('/api/search', searchRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Start server
app.listen(PORT, () => {
  console.log(`✓ Server running on http://localhost:${PORT}`);
});
