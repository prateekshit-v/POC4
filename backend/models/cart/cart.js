import { DataTypes } from "sequelize";
import sequelize from "../../config/connectDB.js";

const Cart = sequelize.define(
  "Cart",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    totalPrice: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.0,
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: "carts",
    timestamps: false,
  }
);

// Method to calculate total price
Cart.prototype.calculateTotals = async function () {
  const items = await this.getItems(); // Fetch associated cart items
  this.totalPrice = items
    .reduce((total, item) => {
      return total + item.price * item.quantity;
    }, 0)
    .toFixed(2); // Ensure two decimal places
  await this.save(); // Save the updated totalPrice
};

export default Cart;
