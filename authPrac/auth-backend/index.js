console.log('index.js is running');
const express = require('express');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 5000;
const SECRET = 'secret';

app.use(cors());
app.use(bodyParser.json());

const users = [
  { id: 1, email: 'admin@example.com', password: '123', role: 'admin' },
  { id: 2, email: 'user@example.com', password: '123', role: 'user' },
];

app.post('/login', (req, res) => {
  const { email, password } = req.body;

  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ msg: 'Invalid credentials' });

  const token = jwt.sign({ id: user.id, role: user.role }, SECRET, { expiresIn: '1h' });

  res.json({
    token,
    email: user.email,
    role: user.role,
  });
});

app.listen(PORT, () => {
  console.log(`Mock Auth API running at http://localhost:${PORT}`);
});
