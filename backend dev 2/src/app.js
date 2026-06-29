const express = require("express");
const noteModel = require("./models/note.model");
const app = express();
/*node = {title,description} */

app.use(express.json());
/*
POST /notes => create a note
GET /notes => Get all notes
DELETE /notes/:id => Delete a note
PATCH /notes/:id => Update a note

*/

app.post("/notes", async (req, res) => {
  const data = req.body; /* {title,description} */
  await noteModel.create({
    title: data.title,
    description: data.description,
  });

  res.status(201).json({
    message: "Note Created",
  });
});

app.get("/notes", async (req, res) => {
  const notes = await noteModel.find();
  res.status(200).json({
    message: "Notes fetched successfully",
    notes: notes,
  });
});

/*
find => [{},{}] or []
findOne =? {} or null

app.get("/notes", async (req, res) => {
  const notes = await noteModel.findOne({
    title:"test_title1"
  });
  res.status(200).json({
    message: "Notes fetched successfully",
    notes: notes,
  });
});
*/

app.delete("/notes/:id", async (req, res) => {
  const id = req.params.id;
  await noteModel.findOneAndDelete({
    _id: id,
  });
  res.status(200).json({
    message: "Note deleted successfully",
  });
});
module.exports = app;


app.patch("/notes/:id", async (req, res) =>
{
  const id = req.params.id
  const description = req.body.description
  await noteModel.findOneAndUpdate({
    _id: id // on wht basis u will find
  }, { description: description }) 
  res.status(200).json({
    message:"Note updated successfully"
  })
})

