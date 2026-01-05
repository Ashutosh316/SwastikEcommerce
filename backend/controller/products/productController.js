import {Product} from "../../models/productModel.js"
import cloudinary from "../../utils/cloudinary.js";
import getDataUri from "../../utils/datauri.js";

export const createProduct = async(req,res)=>{
    try {

        const { productName , brandName , category , description , price , sellingPrice }= req.body;
        
       
        if (!productName || !brandName || !category || !description || !price || !sellingPrice) {
            return res.status(400).json({
                message: "Somethin is missing.",
                success: false
            })
        };

        const existingProduct = await Product.findOne({productName , brandName})
        if(existingProduct){
          return  res.status(400).json({
                message:"Product is already Exists.",
                success:false
            })
        }

        let images = [];
        if (req.files && req.files.length > 0) {
            for (const file of req.files) {
                const fileUri = getDataUri(file); // Convert the file to a Data URI
                const cloudResponse = await cloudinary.uploader.upload(fileUri.content); // Upload to Cloudinary
                images.push(cloudResponse.secure_url); // Push Cloudinary URL into images array
            }
        }
 
        const product = new Product({
            productName,
            brandName,
            category,
            images : images.length > 0? images:[], // store the uploaded images URLs or an empty array
            description,
            price,
            sellingPrice
        
        });

        await product.save();
        
        res.status(201).json({
            message:"Product created successfully",
            product,
            success:true
        })
    } catch (error) {
        console.log(error);
        
    }
}