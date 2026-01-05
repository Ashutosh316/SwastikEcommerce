import express from "express";
import { addToCartController, addToCartViewProduct, countAddToCartProductController, deleteAddToCartProduct, updateAddToCartProduct } from "../controller/cart/cartController.js";
import { isAuthenticated } from "../middleware/auth.js";

const router = express.Router();

router.post("/addtoCart", isAuthenticated, addToCartController);
router.get("/addtocountproduct", isAuthenticated, countAddToCartProductController);
router.get("/view-card-product", isAuthenticated, addToCartViewProduct);
router.post("/update-cart-product", isAuthenticated, updateAddToCartProduct);
router.post("/delete-cart-product", isAuthenticated, deleteAddToCartProduct);
export default router;