const express = require("express");
const NoteController = require("../Controller/Note.Controller");
const router = express.Router();
router.get("/", NoteController.getNote);
router.get("/:id", NoteController.getNoteById);
router.post("/", NoteController.postNote);
module.exports = router;
