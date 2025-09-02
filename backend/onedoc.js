import mongoose from "mongoose";

import Product from "./models/product.model.js"; // Adjust the path to where your product model is defined

// Connection to MongoDB

mongoose
  .connect("mongodb://localhost:27017/ecommerce", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Data to be inserted with new ObjectIDs

const products = [
  {
    _id: new mongoose.Types.ObjectId(),
    name: "Kid's Shirt",
    price: 55,
    images: ["/uploads/products/1745575883269.svg"],
    description: "A classic shirt for kids.",
    color: ["#FF0000", "#008000", "#000000"],
    size: ["S", "M", "L"],
    stock: 30,
    tags: ["classic", "men", "casual"],
    collections: ["spring"],
    category: "kids",
    isInStock: true,
  }
];

// Inserting the data

async function insertData() {
  try {
    await Product.insertMany(products);
    console.log("Products inserted successfully");
    mongoose.connection.close();
  } catch (error) {
    console.error("Error inserting products:", error);
  }
}

insertData();
