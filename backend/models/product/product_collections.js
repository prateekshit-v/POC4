import { DataTypes } from "sequelize";
import sequelize from "../../config/connectDB.js";

const ProductCollection = sequelize.define(
  "ProductCollection",
  {
    product_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: "products",
        key: "id",
      },
    },
    collection: {
      type: DataTypes.STRING(255),
      allowNull: false,
      primaryKey: true,
    },
  },
  {
    tableName: "product_collections",
    timestamps: false,
    // Disable default id primary key
    createdAt: false,
    updatedAt: false,
  }
);

export default ProductCollection;
