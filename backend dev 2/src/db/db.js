const mongoose = require("mongoose"); // to connect server to db

async function connectDB() {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error("MONGO_URI is not defined");
  }

  await mongoose.connect(mongoUri);
  console.log("connected to DB");
}

module.exports = connectDB;
