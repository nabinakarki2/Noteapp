const NoteModel = require("../Model/Note.Model");

exports.getNote = async (req, res) => {
  const note = await NoteModel.findAll();
  res.json(note);
};
exports.getNoteById = async (req, res) => {
  const id = req.params.id;
  const note = await NoteModel.findById(id);
  res.json(note);
};
exports.postNote = async (req, res) => {
  const { user_id, title, category, description } = req.body;
  const note = await NoteModel.create(user_id, title, category, description);
  res.json(note);
};
exports.deleteNote = async (req, res) => {
  const id = req.params.id;
  const note = await NoteModel.delete(id);
  res.json(note);
};
exports.updateNote = async (req, res) => {
  const id = res.params.id;
  const { title, category, description } = req.body;
  const note = await NoteModel.update(id, title, category, description);
  res.json(note);
};
