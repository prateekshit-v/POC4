import { DataTypes } from "sequelize";
import sequelize from "../../config/connectDB.js";

const ProductColor = sequelize.define(
  "ProductColor",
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
    color_code: {
      type: DataTypes.STRING(7),
      allowNull: false,
    },
  },
  {
    tableName: "product_colors",
    timestamps: false,
  }
);

export default ProductColor;
