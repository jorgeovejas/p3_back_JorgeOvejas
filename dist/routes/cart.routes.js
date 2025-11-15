"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const Cart_1 = require("../models/Cart");
const Product_1 = require("../models/Product");
const router = (0, express_1.Router)();
router.get("/", auth_1.auth, async (req, res, next) => {
    try {
        const cart = await Cart_1.Cart.findOne({ userId: req.user.id })
            .populate("items.productId")
            .lean();
        res.json(cart || { items: [] });
    }
    catch (err) {
        next(err);
    }
});
router.put("/add", auth_1.auth, async (req, res, next) => {
    try {
        const { productId, quantity } = req.body;
        const product = await Product_1.Product.findById(productId);
        if (!product)
            return res.status(404).json({ message: "Product not found" });
        let cart = await Cart_1.Cart.findOne({ userId: req.user.id });
        if (!cart)
            cart = await Cart_1.Cart.create({ userId: req.user.id, items: [] });
        const item = cart.items.find((i) => i.productId.toString() === productId);
        const newQty = (item?.quantity ?? 0) + quantity;
        if (newQty > product.stock)
            return res.status(400).json({ message: "Insufficient stock" });
        if (item)
            item.quantity = newQty;
        else
            cart.items.push({ productId, quantity });
        await cart.save();
        await cart.populate("items.productId");
        res.json(cart);
    }
    catch (err) {
        next(err);
    }
});
exports.default = router;
