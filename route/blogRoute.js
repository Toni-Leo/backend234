const express = require("express");
const router = express.Router();
const { createBlog } = require("../controller/blogController.js");
const { getAllBlogs } = require("../controller/blogController.js");
const { getBlogById } = require("../controller/blogController.js");
const { updateBlogById } = require("../controller/blogController.js");
const { deleteBlogById } = require("../controller/blogController.js");

const protect = require("../middleWare/authmiddleware.js");


// route to create a new blog post
router.post("/create", protect, createBlog);
// route to get all blog posts
router.get("/all",  getAllBlogs);
// route to get a single blog post by id
router.get("/singleblog/:id", getBlogById);
// route to update a blog post by id
router.put("/updateblog/:id", protect, updateBlogById);
// route to delete a blog post by id
router.delete("/deleteblog/:id", protect, deleteBlogById);
module.exports = router;