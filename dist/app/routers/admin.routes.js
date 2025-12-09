"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.adminRouter = void 0;
const express_1 = __importDefault(require("express"));
const admin_controller_1 = require("../controllers/admin.controller");
const productImageUpload_1 = __importDefault(require("../helper/productImageUpload"));
const adminRouter = express_1.default.Router();
exports.adminRouter = adminRouter;
// GET request for welcome page
adminRouter.get('/', admin_controller_1.adminController.getWelcomePage);
// for admin dashboard
adminRouter.get('/admin-dashboard', admin_controller_1.adminController.getAdminDashboard);
// for get all categories page
adminRouter.get('/admin/categories', admin_controller_1.adminController.getAllCategories);
// for create category
adminRouter.post("/category/create", admin_controller_1.adminController.createCategory);
// for get category by id
adminRouter.get("/category/:id", admin_controller_1.adminController.getCategory);
// for update category
adminRouter.post("/category/update/:id", admin_controller_1.adminController.updateCategory);
// for delete category
adminRouter.post("/category/delete/:id", admin_controller_1.adminController.deleteCategory);
// for products page
adminRouter.get('/admin/products', admin_controller_1.adminController.getAllProducts);
// for create product
adminRouter.post("/product/create", productImageUpload_1.default.single('productImage'), admin_controller_1.adminController.createProduct);
// for get product by id
adminRouter.get("/product/:id", admin_controller_1.adminController.getProduct);
// for update product
adminRouter.post("/product/update/:id", productImageUpload_1.default.single('productImage'), admin_controller_1.adminController.updateProduct);
// for delete product
adminRouter.post("/product/delete/:id", admin_controller_1.adminController.deleteProduct);
