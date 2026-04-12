import db from './db.js';
import bcryptjs from 'bcryptjs';

const seed = () => {
  try {
    // Clear existing data
    db.exec('DELETE FROM comments');
    db.exec('DELETE FROM tickets');
    db.exec('DELETE FROM projects');
    db.exec('DELETE FROM users');

    // Create users
    const hashedPasswordAdmin = bcryptjs.hashSync('password123', 10);
    const hashedPasswordJohn = bcryptjs.hashSync('password123', 10);

    const adminStmt = db.prepare(
      'INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)'
    );
    const adminId = adminStmt.run('Admin User', 'admin@taskflow.com', hashedPasswordAdmin, 'admin').lastInsertRowid;

    const johnStmt = db.prepare(
      'INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)'
    );
    const johnId = johnStmt.run('John Doe', 'john@taskflow.com', hashedPasswordJohn, 'member').lastInsertRowid;

    // Create projects
    const projectStmt = db.prepare(
      'INSERT INTO projects (name, description, owner_id) VALUES (?, ?, ?)'
    );
    const project1Id = projectStmt.run('Website Redesign', 'Redesign company website', adminId).lastInsertRowid;
    const project2Id = projectStmt.run('Mobile App', 'Build iOS and Android app', johnId).lastInsertRowid;

    // Create tickets
    const ticketStmt = db.prepare(
      'INSERT INTO tickets (title, description, status, priority, project_id, assignee_id) VALUES (?, ?, ?, ?, ?, ?)'
    );

    const tickets = [
      { title: 'Design homepage', description: 'Create new homepage design', status: 'in-progress', priority: 'high', projectId: project1Id, assigneeId: johnId },
      { title: 'Setup database', description: 'Setup PostgreSQL database', status: 'done', priority: 'high', projectId: project1Id, assigneeId: adminId },
      { title: 'Create navigation', description: 'Build responsive navigation', status: 'todo', priority: 'medium', projectId: project1Id, assigneeId: johnId },
      { title: 'Write tests', description: 'Write unit tests', status: 'todo', priority: 'medium', projectId: project1Id, assigneeId: adminId },
      { title: 'Fix CSS bugs', description: 'Fix cross-browser CSS issues', status: 'in-progress', priority: 'low', projectId: project1Id, assigneeId: johnId },
      { title: 'Design UI mockups', description: 'Create UI mockups for app', status: 'done', priority: 'high', projectId: project2Id, assigneeId: adminId },
      { title: 'Setup backend API', description: 'Setup Express backend', status: 'in-progress', priority: 'high', projectId: project2Id, assigneeId: johnId },
      { title: 'Implement auth', description: 'Implement JWT authentication', status: 'todo', priority: 'high', projectId: project2Id, assigneeId: adminId },
      { title: 'Create API docs', description: 'Document API endpoints', status: 'todo', priority: 'medium', projectId: project2Id, assigneeId: johnId },
      { title: 'Deploy to staging', description: 'Deploy app to staging environment', status: 'todo', priority: 'low', projectId: project2Id, assigneeId: adminId }
    ];

    const ticketIds = [];
    for (const ticket of tickets) {
      const id = ticketStmt.run(
        ticket.title,
        ticket.description,
        ticket.status,
        ticket.priority,
        ticket.projectId,
        ticket.assigneeId
      ).lastInsertRowid;
      ticketIds.push(id);
    }

    // Create comments
    const commentStmt = db.prepare(
      'INSERT INTO comments (content, ticket_id, author_id) VALUES (?, ?, ?)'
    );

    const comments = [
      { content: 'Started working on this', ticketId: ticketIds[0], authorId: johnId },
      { content: 'Good progress so far', ticketId: ticketIds[0], authorId: adminId },
      { content: 'Database is ready for use', ticketId: ticketIds[1], authorId: adminId },
      { content: 'Need to check mobile view', ticketId: ticketIds[2], authorId: johnId },
      { content: 'Tests are passing', ticketId: ticketIds[3], authorId: adminId }
    ];

    for (const comment of comments) {
      commentStmt.run(comment.content, comment.ticketId, comment.authorId);
    }

    console.log('✓ Database seeded successfully');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seed();
