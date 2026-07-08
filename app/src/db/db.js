const mongoose = require('mongoose');

async function connectDB() {
    try {
        await mongoose.connect('mongodb+srv://x:gShsFSbfmM5HEIwI@backendyt.geq9r41.mongodb.net/project1');
        console.log('Database connected successfully');
    } catch (error) {
        console.error('Database connection failed:', error.message);
        throw error;
    }
}

module.exports = connectDB;
