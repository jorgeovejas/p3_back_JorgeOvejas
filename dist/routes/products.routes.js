"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const Product_1 = require("../models/Product");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
router.get("/", async (_req, res, next) => {
    try {
        const products = await Product_1.Product.find().lean();
        res.json(products);
    }
    catch (err) {
        next(err);
    }
});
router.post("/", auth_1.auth, async (req, res, next) => {
    try {
        const { name, description, price, stock } = req.body;
        if (!name || price == null || stock == null)
            return res.status(400).json({ message: "name, price, stock obligatorios" });
        const product = await Product_1.Product.create({ name, description, price, stock });
        res.status(201).json(product);
    }
    catch (err) {
        next(err);
    }
});
exports.default = router;
