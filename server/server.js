// Import necessary packages
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Import the routes files
const usersRouter = require('./routes/users');
const projectsRouter = require('./routes/projects');
const teachersRouter = require('./routes/teachers');

// Create the Express app
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware setup
app.use(express.json());
app.use(cors());

// Database Connection
const uri = process.env.ATLAS_URI;

mongoose.connect(uri)
  .then(() => {
    console.log('MongoDB database connection established successfully');
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
  });

// Basic API Route
app.get('/', (req, res) => {
  res.send('Welcome to the Student Portfolio Platform API!');
});

// Use the routes
app.use('/users', usersRouter);
app.use('/projects', projectsRouter);
app.use('/teachers', teachersRouter);

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port: ${PORT}`);
});