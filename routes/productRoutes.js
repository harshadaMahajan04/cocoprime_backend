import express from "express";
import { getAllProducts, addProduct } from "../controllers/productController.js";

const router = express.Router();

router.get("/", getAllProducts);  // GET /api/products
router.post("/", addProduct);     // POST /api/products (for admin)

export default router;
