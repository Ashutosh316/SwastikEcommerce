import express from "express"
import { register } from "../controller/users/userSignup.js";
import { login } from "../controller/users/login.js";
 import { multipleUpload, singleUpload } from "../middleware/mutler.js";
import { logout } from "../controller/users/logout.js";
import { getAllUsers } from "../controller/allUsers.js";
import { updateUserRole } from "../controller/users/updateUserRole.js";
import {isAuthenticated} from "../middleware/auth.js"
import { createProduct } from "../controller/products/productController.js";
import { getProducts } from "../controller/products/getProducts.js";
import { updateProduct } from "../controller/products/updateProduct.js";
import { getProductById } from "../controller/products/getProductById.js";
import { getCategoryProduct } from "../controller/products/getCategoryProductOne.js";
import { getCategoryWiseProduct } from "../controller/products/getCategoryWiseProduct.js";
import { filterProductController } from "../controller/products/filterProduct.js";


const router = express.Router();

//userroute

router.route("/register").post(singleUpload,register);
router.route("/login").post(login);
router.route("/logout").get(logout);

//for adminPanel
router.route("/allUsers").get(getAllUsers);
router.route("/user/:id").put(isAuthenticated , updateUserRole);


//Products

router.route("/products").post(multipleUpload,isAuthenticated, createProduct)
router.route("/get-products").get(getProducts)
router.route("/update/:productId").put(isAuthenticated, multipleUpload , updateProduct)
router.route("/getbyId/:id").get(getProductById)
router.route("/get-category-products").get(getCategoryProduct)
router.route('/get-categoryWise-product/:category').get(getCategoryWiseProduct)
router.route('/filter').post(filterProductController)





export default router;