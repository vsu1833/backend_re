const mongoose = require("mongoose");


async function connectDB() {
    await mongoose.connect("mongodb+srv://x:gShsFSbfmM5HEIwI@backendyt.geq9r41.mongodb.net/halley")
    console.log("Database connected successfully")
}

module.exports = connectDB