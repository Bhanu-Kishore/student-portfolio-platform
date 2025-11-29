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

// --- Middleware Setup and CORS Configuration ---

// Define the allowed origins using environment variables
// It includes localhost for development and CLIENT_URL for production
const allowedOrigins = [process.env.CLIENT_URL, "http://localhost:5173", "http://localhost:3000"];

app.use(express.json());

// Set up CORS with dynamic origin checking
app.use(cors({
  // Check if the request origin is in our allowed list
  origin: (origin, callback) => {
    // Allow requests with no origin (like mobile apps or local testing)
    if (!origin) return callback(null, true); 
    
    // Check if the origin is in our allowed list
    if (allowedOrigins.indexOf(origin) === -1) {
      const msg = 'The CORS policy for this site does not allow access from the specified Origin.';
      return callback(new Error(msg), false);
    }
    return callback(null, true);
  },
  credentials: true // Crucial for sending cookies/headers (like JWTs)
}));
// -------------------------------------------------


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