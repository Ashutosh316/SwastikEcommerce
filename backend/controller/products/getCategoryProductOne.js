import { Product } from "../../models/productModel.js";


export const getCategoryProduct = async(req,res)=>{
    try {
      //fetch distinct categories
        const  categories = await Product.distinct("category");

        //fetch one product for each category
        const products = await Promise.all(
            categories.map(category=> Product.findOne({category}))
        )

        res.status(200).json({
            success:true,
            products: products.filter(Boolean), // remove any null or undefined products
        })
        

        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Server Error",
          });
        
    }
}