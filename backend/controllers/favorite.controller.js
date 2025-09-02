import Favorite from "../models/favorite/favorite.js";

export const getFavorites = async (req, res) => {
  try {
    const favorites = await Favorite.findAll();
    res.status(200).json({ success: true, data: favorites });
  } catch (error) {
    console.error("Error fetching favorites:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const toggleFavorite = async (req, res) => {
  const { productId } = req.body;
  try {
    const existing = await Favorite.findOne({
      where: { product_id: productId },
    });
    if (existing) {
      await existing.destroy();
      return res
        .status(200)
        .json({ success: true, message: "Favorite removed" });
    }
    const favorite = await Favorite.create({ product_id: productId });
    res.status(201).json({ success: true, data: favorite });
  } catch (error) {
    console.error("Error toggling favorite:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const checkFavorite = async (req, res) => {
  const { id } = req.params;
  try {
    const favorite = await Favorite.findOne({ where: { product_id: id } });
    res.status(200).json({ success: true, isFavorite: !!favorite });
  } catch (error) {
    console.error("Error checking favorite:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const removeFavorite = async (req, res) => {
  const { id } = req.params;
  try {
    const favorite = await Favorite.findByPk(id);
    if (!favorite) {
      return res
        .status(404)
        .json({ success: false, message: "Favorite not found" });
    }
    await favorite.destroy();
    res.status(200).json({ success: true, message: "Favorite removed" });
  } catch (error) {
    console.error("Error removing favorite:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
