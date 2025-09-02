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
    name: "Summer T-shirt",
    price: 20,
    images: ["/uploads/products/1745574792376.jpeg"],
    description: "Comfortable cotton T-shirt perfect for summer.",
    color: ["#FF0000", "#0000FF", "#FFFFFF"],
    size: ["S", "M", "L"],
    stock: 50,
    tags: ["comfort", "stylish", "light"],
    collections: ["summer"],
    category: "tshirt",
    isInStock: true,
  },
  {
    _id: new mongoose.Types.ObjectId(),
    name: "Summer Polo Shirt",
    price: 25,
    images: ["/uploads/products/1745574985377.svg"],
    description: "Casual polo shirt for the summer season.",
    color: ["#000000", "#000080", "#808080"],
    size: ["M", "L", "XL"],
    stock: 30,
    tags: ["casual", "cool", "comfort"],
    collections: ["summer"],
    category: "polo shirt",
    isInStock: true,
  },
  {
    _id: new mongoose.Types.ObjectId(),
    name: "Summer Shorts",
    price: 18,
    images: ["/uploads/products/1745575132920.svg"],
    description: "Stylish and breathable shorts for hot weather.",
    color: ["#C3B091", "#0000FF", "#000000"],
    size: ["S", "M", "L", "XL"],
    stock: 100,
    tags: ["cool", "breathable", "lightweight"],
    collections: ["summer"],
    category: "pants",
    isInStock: true,
  },
  {
    _id: new mongoose.Types.ObjectId(),
    name: "Winter Jacket",
    price: 100,
    images: ["/uploads/products/1745575271128.svg"],
    description: "Heavy-duty jacket to keep you warm this winter.",
    color: ["#000000", "#8B4513", "#808080"],
    size: ["M", "L", "XL"],
    stock: 25,
    tags: ["warm", "stylish", "heavy-duty"],
    collections: ["winter"],
    category: "jacket",
    isInStock: true,
  },
  {
    _id: new mongoose.Types.ObjectId(),
    name: "Thermal Shirt",
    price: 40,
    images: ["/uploads/products/1745575359000.svg"],
    description: "A shirt made of thermal fabric to keep you warm.",
    color: ["#FFFFFF", "#808080", "#0000FF"],
    size: ["S", "M", "L", "XL"],
    stock: 50,
    tags: ["warm", "thermal", "layering"],
    collections: ["winter"],
    category: "shirt",
    isInStock: true,
  },
  {
    _id: new mongoose.Types.ObjectId(),
    name: "Snow Boots",
    price: 75,
    images: ["/uploads/products/1745575462313.svg"],
    description: "Snow boots designed for extreme winter conditions.",
    color: ["#000000", "#8B4513"],
    size: ["7", "8", "9", "10"],
    stock: 40,
    tags: ["warm", "snowproof", "winter-ready"],
    collections: ["winter"],
    category: "shoes",
    isInStock: true,
  },
  {
    _id: new mongoose.Types.ObjectId(),
    name: "Men's Polo Shirt",
    price: 30,
    images: ["/uploads/products/1745575632059.jpeg"],
    description: "A classic polo shirt for men.",
    color: ["#FF0000", "#008000", "#000000"],
    size: ["S", "M", "L"],
    stock: 75,
    tags: ["classic", "men", "casual"],
    collections: ["spring"],
    category: "men",
    isInStock: true,
  },
  {
    _id: new mongoose.Types.ObjectId(),
    name: "Men's Shirt",
    price: 80,
    images: ["/uploads/products/1745575698075.svg"],
    description: "A classic shirt for men.",
    color: ["#FF0000", "#008000", "#000000"],
    size: ["S", "M", "L"],
    stock: 35,
    tags: ["classic", "men", "casual"],
    collections: ["spring"],
    category: "men",
    isInStock: true,
  },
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
  },
  {
    _id: new mongoose.Types.ObjectId(),
    name: "Winter Jacket 2024",
    price: 80,
    images: ["/uploads/products/1745576098010.jpeg"],
    description: "Warm winter jacket perfect for cold weather.",
    color: ["#000000", "#FFFFFF"],
    size: ["L", "M", "S"],
    stock: 30,
    tags: ["warm", "cozy", "stylish"],
    collections: ["winter"],
    category: "men",
    isInStock: true,
  },
  {
    _id: new mongoose.Types.ObjectId(),
    name: "Summer Shirt 2024",
    price: 30,
    images: ["/uploads/products/1745576243680.svg"],
    description: "Stylish and lightweight shirt for summer.",
    color: ["#FF5733", "#DAF7A6"],
    size: ["S", "M", "L"],
    stock: 50,
    tags: ["light", "fashionable", "summer"],
    collections: ["summer"],
    category: "women",
    isInStock: true,
  },
  {
    _id: new mongoose.Types.ObjectId(),
    name: "Men's Casual Shoes",
    price: 60,
    images: ["/uploads/products/1745576365904.svg"],
    description: "Stylish casual shoes for everyday use.",
    color: ["#000000", "#8B4513"],
    size: ["8", "9", "10"],
    stock: 80,
    tags: ["comfortable", "men", "casual"],
    collections: ["fall"],
    category: "men",
    isInStock: true,
  },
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
