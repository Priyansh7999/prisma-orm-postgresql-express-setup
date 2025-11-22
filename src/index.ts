import express from 'express';
import { prisma } from '../lib/prisma.js'; // explicit .js extension

const app = express();
app.use(express.json());

// Root route
app.get('/', (req, res) => res.send('Hello Prisma + Express!'));

// Create user
app.post('/users', async (req, res) => {
  const { name, email } = req.body;
  try {
    const user = await prisma.user.create({ data: { name, email } });
    res.json(user);
  } catch (error) {
    res.status(400).json({ error });
  }
});

// Get all users with posts
app.get('/users', async (req, res) => {
  const users = await prisma.user.findMany({ include: { posts: true } });
  res.json(users);
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
