const express = require('express');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({ 
        message: 'API is running'
    });
});

app.use((req, res) => {
    res.status(404).json({
        message: 'Route not found'
    });
});

module.exports = app;
