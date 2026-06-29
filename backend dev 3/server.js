const app = require("./src/app")
const connectDB = require("./src/db/db")
require("dotenv").config() // to read the environment variables from the .env file

connectDB();

app.listen(3000,()=>
{
    console.log("Server is running on port 3000");

})