import Product from "./product.js";
import ProductTag from "./product_tag.js";
import ProductSize from "./product_size.js";
import ProductImage from "./product_image.js";
import ProductColor from "./product_color.js";
import ProductCollection from "./product_collections.js";
import Favorite from "./favorite.js";

const setupAssociations = () => {
  // Product has many ProductTags
  Product.hasMany(ProductTag, {
    foreignKey: "product_id",
    as: "tags",
  });
  ProductTag.belongsTo(Product, {
    foreignKey: "product_id",
  });

  // Product has many ProductSizes
  Product.hasMany(ProductSize, {
    foreignKey: "product_id",
    as: "sizes",
  });
  ProductSize.belongsTo(Product, {
    foreignKey: "product_id",
  });

  // Product has many ProductImages
  Product.hasMany(ProductImage, {
    foreignKey: "product_id",
    as: "images",
  });
  ProductImage.belongsTo(Product, {
    foreignKey: "product_id",
  });

  // Product has many ProductColors
  Product.hasMany(ProductColor, {
    foreignKey: "product_id",
    as: "colors",
  });
  ProductColor.belongsTo(Product, {
    foreignKey: "product_id",
  });

  // Product has many ProductCollections
  Product.hasMany(ProductCollection, {
    foreignKey: "product_id",
    as: "collections",
  });
  ProductCollection.belongsTo(Product, {
    foreignKey: "product_id",
  });

  // Product has many Favorites
  Product.hasMany(Favorite, {
    foreignKey: "product_id",
    as: "favorites",
  });
  Favorite.belongsTo(Product, {
    foreignKey: "product_id",
  });

  return {
    Product,
    ProductTag,
    ProductSize,
    ProductImage,
    ProductColor,
    ProductCollection,
    Favorite,
  };
};

export default setupAssociations;
