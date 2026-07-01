import { Router } from "express";
import * as productController from "../controllers/productController";
import { requireAuth } from "@clerk/express";

const router = Router();

// GET /api/products => 모든 상품 불러오기(public)
router.get("/", productController.getAllProducts);

// GET /api/products/my - 현재 유저 상품 불러오기(protected)
router.get("/my", requireAuth(), productController.getMyProducts);

router.get("/:id", productController.getProductById);

router.post("/", requireAuth(), productController.createProduct);

router.put("/:id", requireAuth(), productController.updateProduct);

router.delete("/:id", requireAuth(), productController.deleteProduct);

export default router;