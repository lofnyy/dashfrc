import express from 'express';
import cors from 'cors';
import { db, saveDatabase } from './database.js';

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Helper function to execute query and get results
function query(sql, params = []) {
  const stmt = db.prepare(sql);
  stmt.bind(params);
  const result = [];
  while (stmt.step()) {
    const row = stmt.getAsObject();
    result.push(row);
  }
  stmt.free();
  return result;
}

// Helper function to execute insert/update/delete
function execute(sql, params = []) {
  db.run(sql, params);
  saveDatabase();
}

// ============= USER ENDPOINTS =============

// Register user
app.post('/api/users/register', (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ error: 'Tüm alanlar gereklidir' });
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Geçerli bir email adresi girin' });
  }

  if (password.length < 4) {
    return res.status(400).json({ error: 'Şifre en az 4 karakter olmalıdır' });
  }

  try {
    // Check if username exists
    const existingUser = query('SELECT id FROM users WHERE username = ?', [username]);
    if (existingUser.length > 0) {
      return res.status(400).json({ error: 'Bu kullanıcı adı zaten kullanılıyor' });
    }

    // Check if email exists
    const existingEmail = query('SELECT id FROM users WHERE email = ?', [email]);
    if (existingEmail.length > 0) {
      return res.status(400).json({ error: 'Bu email adresi zaten kullanılıyor' });
    }

    const createdAt = new Date().toISOString();
    execute('INSERT INTO users (username, email, password, createdAt) VALUES (?, ?, ?, ?)', 
      [username, email, password, createdAt]);
    
    // Get the inserted user
    const users = query('SELECT id, username, email, createdAt FROM users WHERE username = ?', [username]);
    const user = users[0];

    res.status(201).json(user);
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ error: 'Sunucu hatası' });
  }
});

// Login user
app.post('/api/users/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Kullanıcı adı ve şifre gereklidir' });
  }

  try {
    const users = query('SELECT id, username, email, createdAt FROM users WHERE username = ? AND password = ?', 
      [username, password]);

    if (users.length === 0) {
      return res.status(401).json({ error: 'Kullanıcı adı veya şifre yanlış' });
    }

    res.json(users[0]);
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Sunucu hatası' });
  }
});

// Get all users
app.get('/api/users', (req, res) => {
  try {
    const users = query('SELECT id, username, email, createdAt FROM users');
    res.json(users);
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ error: 'Sunucu hatası' });
  }
});

// ============= TEAM ENDPOINTS =============

// Create team
app.post('/api/teams', (req, res) => {
  const { name, number, description, createdBy } = req.body;

  if (!name || !number || !createdBy) {
    return res.status(400).json({ error: 'Takım adı, numarası ve oluşturan kullanıcı gereklidir' });
  }

  const teamNumber = parseInt(number);
  if (isNaN(teamNumber) || teamNumber < 1 || teamNumber > 20000) {
    return res.status(400).json({ error: 'Takım numarası 1 ile 20000 arasında olmalıdır' });
  }

  try {
    // Check if number exists
    const existingTeam = query('SELECT id FROM teams WHERE number = ?', [teamNumber]);
    if (existingTeam.length > 0) {
      return res.status(400).json({ error: 'Bu takım numarası zaten kullanılıyor' });
    }

    const createdAt = new Date().toISOString();
    
    // Create team
    execute('INSERT INTO teams (name, number, description, createdBy, createdAt) VALUES (?, ?, ?, ?, ?)',
      [name, teamNumber, description || '', createdBy, createdAt]);
    
    // Get the inserted team
    const teams = query('SELECT * FROM teams WHERE number = ?', [teamNumber]);
    const team = teams[0];
    
    // Add creator as first member
    execute('INSERT INTO team_members (teamId, userId, joinedAt) VALUES (?, ?, ?)',
      [team.id, createdBy, createdAt]);

    const result = {
      ...team,
      members: [createdBy]
    };

    res.status(201).json(result);
  } catch (error) {
    console.error('Create team error:', error);
    res.status(500).json({ error: 'Sunucu hatası' });
  }
});

// Get all teams with members
app.get('/api/teams', (req, res) => {
  try {
    const teams = query('SELECT * FROM teams ORDER BY createdAt DESC');
    
    const teamsWithMembers = teams.map(team => {
      const members = query('SELECT userId FROM team_members WHERE teamId = ?', [team.id]);
      return {
        ...team,
        members: members.map(m => m.userId)
      };
    });

    res.json(teamsWithMembers);
  } catch (error) {
    console.error('Get teams error:', error);
    res.status(500).json({ error: 'Sunucu hatası' });
  }
});

// Join team
app.post('/api/teams/:teamId/join', (req, res) => {
  const { teamId } = req.params;
  const { userId } = req.body;

  if (!userId) {
    return res.status(400).json({ error: 'Kullanıcı ID gereklidir' });
  }

  try {
    // Check if already a member
    const existing = query('SELECT * FROM team_members WHERE teamId = ? AND userId = ?', 
      [teamId, userId]);

    if (existing.length > 0) {
      return res.status(400).json({ error: 'Zaten bu takımın üyesisiniz' });
    }

    // Add member
    execute('INSERT INTO team_members (teamId, userId, joinedAt) VALUES (?, ?, ?)',
      [teamId, userId, new Date().toISOString()]);

    res.json({ message: 'Takıma başarıyla katıldınız' });
  } catch (error) {
    console.error('Join team error:', error);
    res.status(500).json({ error: 'Sunucu hatası' });
  }
});

// Leave team
app.post('/api/teams/:teamId/leave', (req, res) => {
  const { teamId } = req.params;
  const { userId } = req.body;

  if (!userId) {
    return res.status(400).json({ error: 'Kullanıcı ID gereklidir' });
  }

  try {
    // Check if user is the creator
    const teams = query('SELECT createdBy FROM teams WHERE id = ?', [teamId]);

    if (teams.length > 0 && teams[0].createdBy === userId) {
      return res.status(400).json({ error: 'Takım kurucusu takımdan ayrılamaz' });
    }

    // Remove member
    execute('DELETE FROM team_members WHERE teamId = ? AND userId = ?', [teamId, userId]);

    res.json({ message: 'Takımdan başarıyla ayrıldınız' });
  } catch (error) {
    console.error('Leave team error:', error);
    res.status(500).json({ error: 'Sunucu hatası' });
  }
});

// Delete team
app.delete('/api/teams/:teamId', (req, res) => {
  const { teamId } = req.params;
  const { userId } = req.body;

  if (!userId) {
    return res.status(400).json({ error: 'Kullanıcı ID gereklidir' });
  }

  try {
    // Check if user is the creator
    const teams = query('SELECT createdBy FROM teams WHERE id = ?', [teamId]);

    if (teams.length === 0) {
      return res.status(404).json({ error: 'Takım bulunamadı' });
    }

    if (teams[0].createdBy !== userId) {
      return res.status(403).json({ error: 'Sadece takım kurucusu takımı silebilir' });
    }

    // Delete team members first
    execute('DELETE FROM team_members WHERE teamId = ?', [teamId]);
    
    // Delete team
    execute('DELETE FROM teams WHERE id = ?', [teamId]);

    res.json({ message: 'Takım başarıyla silindi' });
  } catch (error) {
    console.error('Delete team error:', error);
    res.status(500).json({ error: 'Sunucu hatası' });
  }
});

// ============= TASK ENDPOINTS =============

// Get tasks for a team
app.get('/api/teams/:teamId/tasks', (req, res) => {
  const { teamId } = req.params;

  try {
    const tasks = query('SELECT * FROM tasks WHERE teamId = ? ORDER BY date ASC', [teamId]);
    res.json(tasks);
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({ error: 'Sunucu hatası' });
  }
});

// Create task
app.post('/api/teams/:teamId/tasks', (req, res) => {
  const { teamId } = req.params;
  const { title, date, createdBy } = req.body;

  if (!title || !date || !createdBy) {
    return res.status(400).json({ error: 'Tüm alanlar gereklidir' });
  }

  try {
    const createdAt = new Date().toISOString();
    
    execute('INSERT INTO tasks (teamId, title, date, completed, createdBy, createdAt) VALUES (?, ?, ?, 0, ?, ?)',
      [teamId, title, date, createdBy, createdAt]);
    
    const tasks = query('SELECT * FROM tasks WHERE teamId = ? AND title = ? AND date = ? ORDER BY id DESC LIMIT 1', 
      [teamId, title, date]);
    
    res.status(201).json(tasks[0]);
  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({ error: 'Sunucu hatası' });
  }
});

// Toggle task completion
app.patch('/api/tasks/:taskId/toggle', (req, res) => {
  const { taskId } = req.params;

  try {
    const tasks = query('SELECT completed FROM tasks WHERE id = ?', [taskId]);
    
    if (tasks.length === 0) {
      return res.status(404).json({ error: 'Görev bulunamadı' });
    }

    const newCompleted = tasks[0].completed === 1 ? 0 : 1;
    execute('UPDATE tasks SET completed = ? WHERE id = ?', [newCompleted, taskId]);

    res.json({ message: 'Görev güncellendi', completed: newCompleted === 1 });
  } catch (error) {
    console.error('Toggle task error:', error);
    res.status(500).json({ error: 'Sunucu hatası' });
  }
});

// Delete task
app.delete('/api/tasks/:taskId', (req, res) => {
  const { taskId } = req.params;

  try {
    execute('DELETE FROM tasks WHERE id = ?', [taskId]);
    res.json({ message: 'Görev silindi' });
  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({ error: 'Sunucu hatası' });
  }
});

// ============= POST ENDPOINTS =============

// Get posts for a team
app.get('/api/teams/:teamId/posts', (req, res) => {
  const { teamId } = req.params;

  try {
    const posts = query('SELECT * FROM posts WHERE teamId = ? ORDER BY createdAt DESC', [teamId]);
    
    // Get likes for each post
    const postsWithLikes = posts.map(post => {
      const likes = query('SELECT userId FROM post_likes WHERE postId = ?', [post.id]);
      return {
        ...post,
        likes: likes.map(l => l.userId)
      };
    });

    res.json(postsWithLikes);
  } catch (error) {
    console.error('Get posts error:', error);
    res.status(500).json({ error: 'Sunucu hatası' });
  }
});

// Create post
app.post('/api/teams/:teamId/posts', (req, res) => {
  const { teamId } = req.params;
  const { content, createdBy } = req.body;

  if (!content || !createdBy) {
    return res.status(400).json({ error: 'İçerik ve kullanıcı gereklidir' });
  }

  try {
    const createdAt = new Date().toISOString();
    
    execute('INSERT INTO posts (teamId, content, createdBy, createdAt) VALUES (?, ?, ?, ?)',
      [teamId, content, createdBy, createdAt]);
    
    const posts = query('SELECT * FROM posts WHERE teamId = ? AND createdBy = ? ORDER BY id DESC LIMIT 1', 
      [teamId, createdBy]);
    
    const post = posts[0];
    res.status(201).json({ ...post, likes: [] });
  } catch (error) {
    console.error('Create post error:', error);
    res.status(500).json({ error: 'Sunucu hatası' });
  }
});

// Like/Unlike post
app.post('/api/posts/:postId/like', (req, res) => {
  const { postId } = req.params;
  const { userId } = req.body;

  if (!userId) {
    return res.status(400).json({ error: 'Kullanıcı ID gereklidir' });
  }

  try {
    const existing = query('SELECT * FROM post_likes WHERE postId = ? AND userId = ?', [postId, userId]);

    if (existing.length > 0) {
      // Unlike
      execute('DELETE FROM post_likes WHERE postId = ? AND userId = ?', [postId, userId]);
      res.json({ message: 'Beğeni kaldırıldı', liked: false });
    } else {
      // Like
      execute('INSERT INTO post_likes (postId, userId) VALUES (?, ?)', [postId, userId]);
      res.json({ message: 'Beğenildi', liked: true });
    }
  } catch (error) {
    console.error('Like post error:', error);
    res.status(500).json({ error: 'Sunucu hatası' });
  }
});

// Delete post
app.delete('/api/posts/:postId', (req, res) => {
  const { postId } = req.params;
  const { userId } = req.body;

  if (!userId) {
    return res.status(400).json({ error: 'Kullanıcı ID gereklidir' });
  }

  try {
    const posts = query('SELECT createdBy FROM posts WHERE id = ?', [postId]);

    if (posts.length === 0) {
      return res.status(404).json({ error: 'Gönderi bulunamadı' });
    }

    if (posts[0].createdBy !== userId) {
      return res.status(403).json({ error: 'Sadece kendi gönderilerinizi silebilirsiniz' });
    }

    // Delete likes first
    execute('DELETE FROM post_likes WHERE postId = ?', [postId]);
    
    // Delete post
    execute('DELETE FROM posts WHERE id = ?', [postId]);

    res.json({ message: 'Gönderi silindi' });
  } catch (error) {
    console.error('Delete post error:', error);
    res.status(500).json({ error: 'Sunucu hatası' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 API endpoints available at http://localhost:${PORT}/api`);
});
