const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const connectDB = require('./config/db');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Set security headers
app.use(helmet());

// Enable CORS
app.use(cors());

// Body parser
app.use(express.json());

// Route files
const auth = require('./routes/authRoutes');
const plans = require('./routes/planRoutes');

// Mount routers
app.use('/api/v1/auth', auth);
app.use('/api/v1/plans', plans);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
