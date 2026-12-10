const express = require("express");
const router = express.Router();
const { createProduct } = require("../controller/productController.js");

const protect = require("../middleWare/authmiddleware.js");


// route to create a new product
router.post("/create", protect, createProduct);

module.exports = router;