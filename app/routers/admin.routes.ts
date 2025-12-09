import express from 'express';
import { adminController } from '../controllers/admin.controller';
import productImageUpload from '../helper/productImageUpload';


const adminRouter=express.Router()

// GET request for welcome page
adminRouter.get('/', adminController.getWelcomePage);

// for admin dashboard
adminRouter.get('/admin-dashboard', adminController.getAdminDashboard);

// for get all categories page
adminRouter.get('/admin/categories', adminController.getAllCategories);
// for create category
adminRouter.post("/category/create", adminController.createCategory);
// for get category by id
adminRouter.get("/category/:id", adminController.getCategory);
// for update category
adminRouter.post("/category/update/:id", adminController.updateCategory);
// for delete category
adminRouter.post("/category/delete/:id", adminController.deleteCategory);


// for products page
adminRouter.get('/admin/products', adminController.getAllProducts);

// for create product
adminRouter.post("/product/create", productImageUpload.single('productImage'), adminController.createProduct);
// for get product by id
adminRouter.get("/product/:id", adminController.getProduct);
// for update product
adminRouter.post("/product/update/:id", productImageUpload.single('productImage'), adminController.updateProduct);
// for delete product
adminRouter.post("/product/delete/:id", adminController.deleteProduct);


export {adminRouter};