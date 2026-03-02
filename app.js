const express = require('express');
const app = express();
app.use(express.json())

const notes = []

app.get('/', (req, res) => {
    res.send("Hello its a note app.")
})

app.post('/send-notes', (req, res) => {
    notes.push(req.body)
    res.status(201).json({ notes, message: "note created successfully..." })
})

app.get('/get-notes', (req, res) => {
    res.send(notes);
    res.status(201).json({ message: "notes fetch successfully..." })
})

app.delete('/delete-notes/:index', (req, res) => {  // http://localhost:3000/notes/5
    const index = req.params.index  
    delete notes[ index ]
    res.status(200).json({ message: "Deleted successfully..."})
})

app.patch('/edit-notes/:index', (req, res) => {
    const index = req.params.index
    const {text, discription} = req.body

    notes[ index ].text = text
    notes[ index ].discription = discription 

    res.status(200).json({ message: "Edited successfully..."})
})

module.exports = app