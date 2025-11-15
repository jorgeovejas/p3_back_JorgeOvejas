"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const User_1 = require("../models/User");
const router = (0, express_1.Router)();
router.post("/register", async (req, res, next) => {
    try {
        const { username, email, password } = req.body;
        if (!username || !email || !password)
            return res.status(400).json({ message: "Campos obligatorios" });
        const exists = await User_1.User.findOne({ $or: [{ email }, { username }] });
        if (exists)
            return res.status(409).json({ message: "Usuario o email ya registrado" });
        const hash = await bcryptjs_1.default.hash(password, 10);
        await User_1.User.create({ username, email, passwordHash: hash });
        res.status(201).json({ message: "User created" });
    }
    catch (err) {
        next(err);
    }
});
router.post("/login", async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const user = await User_1.User.findOne({ email });
        if (!user)
            return res.status(401).json({ message: "Credenciales inválidas" });
        const ok = await bcryptjs_1.default.compare(password, user.passwordHash);
        if (!ok)
            return res.status(401).json({ message: "Credenciales inválidas" });
        const token = jsonwebtoken_1.default.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: "1h" });
        res.json({ token });
    }
    catch (err) {
        next(err);
    }
});
exports.default = router;
