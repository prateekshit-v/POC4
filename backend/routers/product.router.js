import express from "express";

import {
  getAllProducts,
  getNewProducts,
  getPreviousYearProducts,
  addNewProduct,
  getProductById,
  getByCollection,
  getUniqueColors,
  getUniqueCollections,
  getAllTags,
} from "../controllers/product.controller.js";

import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const router = express.Router();

// Get the current directory path in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure uploads/products folder exists, if not create it
const uploadDir = path.join(__dirname, "../uploads/products");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Set up multer storage configuration
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir); // Ensure the images are stored in the 'uploads/products' folder
  },
  filename: function (req, file, cb) {
    // Use a timestamp to ensure a unique filename
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage: storage });

router.get("/all", getAllProducts);
router.get("/new-this-week", getNewProducts);
router.get("/previous-year", getPreviousYearProducts);
router.post("/new", upload.array("images"), addNewProduct);
router.get("/unique-colors", getUniqueColors);
router.get("/collections", getUniqueCollections);
router.get("/tags", getAllTags);
router.get("/:id", getProductById);
router.get("/", getByCollection);

export default router;
