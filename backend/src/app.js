const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json()); 

app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Server is running'
    });
});

const surveyRoutes = require('./route/survey');
app.use('/api/survey', surveyRoutes);

module.exports = app;