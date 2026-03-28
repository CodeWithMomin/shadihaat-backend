
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config({path: './.env'});

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors())
app.use(express.json());

const authRoutes = require('./routes/authRoutes');
const vendorRoutes = require('./routes/vendorRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const aiRoutes = require('./ai/routes/aiRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/vendors', vendorRoutes);
app.use('/api/booking', bookingRoutes);
app.use('/api/ai', aiRoutes);
  // console.log(process.env.JWT_SECRET);
//   console.log("ENV KEYS:", Object.keys(process.env));
// console.log("OPENAI:", process.env.OPENAI_API_KEY);
// console.log("GEMINI:", process.env.GEMINI_API_KEY);
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });
// console.log("OPENAI KEY:", process.env.OPENAI_API_KEY);
