const mongoose = require('mongoose');

async function connectDB() {
    try {
        const mongoUri = process.env.MONGO_URI;

        if (!mongoUri) {
            throw new Error('MONGO_URI is not defined');
        }

        await mongoose.connect(mongoUri.trim())
        console.log('MongoDB connected successfully');
    }
    catch (error) {
        console.error('MongoDB connection failed:', error.message);
      
    }  
} 

module.exports = connectDB;