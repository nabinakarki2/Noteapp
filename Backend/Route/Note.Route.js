const express = require("express");
const NoteController = require("../Controller/Note.Controller");
const router = express.Router();
router.get("/", NoteController.getNote);
router.get("/:id", NoteController.getNoteById);
router.post("/", NoteController.postNote);
router.delete("/:id", NoteController.deleteNote);
router.put("/:id", NoteController.updateNote);
module.exports = router;
