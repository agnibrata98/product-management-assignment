"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.customerController = void 0;
const product_model_1 = require("../models/product.model");
const category_model_1 = require("../models/category.model");
class CustomerController {
    async getCustomerDashboard(req, res) {
        try {
            const { category, search } = req.query;
            const filter = { is_deleted: false };
            if (category)
                filter.categoryId = category;
            if (search) {
                filter.$or = [
                    { name: new RegExp(search, "i") },
                    { description: new RegExp(search, "i") }
                ];
            }
            const products = await product_model_1.ProductModel.find(filter).populate("categoryId");
            const categories = await category_model_1.CategoryModel.find({ is_deleted: false });
            res.render("customer/customer-dashboard", {
                title: "Customer Dashboard",
                products,
                categories,
                selectedCategory: category || "",
                searchQuery: search || ""
            });
        }
        catch (error) {
            console.log(error);
        }
    }
    // Product detail by id
    async getProductDetails(req, res) {
        try {
            const product = await product_model_1.ProductModel.findById(req.params.id).populate("categoryId");
            if (!product)
                return res.status(404).send("Product not found");
            res.render("customer/product-detail", {
                title: product.name,
                product
            });
        }
        catch (error) {
            console.log(error);
        }
    }
}
exports.customerController = new CustomerController();
