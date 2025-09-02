import Cart from "./cart.js";
import CartItem from "./cart_item.js";
import Product from "../product/product.js";

const setupCartAssociations = () => {
  // Cart has many CartItems
  Cart.hasMany(CartItem, {
    foreignKey: "cartId",
    as: "items",
  });
  CartItem.belongsTo(Cart, {
    foreignKey: "cartId",
  });

  // CartItem belongs to Product
  CartItem.belongsTo(Product, {
    foreignKey: "productId",
    as: "product",
  });

  return { Cart, CartItem };
};

export default setupCartAssociations;
