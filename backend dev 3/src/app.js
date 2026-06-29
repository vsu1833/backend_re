const express = require('express')
const uploadFile = require('./services/storage.service')
const app = express()
const multer = require('multer')
app.use(express.json()) // to make sure that we can read the body of the request in json format (req)

const upload = multer({ storage:multer.memoryStorage() }) // to specify the destination folder for uploaded files

app.post("/create-post",upload.single("image"),async(req,res)=>
{
    console.log(req.body);
    console.log(req.file);
    const result = await uploadFile(req.file.buffer)
    console.log(result);
})

module.exports = app; 