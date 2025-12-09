"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductModel = void 0;
const mongoose_1 = require("mongoose");
const productSchema = new mongoose_1.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    categoryId: { type: mongoose_1.Schema.Types.ObjectId, ref: "Category", required: true },
    productImage: { type: String, required: true },
    is_deleted: { type: Boolean, default: false },
});
const ProductModel = (0, mongoose_1.model)("Product", productSchema);
exports.ProductModel = ProductModel;
