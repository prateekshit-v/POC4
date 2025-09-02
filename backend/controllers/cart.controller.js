import Cart from "../models/cart/cart.js";
import CartItem from "../models/cart/cart_item.js";
import Product from "../models/product/product.js";

export const addToCart = async (req, res) => {
  const { productId, quantity, price, size, color, name, image } = req.body;

  if (!productId || !quantity || !price || !size || !color || !name || !image) {
    return res.status(400).json({
      success: false,
      message: "Please provide all required fields.",
    });
  }

  try {
    const product = await Product.findByPk(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    let cart = await Cart.findOne({
      include: [{ model: CartItem, as: "items" }],
    });

    if (!cart) {
      cart = await Cart.create();
    }

    let existingItem = null;
    if (cart.items && cart.items.length > 0) {
      existingItem = cart.items.find(
        (item) =>
          item.productId === productId &&
          item.size === size &&
          item.color === color
      );
    }

    if (existingItem) {
      existingItem.quantity += quantity;
      await existingItem.save();
    } else {
      await CartItem.create({
        cartId: cart.id,
        productId,
        quantity,
        price,
        size,
        color,
        name,
        image,
        category: product.category,
      });
    }

    await cart.calculateTotals();

    res.status(201).json({ success: true, data: cart });
  } catch (error) {
    console.error("Error adding to cart:", error.message);

    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({
      include: [
        {
          model: CartItem,
          as: "items",
          include: [{ model: Product, as: "product" }],
        },
      ],
    });

    if (!cart || cart.items.length === 0) {
      return res.status(200).json({
        success: true,
        cart: [],
      });
    }

    res.status(200).json({
      success: true,
      cart: cart.items,
    });
  } catch (error) {
    console.error("Error fetching cart:", error.message);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const removeFromCart = async (req, res) => {
  const { itemId } = req.params;
  try {
    const cart = await Cart.findOne({
      include: [{ model: CartItem, as: "items" }],
    });
    if (!cart) {
      return res
        .status(404)
        .json({ success: false, message: "Cart not found." });
    }

    const item = cart.items.find((item) => item.id === parseInt(itemId));
    if (!item) {
      return res
        .status(404)
        .json({ success: false, message: "Item not found in cart." });
    }

    await item.destroy();

    await cart.calculateTotals();

    res.status(200).json({ success: true, data: cart });
  } catch (error) {
    console.error("Error removing item:", error.message);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const updateCartItemQuantity = async (req, res) => {
  const { itemId } = req.params;
  const { change } = req.body;
  try {
    const cart = await Cart.findOne({
      include: [{ model: CartItem, as: "items" }],
    });
    if (!cart) {
      return res
        .status(404)
        .json({ success: false, message: "Cart not found." });
    }

    const item = cart.items.find((item) => item.id === parseInt(itemId));
    if (!item) {
      return res
        .status(404)
        .json({ success: false, message: "Item not found in cart." });
    }

    item.quantity += change;
    if (item.quantity <= 0) {
      await item.destroy();
    } else {
      await item.save();
    }

    await cart.calculateTotals();

    res.status(200).json({ success: true, data: cart });
  } catch (error) {
    console.error("Error updating item quantity:", error.message);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};
