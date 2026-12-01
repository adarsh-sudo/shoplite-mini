import { Router } from "express";
import * as products from "../controllers/productController.js";

const router = Router();

// Order matters: the fixed paths must come before "/:id", or "search" and
// "category-list" would be read as product ids.
router.get("/", products.listProducts);
router.get("/search", products.searchProducts);
router.get("/category-list", products.listCategories);
router.get("/category/:category", products.listByCategory);
router.get("/:id", products.getProduct);

export default router;
