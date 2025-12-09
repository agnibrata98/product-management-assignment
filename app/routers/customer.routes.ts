import express from 'express';
import { customerController } from '../controllers/customer.controller';


const customerRouter=express.Router()


// for admin dashboard
customerRouter.get('/customer-dashboard', customerController.getCustomerDashboard);


// Product detail page by ID:
customerRouter.get("/customer/product/:id", customerController.getProductDetails);


export {customerRouter};