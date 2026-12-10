const Blog = require("../model/blogModel.js");

// Create a new blog post
const createBlog = async (req, res) => {
    try {
        const { title, content, image, category } = req.body;
        const userId = req.user._id;

        // check required fields
        if (!title || !content) {
            return res.status(400).json({ message: "Please fill in all required fields" });
        }
        // create new blog post
        const blog = new Blog({
            title,
            content,
            image,
            category,
            author: req.user._id,
        });
       const populatedBlog =  await Blog.findById(blog._id).populate('author', '-password');
        await blog.save();
        res.status(201).json({ message: "Blog post created successfully", blog: populatedBlog });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }       
};
// get all blogs
const getAllBlogs = async (req, res) => {
    try {
        const blogs = await Blog.find().populate('author', '-password');
        res.status(200).json({ blogs });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};
// get a single blog post BY Id
const getBlogById = async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id).populate('author', '-password');        
        if (!blog) {
            return res.status(404).json({ message: "Blog post not found" });
        }   
        res.status(200).json({ blog });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};
//update a blog post by ID
const updateBlogById = async (req, res) => {
    try {
        const blogId = req.params.id;
        const { title, content, image, category } = req.body;
        const blog = await Blog.findByIdAndUpdate(blogId).populate("author", "-password");
     
        if (!blog) {
            return res.status(404).json({ message: "blog post not found" });
        }

    //     //check if the authenticated user is the author of the blog post
    //     if (blog.author.toString() !== req.user._id.toString())
    //     {
    //         return res.status(403).json({ message: "unauthorized to update this blog post, this is not your blog post" });
    // } 
    
    //update the blog post
        blog.title = title;
        blog.content = content;
        blog.image = image
        blog.category = category;
        await blog.save();
        res.status(200).json({ message: "blog post updated successfully", blog });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "server error" });
    }
};
// delete a blog post by ID
const deleteBlogById = async (req, res) => {
    try {
        const blogId = req.params.id;
        const blog = await Blog.findById(blogId);
        if (!blog) {
            return res.status(404).json({ message: "blog post not found" });
        }
        await Blog.findByIdAndDelete(blogId);
        res.status(200).json({ message: "blog post deleted successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "server error" });
    }
};
module.exports = { createBlog, getAllBlogs, getBlogById , updateBlogById, deleteBlogById };