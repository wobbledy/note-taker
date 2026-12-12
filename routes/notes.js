const notes = require('express').Router();
const { readFromFile, readAndAppend, writeToFile, } = require('../helpers/fsUtils');
const { v4: uuidv4 } = require('uuid');
const fs = require('fs');

// Returns all saved notes
notes.get('/', (req, res) => {
    readFromFile('./db/db.json').then((data) => res.json(JSON.parse(data)));
});

// Post Route for new note
notes.post('/', (req, res) => {
    console.log(req.body);
  
    const { title, text } = req.body;
  
    if (req.body) {
      const newNote = {
        title,
        text,
        id: uuidv4(),
      };
  
      readAndAppend(newNote, './db/db.json');
      res.json(`Note added successfully`);
    } else {
      res.error('Error in adding Note');
    }
  });

// Delete Route for a note, matched by its id
notes.delete('/:id', (req, res) => {
    const allNotes = JSON.parse(fs.readFileSync('./db/db.json', 'utf8'));
    const remainingNotes = allNotes.filter((note) => note.id !== req.params.id);
    fs.writeFileSync('./db/db.json', JSON.stringify(remainingNotes, null, 4));
    res.json(`Note ${req.params.id} deleted`);
  });

module.exports = notes;