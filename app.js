const express = require('express');
const app = express();

app.use(express.json());

// require('./models/User');

const feedbackRoutes = require('./routes/feedbackroutes');
app.use('/api/feedbacks', feedbackRoutes);


const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

module.exports = app;

