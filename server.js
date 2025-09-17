// server.js
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes
app.get('/api/records/:userId', (req, res) => {
  res.json({ message: `Records for user ${req.params.userId}` });
});

app.post('/api/appointments', (req, res) => {
  res.json({ message: 'Appointment created', data: req.body });
});

app.get('/api/hospitals', (req, res) => {
  res.json([{ name: 'Hospital A', beds: 10 }]);
});

app.post('/api/hospitals/book', (req, res) => {
  res.json({ message: 'Bed booked', data: req.body });
});

app.get('/api/reviews', (req, res) => {
  res.json([{ title: 'Great care', rating: 5 }]);
});

app.post('/api/reviews', (req, res) => {
  res.json({ message: 'Review added', data: req.body });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
