"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.customerRouter = void 0;
const express_1 = __importDefault(require("express"));
const customer_controller_1 = require("../controllers/customer.controller");
const customerRouter = express_1.default.Router();
exports.customerRouter = customerRouter;
// for admin dashboard
customerRouter.get('/customer-dashboard', customer_controller_1.customerController.getCustomerDashboard);
// Product detail page by ID:
customerRouter.get("/customer/product/:id", customer_controller_1.customerController.getProductDetails);
