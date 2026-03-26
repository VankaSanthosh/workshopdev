const service = require("../services/note.service");

exports.createNote = async (req, res) => {
  const note = await service.createNote({
    ...req.body,
    userId: req.user.id
  });
  res.json(note);
};

exports.getNotes = async (req, res) => {
  const notes = await service.getNotes(req.user.id);
  res.json(notes);
};