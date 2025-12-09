import { Types } from "mongoose";

export interface ProductInterface {
    name: string;
    description: string;
    price: number;
    categoryId: string | Types.ObjectId;
    productImage: string;
    is_deleted?: boolean;
}