import { Router } from "express";
import { Product } from "../models/Product";
import { auth } from "../middleware/auth";

const router = Router();

router.get("/", async (_req, res, next) => {
  try {
    const products = await Product.find().lean();
    res.json(products);
  } catch (err) {
    next(err);
  }
});

router.post("/", auth, async (req, res, next) => {
  try {
    const { name, description, price, stock } = req.body;

    if (!name || price == null || stock == null)
      return res.status(400).json({ message: "name, price, stock obligatorios" });

    const product = await Product.create({ name, description, price, stock });
    res.status(201).json(product);
  } catch (err) {
    next(err);
  }
});

export default router;

