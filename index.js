require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const userRoutes = require('./route/userRoute');
const blogRoutes = require('./route/blogRoute');
const productRoutes = require('./route/productRoute');

const app = express();
// MIDDLEWARES
app.use(express.json());

app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  credentials: true // Include this if you send cookies or authorization headers
}));

const PORT = process.env.PORT || 5000;
// HOME ROUTE
app.get('/', (req, res) => {
  res.send('Welcome to the backend server wof');
});
// USER ROUTES
app.use("/api/users", userRoutes);
// BLOG ROUTES
app.use("/api/blogs", blogRoutes);
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
// PRODUCT ROUTES
app.use("/api/products", productRoutes);
// app.listen(PORT, () => {
  // console.log(`Server is running on port ${PORT}`);
// });
// connect to the database
connectDB();