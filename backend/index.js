
// --- --- --- --- --- --- --- --- --- ---
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Load environment variables from a .env file
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// --- Middleware ---
// Enable Cross-Origin Resource Sharing
app.use(cors());
// Enable express to parse JSON bodies in requests
app.use(express.json());

// --- Database Connection ---
const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/taskflow';

mongoose.connect(mongoURI)
  .then(() => console.log('MongoDB connected successfully.'))
  .catch(err => console.error('MongoDB connection error:', err));

// --- API Routes ---
const taskRoutes = require('./routes');
app.use('/api', taskRoutes);

// --- Start the Server ---
app.listen(PORT, () => {
  console.log(`Server is running on port: ${PORT}`);
});
