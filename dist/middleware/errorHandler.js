"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const errorHandler = (err, req, res, next) => {
    console.error(err);
    if (err.name === "CastError") {
        return res.status(404).json({ message: "Product not found" });
    }
    res.status(500).json({ message: "Internal server error" });
};
exports.errorHandler = errorHandler;
