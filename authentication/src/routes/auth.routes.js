const express = require('express');

const controller = require('../controllers/auth.controller');

const router = express.Router();


router.post("/register",  (req, res) => {
    try {
        const { username, email, password } = req.body;
    }
    catch (error) {
        res.status(500).json({
            message: 'failed to register user',
            error: error.message
        })
    }   
})