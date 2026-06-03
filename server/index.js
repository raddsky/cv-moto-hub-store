const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from React build
app.use(express.static(path.join(__dirname, '../client/build')));

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'CV Moto Hub Store API is running' });
});

app.get('/api/parts', (req, res) => {
  // Placeholder: return sample motorcycle parts
  res.json([
    { id: 1, name: 'Brake Pads', price: 45.99, category: 'Brakes' },
    { id: 2, name: 'Air Filter', price: 25.50, category: 'Engine' },
    { id: 3, name: 'Chain', price: 89.99, category: 'Drivetrain' }
  ]);
});

// Serve React app for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/build/index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

