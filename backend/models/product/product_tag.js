import { DataTypes } from "sequelize";
import sequelize from "../../config/connectDB.js";

const ProductTag = sequelize.define(
  "ProductTag",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    product_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    tag: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
  },
  {
    tableName: "product_tags",
    timestamps: false,
  }
);

export default ProductTag;
