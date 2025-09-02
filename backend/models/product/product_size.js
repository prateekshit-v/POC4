import { DataTypes } from "sequelize";
import sequelize from "../../config/connectDB.js";

const ProductSize = sequelize.define(
  "ProductSize",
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
    size: {
      type: DataTypes.STRING(10),
      allowNull: false,
    },
  },
  {
    tableName: "product_sizes",
    timestamps: false,
  }
);

export default ProductSize;
