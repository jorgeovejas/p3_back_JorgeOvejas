import { Router } from "express";
import { auth } from "../middleware/auth";
import { Cart } from "../models/Cart";
import { Product } from "../models/Product";

const router = Router();

router.get("/", auth, async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ userId: (req as any).user!.id })
      .populate("items.productId")
      .lean();

    res.json(cart || { items: [] });
  } catch (err) {
    next(err);
  }
});

router.put("/add", auth, async (req, res, next) => {
  try {
    const { productId, quantity } = req.body;

    const product = await Product.findById(productId);

    if (!product)
      return res.status(404).json({ message: "Product not found" });

    let cart = await Cart.findOne({ userId: (req as any).user!.id });

    if (!cart)
      cart = await Cart.create({ userId: (req as any).user!.id, items: [] });

    const item = cart.items.find((i) => i.productId.toString() === productId);

    const newQty = (item?.quantity ?? 0) + quantity;

    if (newQty > product.stock)
      return res.status(400).json({ message: "Insufficient stock" });

    if (item) item.quantity = newQty;
    else cart.items.push({ productId, quantity });

    await cart.save();
    await cart.populate("items.productId");

    res.json(cart);
  } catch (err) {
    next(err);
  }
});

export default router;