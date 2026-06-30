const express = require('express');
const noteModel = require('./models/note.model');

const app = express();

app.use(express.json());

app.post('/notes', async (req, res) => {

    try {

    const data = req.body
    await noteModel.create({
        title: data.title,
        description: data.description
    })
    res.status(201).json({
        message: 'note created successfully'
    })

    } catch (error) {
        res.status(500).json({
            message: 'failed to create note',
            error: error.message
        })
    }

})

/* 
 find -> [{}{}] or []
 findOne -> {} or null
*/
app.get('/notes', async (req, res) => {
    try {
        const notes = await noteModel.findOne(
            {
            title : "test_title2"
            }
        );
        res.status(200).json({
            message: 'notes fetched successfully',
            notes: notes
        });
    } catch (error) {
        res.status(500).json({
            message: 'failed to fetch notes',
            error: error.message
        });
    }
});

/*

app.get('./notes', async (req,res)=>{
    try {
        const notes = await noteModel.find();
            res.status(200).json({
                message: 'notes fetched successfully',
                notes: notes
            });
    } catch (error) {   
        res.status(500).json({
            message: 'failed to fetch notes',
            error: error.message
        });
    }
})

*/

app.delete('/notes/:id', async (req,res)=>{
        try {
            const id = req.params.id
            await noteModel.findByIdAndDelete({
                _id : id
            })
            res.status((200)).json({
                message : "note deleted successfully"
            })
        }
        catch(error)
        {
res.starus(500).json({
    message : "failed to delete note",
    error : error.message
})
        }
    })



app.patch('/notes/:id', async (req,res)=>
{
    const id = req.params.id 
    const description = req.body.description
    await noteModel.findByIdAndUpdate({
        _id : id
    },
    {
        description : description
    })
    res.status(200).json({  

        message : "note updated successfully"
    })

})


module.exports = app