import Product from "../models/product/product.js";
import ProductTag from "../models/product/product_tag.js";
import ProductSize from "../models/product/product_size.js";
import ProductImage from "../models/product/product_image.js";
import ProductColor from "../models/product/product_color.js";
import ProductCollection from "../models/product/product_collections.js";
import moment from "moment";
import { Op } from "sequelize";
import sequelize from "../config/connectDB.js";
export const getAllProducts = async (req, res) => {
  try {
    const { category, size, color, collection, tags } = req.query;

    let whereClause = {};
    let include = [
      { model: ProductImage, as: "images", required: false },
      { model: ProductColor, as: "colors", required: false },
      { model: ProductCollection, as: "collections", required: false },
      { model: ProductTag, as: "tags", required: false },
      { model: ProductSize, as: "sizes", required: false },
    ];

    if (category && category !== "ALL") {
      whereClause.category = category;
    }

    if (size && size !== "ALL") {
      whereClause["$sizes.size$"] = size.split(",");
    }

    if (color && color !== "ALL") {
      whereClause["$colors.color_code$"] = color.split(",");
    }

    if (collection && collection !== "ALL") {
      whereClause["$collections.collection$"] = collection.split(",");
    }

    if (tags && tags !== "ALL") {
      whereClause["$tags.tag$"] = tags.split(",");
    }

    const products = await Product.findAll({
      where: whereClause,
      include: include,
      raw: false,
      nest: true,
    });

    res.json({ success: true, data: products });
  } catch (error) {
    console.error("Error fetching products:", error.message, error.stack);
    res
      .status(500)
      .json({ success: false, message: "Server Error", error: error.message });
  }
};

export const getNewProducts = async (req, res) => {
  const { page = 1, limit = 10 } = req.query;

  try {
    const newProducts = await Product.findAll({
      where: {
        created_at: {
          [Op.gte]: moment().startOf("week").toDate(),
        },
      },
      limit: Number(limit),
      offset: (page - 1) * limit,
      include: [
        { model: ProductImage, as: "images", required: false },
        { model: ProductColor, as: "colors", required: false },
        { model: ProductCollection, as: "collections", required: false },
        { model: ProductTag, as: "tags", required: false },
        { model: ProductSize, as: "sizes", required: false },
      ],
    });

    const totalProducts = await Product.count({
      where: {
        created_at: {
          [Op.gte]: moment().startOf("week").toDate(),
        },
      },
    });

    res.status(200).json({
      success: true,
      data: newProducts,
      totalPages: Math.ceil(totalProducts / limit),
    });
  } catch (error) {
    console.log("Error in fetching new products:", error.message);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const getPreviousYearProducts = async (req, res) => {
  try {
    const currentYear = moment().year();
    const previousYear = currentYear - 1;

    const previousYearProducts = await Product.findAll({
      where: {
        created_at: {
          [Op.gte]: moment()
            .month(0)
            .startOf("month")
            .year(previousYear)
            .toDate(),
          [Op.lt]: moment()
            .month(11)
            .endOf("month")
            .year(previousYear)
            .toDate(),
        },
      },
      include: [
        { model: ProductImage, as: "images", required: false },
        { model: ProductColor, as: "colors", required: false },
        { model: ProductSize, as: "sizes", required: false },
        { model: ProductTag, as: "tags", required: false },
        { model: ProductCollection, as: "collections", required: false },
      ],
    });

    const allProducts = previousYearProducts;
    const menProducts = previousYearProducts.filter(
      (product) => product.category === "men"
    );
    const womenProducts = previousYearProducts.filter(
      (product) => product.category === "women"
    );
    const kidsProducts = previousYearProducts.filter(
      (product) => product.category === "kids"
    );

    res.status(200).json({
      success: true,
      data: {
        all: allProducts,
        men: menProducts,
        women: womenProducts,
        kids: kidsProducts,
      },
    });
  } catch (error) {
    console.log(
      "Error in fetching products from the previous year:",
      error.message
    );
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const addNewProduct = async (req, res) => {
  const product = req.body;

  if (
    !product.name ||
    !product.price ||
    !product.description ||
    !product.color ||
    !product.size ||
    !product.stock ||
    !product.category ||
    !req.files ||
    req.files.length === 0
  ) {
    return res.status(400).json({
      success: false,
      message:
        "Please provide all required fields including images, category, and collections.",
    });
  }

  const newProduct = await Product.create({
    name: product.name,
    price: product.price,
    description: product.description,
    stock: product.stock,
    category: product.category,
    created_at: moment().toDate(),
  });

  // Handle images, sizes, colors, tags, and collections separately
  if (req.files) {
    for (const file of req.files) {
      try {
        await ProductImage.create({
          product_id: newProduct.id,
          image_path: `/uploads/products/${file.filename}`,
        });
      } catch (error) {
        console.error("Error saving product image:", error);
      }
    }
  }

  if (product.color) {
    for (const color of product.color) {
      await ProductColor.create({
        product_id: newProduct.id,
        color_code: color,
      });
    }
  }

  if (product.size) {
    for (const size of product.size) {
      await ProductSize.create({
        product_id: newProduct.id,
        size: size,
      });
    }
  }

  if (product.tags) {
    for (const tag of product.tags) {
      await ProductTag.create({
        product_id: newProduct.id,
        tag: tag,
      });
    }
  }

  if (product.collections) {
    for (const collection of product.collections) {
      await ProductCollection.create({
        product_id: newProduct.id,
        collection: collection,
      });
    }
  }

  res.status(201).json({ success: true, data: newProduct });
};

export const getProductById = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id, {
      include: [
        { model: ProductImage, as: "images" },
        { model: ProductColor, as: "colors" },
        { model: ProductSize, as: "sizes" },
        { model: ProductTag, as: "tags" },
        { model: ProductCollection, as: "collections" },
      ],
    });

    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    res.status(200).json({ success: true, data: product });
  } catch (error) {
    console.error("Error fetching product:", error.message);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const getByCollection = async (req, res) => {
  const { collections, page = 1, limit = 10 } = req.query;

  try {
    // Use a subquery to filter products by collection to avoid alias conflicts
    const products = await Product.findAll({
      where: {
        id: {
          [Op.in]: sequelize.literal(`(
            SELECT product_id FROM product_collections WHERE collection = '${collections}'
          )`),
        },
      },
      limit: Number(limit),
      offset: (page - 1) * limit,
      include: [
        { model: ProductImage, as: "images" },
        { model: ProductColor, as: "colors" },
        { model: ProductSize, as: "sizes" },
        { model: ProductTag, as: "tags" },
        { model: ProductCollection, as: "collections" },
      ],
    });

    const totalProductsResult = await sequelize.query(
      `SELECT COUNT(DISTINCT product_id) as count FROM product_collections WHERE collection = :collection`,
      {
        replacements: { collection: collections },
        type: sequelize.QueryTypes.SELECT,
      }
    );

    const totalProducts = totalProductsResult[0]?.count || 0;

    res.json({
      success: true,
      data: products,
      totalPages: Math.ceil(totalProducts / limit),
    });
  } catch (error) {
    console.error("Error fetching products by collection:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const getUniqueColors = async (req, res) => {
  try {
    const uniqueColors = await ProductColor.findAll({
      attributes: [
        [sequelize.fn("DISTINCT", sequelize.col("color_code")), "color_code"],
      ],
      raw: true,
    });

    if (!uniqueColors || uniqueColors.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "No unique colors found" });
    }

    res.status(200).json({
      success: true,
      data: uniqueColors.map((doc) => doc.color_code),
    });
  } catch (error) {
    console.error("Error fetching unique colors:", error);
    res
      .status(500)
      .json({ success: false, message: "Server Error", error: error.message });
  }
};

export const getUniqueCollections = async (req, res) => {
  try {
    const collections = await ProductCollection.findAll({
      attributes: [
        [sequelize.fn("DISTINCT", sequelize.col("collection")), "collection"],
      ],
      raw: true,
    });
    res.json({ success: true, data: collections });
  } catch (error) {
    console.error("Error fetching unique collections:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const getAllTags = async (req, res) => {
  try {
    const tags = await ProductTag.findAll({
      attributes: [[sequelize.fn("DISTINCT", sequelize.col("tag")), "tag"]],
      raw: true,
    });

    res.json({ success: true, data: tags });
  } catch (error) {
    console.error("Error fetching tags:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};
