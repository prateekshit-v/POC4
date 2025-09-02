import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import path from "path";
import productRouter from "./routers/product.router.js";
import cartRouter from "./routers/cart.route.js";
import favoriteRouter from "./routers/favorite.route.js";
import { connectDB } from "./config/connectDB.js";
import setupAssociations from "./models/product/product.association.js";
import setupCartAssociations from "./models/cart/cart.association.js";

dotenv.config();
const app = express();

// Initialize Sequelize associations
setupAssociations();
setupCartAssociations();

// Middleware for parsing JSON requests
app.use(express.json());

// Enable CORS for frontend origin
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// Middleware for serving static files (for the uploaded images)
const uploadsPath = path.resolve("backend/uploads");
app.use("/uploads", (req, res, next) => {
  next();
});
app.use("/uploads", express.static(uploadsPath));
app.use("/api/products", productRouter);
app.use("/api/cart", cartRouter);
app.use("/api/favorites", favoriteRouter);

const PORT = process.env.PORT;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
