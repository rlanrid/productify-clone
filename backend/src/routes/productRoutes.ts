import { Router } from "express";
import * as productController from "../controllers/productController";
import { requireAuth } from "@clerk/express";

const router = Router();

// GET /api/products => 모든 상품 불러오기(public)
router.get("/", productController.getAllProducts);

export default router;