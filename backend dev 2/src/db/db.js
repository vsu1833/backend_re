const mongoose = require("mongoose"); // to connect server to db

async function connectDB()
{
  await mongoose.connect("mongodb+srv://x:gShsFSbfmM5HEIwI@backendyt.geq9r41.mongodb.net/halley")
  console.log("connected to DB");
  
  
}

module.exports = connectDB;