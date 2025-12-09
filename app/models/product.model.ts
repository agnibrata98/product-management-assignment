import { model, Schema } from "mongoose";
import Joi from "joi";
import { ProductInterface } from "../interface/product.interface";

const productSchema = new Schema<ProductInterface>({
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    categoryId: { type: Schema.Types.ObjectId, ref: "Category", required: true },
    productImage: { type: String, required: true },
    is_deleted: { type: Boolean, default: false },
});


const ProductModel = model<ProductInterface>("Product", productSchema);

export { ProductModel };