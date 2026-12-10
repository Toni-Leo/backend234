const Product = require("../model/productModel.js");

// Create a new product post
const createProduct = async (req, res) => {
    try {
        const { title, description, image, category, price } = req.body;
        const userId = req.user._id;

        // check required fields
        if (!title || !description || !price) {
            return res.status(400).json({ message: "Please fill in all required fields" });
        }
        // create new product post
        const product = new Product({
            title,
            description,
            image,
            category,
            price,
            author: req.user._id,
        });
       const populatedProduct =  await product.populate('author', '-password');
        await product.save();
        res.status(201).json({ message: "Product post created successfully", product: populatedProduct });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }       
};
// get all products
const getAllProducts = async (req, res) => {
    try {
        const products = await Product.find().populate('author', '-password');
        res.status(200).json({ products });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};
// get a single product post BY Id
const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id).populate('author', '-password');        
        if (!product) {
            return res.status(404).json({ message: "Product post not found" });
        }   
        res.status(200).json({ product });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};
//update a product post by ID
const updateProductById = async (req, res) => {
    try {
        const productId = req.params.id;
        const { title, description, image, category, price } = req.body;
        const product = await Product.findByIdAndUpdate(productId).populate("author", "-password");
     
        if (!product) {
            return res.status(404).json({ message: "Product post not found" });
        }

    //     //check if the authenticated user is the author of the blog post
    //     if (blog.author.toString() !== req.user._id.toString())
    //     {
    //         return res.status(403).json({ message: "unauthorized to update this blog post, this is not your blog post" });
    // } 
    
    //update the blog post
        product.title = title;
        product.description = description;
        product.image = image;
        product.category = category;
        product.price = price;
        await product.save();
        res.status(200).json({ message: "Product post updated successfully", product });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "server error" });
    }
};
// delete a product post by ID
const deleteProductById = async (req, res) => {
    try {
        const productId = req.params.id;
        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({ message: "Product post not found" });
        }
        await Product.findByIdAndDelete(productId);
        res.status(200).json({ message: "Product post deleted successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "server error" });
    }
};
module.exports = { createProduct};