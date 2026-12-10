const express = require("express");
const router = express.Router();
const { registerUser} = require("../controller/userController");
const { loginUser } = require("../controller/userController");
const { getAllUsers } = require("../controller/userController");
const { getUserById } = require("../controller/userController");
const { deleteUserById } = require("../controller/userController");
const { updateUser } = require("../controller/userController");

// register a new route
router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/", getAllUsers);
router.get("/:id", getUserById);
router.delete("/:id", deleteUserById);
router.put("/user/:id", updateUser);
module.exports = router;