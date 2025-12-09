"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.adminController = void 0;
const category_model_1 = require("../models/category.model");
const slugify_1 = __importDefault(require("slugify"));
const product_model_1 = require("../models/product.model");
class AdminController {
    async getWelcomePage(req, res) {
        try {
            res.render("index", { title: "Welcome Page" });
        }
        catch (error) {
            console.log(error);
        }
    }
    async getAdminDashboard(req, res) {
        try {
            const totalCategories = await category_model_1.CategoryModel.countDocuments({ is_deleted: false });
            const totalProducts = await product_model_1.ProductModel.countDocuments({ is_deleted: false });
            res.render("admin/admin-dashboard", {
                title: "Admin Dashboard",
                totalCategories,
                totalProducts
            });
        }
        catch (error) {
            console.log(error);
        }
    }
    async getAllCategories(req, res) {
        try {
            const categories = await category_model_1.CategoryModel.find({ is_deleted: false });
            // console.log(categories);
            res.render("admin/all-categories", {
                title: "All Categories",
                categories
            });
        }
        catch (error) {
            console.log(error);
        }
    }
    async createCategory(req, res) {
        try {
            const { name } = req.body;
            const slug = (0, slugify_1.default)(name, { lower: true, strict: true });
            const exists = await category_model_1.CategoryModel.findOne({ slug });
            if (exists)
                return res.json({ status: false, message: "Category already exists" });
            const category = await category_model_1.CategoryModel.create({ name, slug });
            return res.json({
                status: true,
                message: "Category created successfully",
                category
            });
        }
        catch (error) {
            return res.json({ status: false, message: "Server error" });
        }
    }
    async getCategory(req, res) {
        try {
            const category = await category_model_1.CategoryModel.findById(req.params.id);
            return res.json({ status: true, category });
        }
        catch (error) {
            return res.json({ status: false, message: "Not found" });
        }
    }
    async updateCategory(req, res) {
        try {
            const { name } = req.body;
            const slug = (0, slugify_1.default)(name, { lower: true, strict: true });
            await category_model_1.CategoryModel.findByIdAndUpdate(req.params.id, { name, slug });
            return res.json({ status: true, message: "Category updated!" });
        }
        catch (error) {
            return res.json({ status: false, message: "Update failed" });
        }
    }
    async deleteCategory(req, res) {
        try {
            await category_model_1.CategoryModel.findByIdAndUpdate(req.params.id, {
                is_deleted: true
            });
            return res.json({ status: true, message: "Category deleted!" });
        }
        catch (error) {
            return res.json({ status: false, message: "Delete failed" });
        }
    }
    async getAllProducts(req, res) {
        try {
            const products = await product_model_1.ProductModel.find({ is_deleted: false }).populate("categoryId");
            const categories = await category_model_1.CategoryModel.find({ is_deleted: false });
            res.render("admin/all-products", {
                title: "All Products",
                products,
                categories
            });
        }
        catch (error) {
            console.log(error);
        }
    }
    async createProduct(req, res) {
        try {
            const { name, description, price, categoryId } = req.body;
            // Get cloudinary uploaded file URL
            const imageUrl = req.file ? req.file.path : null;
            if (!imageUrl) {
                return res.json({ status: false, message: "Image upload failed" });
            }
            const product = await product_model_1.ProductModel.create({
                name,
                description,
                price,
                categoryId,
                productImage: imageUrl
            });
            return res.json({
                status: true,
                message: "Product created successfully",
                product
            });
        }
        catch (error) {
            return res.json({ status: false, message: "Server error" });
        }
    }
    async getProduct(req, res) {
        try {
            const product = await product_model_1.ProductModel.findById(req.params.id);
            return res.json({ status: true, product });
        }
        catch (err) {
            return res.json({ status: false, message: "Product not found" });
        }
    }
    async updateProduct(req, res) {
        try {
            const { name, description, price, categoryId } = req.body;
            const updateData = {
                name,
                description,
                price,
                categoryId
            };
            // if new image uploaded
            if (req.file) {
                updateData.productImage = req.file.path;
            }
            await product_model_1.ProductModel.findByIdAndUpdate(req.params.id, updateData);
            return res.json({
                status: true,
                message: "Product updated successfully"
            });
        }
        catch (error) {
            return res.json({ status: false, message: "Update failed" });
        }
    }
    async deleteProduct(req, res) {
        try {
            await product_model_1.ProductModel.findByIdAndUpdate(req.params.id, {
                is_deleted: true
            });
            return res.json({ status: true, message: "Product deleted!" });
        }
        catch (error) {
            return res.json({ status: false, message: "Delete failed" });
        }
    }
}
exports.adminController = new AdminController();
