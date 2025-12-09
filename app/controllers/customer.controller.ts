import { Request, Response } from "express";
import { ProductModel } from "../models/product.model";
import { CategoryModel } from "../models/category.model";

class CustomerController {
  async getCustomerDashboard(req: Request, res: Response) {
    try {
      const { category, search } = req.query;

      const filter: any = { is_deleted: false };

      if (category) filter.categoryId = category;

      if (search) {
        filter.$or = [
          { name: new RegExp(search as string, "i") },
          { description: new RegExp(search as string, "i") }
        ];
      }

      const products = await ProductModel.find(filter).populate("categoryId");
      const categories = await CategoryModel.find({ is_deleted: false });

      res.render("customer/customer-dashboard", {
        title: "Customer Dashboard",
        products,
        categories,
        selectedCategory: category || "",
        searchQuery: search || ""
      });
    } catch (error) {
      console.log(error);
    }
  }

  // Product detail by id
  async getProductDetails(req: Request, res: Response) {
    try {
      const product = await ProductModel.findById(req.params.id).populate(
        "categoryId"
      );

      if (!product) return res.status(404).send("Product not found");

      res.render("customer/product-detail", {
        title: product.name,
        product
      });
    } catch (error) {
      console.log(error);
    }
  }
}

export const customerController = new CustomerController();
