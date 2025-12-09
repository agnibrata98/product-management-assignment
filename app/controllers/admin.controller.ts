import { Request, Response } from "express";
import { CategoryModel } from "../models/category.model";
import slugify from "slugify";
import { ProductModel } from "../models/product.model";

class AdminController {
  async getWelcomePage(req: Request, res: Response) {
    try {
      res.render("index", { title: "Welcome Page" });
    } catch (error) {
      console.log(error);
    }
  }
  async getAdminDashboard(req: Request, res: Response) {
    try {
        const totalCategories = await CategoryModel.countDocuments({ is_deleted: false });
        const totalProducts = await ProductModel.countDocuments({ is_deleted: false });
      res.render("admin/admin-dashboard", {
        title: "Admin Dashboard",
        totalCategories,
        totalProducts
      });
    } catch (error) {
      console.log(error);
    }
  }

  async getAllCategories(req: Request, res: Response) {
    try {
      const categories = await CategoryModel.find({ is_deleted: false });
      // console.log(categories);
      res.render("admin/all-categories", {
        title: "All Categories",
        categories
      });
    } catch (error) {
      console.log(error);
    }
  }

  async createCategory(req: Request, res: Response) {
    try {
      const { name } = req.body;

      const slug = slugify(name, { lower: true, strict: true });

      const exists = await CategoryModel.findOne({ slug });
      if (exists)
        return res.json({ status: false, message: "Category already exists" });

      const category = await CategoryModel.create({ name, slug });

      return res.json({
        status: true,
        message: "Category created successfully",
        category
      });
    } catch (error) {
      return res.json({ status: false, message: "Server error" });
    }
  }

  async getCategory(req: Request, res: Response) {
    try {
      const category = await CategoryModel.findById(req.params.id);
      return res.json({ status: true, category });
    } catch (error) {
      return res.json({ status: false, message: "Not found" });
    }
  }

  async updateCategory(req: Request, res: Response) {
    try {
      const { name } = req.body;
      const slug = slugify(name, { lower: true, strict: true });

      await CategoryModel.findByIdAndUpdate(req.params.id, { name, slug });

      return res.json({ status: true, message: "Category updated!" });
    } catch (error) {
      return res.json({ status: false, message: "Update failed" });
    }
  }

  async deleteCategory(req: Request, res: Response) {
    try {
      await CategoryModel.findByIdAndUpdate(req.params.id, {
        is_deleted: true
      });

      return res.json({ status: true, message: "Category deleted!" });
    } catch (error) {
      return res.json({ status: false, message: "Delete failed" });
    }
  }

  async getAllProducts(req: Request, res: Response) {
    try {
      const products = await ProductModel.find({ is_deleted: false }).populate(
        "categoryId"
      );

      const categories = await CategoryModel.find({ is_deleted: false });

      res.render("admin/all-products", {
        title: "All Products",
        products,
        categories
      });
    } catch (error) {
      console.log(error);
    }
  }

  async createProduct(req: Request, res: Response) {
    try {
      const { name, description, price, categoryId } = req.body;

      // Get cloudinary uploaded file URL
      const imageUrl = req.file ? (req.file as any).path : null;

      if (!imageUrl) {
        return res.json({ status: false, message: "Image upload failed" });
      }

      const product = await ProductModel.create({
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
    } catch (error) {
      return res.json({ status: false, message: "Server error" });
    }
  }

  async getProduct(req: Request, res: Response) {
    try {
      const product = await ProductModel.findById(req.params.id);
      return res.json({ status: true, product });
    } catch (err) {
      return res.json({ status: false, message: "Product not found" });
    }
  }

  async updateProduct(req: Request, res: Response) {
    try {
      const { name, description, price, categoryId } = req.body;

      const updateData: any = {
        name,
        description,
        price,
        categoryId
      };

      // if new image uploaded
      if (req.file) {
        updateData.productImage = (req.file as any).path;
      }

      await ProductModel.findByIdAndUpdate(req.params.id, updateData);

      return res.json({
        status: true,
        message: "Product updated successfully"
      });
    } catch (error) {
      return res.json({ status: false, message: "Update failed" });
    }
  }

  async deleteProduct(req: Request, res: Response) {
    try {
      await ProductModel.findByIdAndUpdate(req.params.id, {
        is_deleted: true
      });

      return res.json({ status: true, message: "Product deleted!" });
    } catch (error) {
      return res.json({ status: false, message: "Delete failed" });
    }
  }
}

export const adminController = new AdminController();
