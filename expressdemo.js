// import express from 'express';
// const app = express();
// const PORT = 3000;

// // === Global Middleware (runs on EVERY request) ===
// app.use((req, res, next) => {
//   console.log(`Global: ${req.method} ${req.url}`); // 1st middleware
//   next(); // continue to next
// });

// app.use(express.json()); // 2nd middleware (auto parses JSON body)

// // === Router for /api/users ===
// const userRouter = express.Router();

// // === Router-level middleware (runs for ALL /api/users routes) ===
// userRouter.use((req, res, next) => {
//   console.log(`User Router: ${req.method} ${req.url}`); // 3rd middleware
//   next(); // continue
// });

// // === Routes in userRouter ===
// userRouter.get('/', (req, res) => {
//   res.json({ message: 'All users' });
// });

// userRouter.post('/', (req, res) => {
//   console.log('POST handler: Creating user with data', req.body);
//   res.status(201).json({ message: 'User created', data: req.body });
// });

// // === Mount the router ===
// app.use('/api/users', userRouter);

// // === 404 Handler (runs if no route matches) ===
// app.use((req, res) => {
//   res.status(404).json({ error: 'Not found' });
// });

// // === Start Server ===
// app.listen(PORT, () => {
//   console.log(`Server started on port ${PORT}`);
// });

import express from 'express';

const app = express();
const PORT = 3000;

// Important: Parse JSON bodies
//app.use(express.json());

// === Your userRouter code ===
const userRouter = express.Router();

// Logs every request to user routes
userRouter.use((req, res, next) => {
  console.log(`User Router: ${req.method} ${req.url}`);
  next();
});

// GET: List users
userRouter.get('/', (req, res) => {
  res.json({ 
    message: 'All users',
    users: `[{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }]`
  });
});

// POST: Create user
userRouter.post('/', (req, res) => {
  console.log('POST handler: Creating user with data', req);
  res.send({ 
    message: 'User created successfully!',
    data: req.body 
  })
  res.status(201).json({ 
    message: 'User created successfully!',
    data: req.body 
  });
});

// Mount router at /api/users
app.use('/api/users', userRouter);

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});