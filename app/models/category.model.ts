import { model, Schema } from "mongoose";
import Joi from "joi";
import { CategoryInterface } from "../interface/category.interface";

const categorySchema = new Schema<CategoryInterface>({
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    is_deleted: { type: Boolean, default: false }
}, { timestamps: true });

const CategoryModel = model<CategoryInterface>("Category", categorySchema);

export { CategoryModel };