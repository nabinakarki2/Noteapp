const express = require("express");
const UserController = require("../Controller/User.Controller");
const router = express.Router();
router.get("/", UserController.getUser);
router.get("/:id", UserController.getUserById);
router.post("/signup", UserController.createUser);
router.delete("/:id", UserController.deleteUser);
module.exports = router;
