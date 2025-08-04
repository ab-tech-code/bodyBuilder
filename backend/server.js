const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const port = 3000;

app.use(cors());
app.use(bodyParser.json());

const dbPath = path.join(__dirname, 'db');
if (!fs.existsSync(dbPath)) {
  fs.mkdirSync(dbPath);
}

const usersFilePath = path.join(dbPath, 'users.json');
const contactsFilePath = path.join(dbPath, 'contacts.json');

if (!fs.existsSync(usersFilePath)) {
  fs.writeFileSync(usersFilePath, JSON.stringify([]));
}

if (!fs.existsSync(contactsFilePath)) {
  fs.writeFileSync(contactsFilePath, JSON.stringify([]));
}

app.get('/', (req, res) => {
    res.send('Backend Server is running!');
});

// Signup endpoint
app.post('/api/signup', (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const users = JSON.parse(fs.readFileSync(usersFilePath));

  if (users.find(user => user.email === email)) {
    return res.status(400).json({ message: 'User already exists' });
  }

  const newUser = { id: Date.now(), username, email, password };
  users.push(newUser);
  fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));

  res.status(201).json({ message: 'User created successfully' });
});

// Login endpoint
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  const users = JSON.parse(fs.readFileSync(usersFilePath));
  const user = users.find(user => user.email === email && user.password === password);

  if (user) {
    res.status(200).json({ message: 'Login successful' });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
});

// Contact form endpoint
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const contacts = JSON.parse(fs.readFileSync(contactsFilePath));
  const newContact = { id: Date.now(), name, email, message, date: new Date() };
  contacts.push(newContact);
  fs.writeFileSync(contactsFilePath, JSON.stringify(contacts, null, 2));

  res.status(201).json({ message: 'Message sent successfully' });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
