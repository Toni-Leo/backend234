const mongoose = require('mongoose');
const productSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
        },
        description: {
            type: String,
            required: true,
        },
        image: {
            type: String,
            required: true,
        },
        category: {
            type: String,
            enum: ['Electronics', 'Clothing', 'Books', 'Home', 'Sports'],
            required: true,

            
        },
          price: {
            type: Number,
            required: true,
          
            
        },
    

        author: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
             required: true,
        },
    },
    { timestamps: true },
);
module.exports = mongoose.model('Product', productSchema);
    