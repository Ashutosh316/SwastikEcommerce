import { Product } from "../../models/productModel.js"; // Adjust the import path as necessary
import cloudinary from "../../utils/cloudinary.js"; // Adjust the import path as necessary
import getDataUri from "../../utils/datauri.js"; // Adjust the import path as necessary

export const updateProduct = async (req, res) => {
    try {

        const { productId } = req.params; // Extract productId from request parameters
        console.log("Product ID:", productId);
        console.log("Request Body:", req.body); // Check received data
        console.log('Uploaded Files:', req.files);
        const { productName, brandName, category, description, price, sellingPrice } = req.body;
        
      

        // Find the product by its ID from the request parameters
        let product = await Product.findByIdAndUpdate(productId, req.body, { new: true });
        console.log("Updated Product:", product); // Check updated product

        if (!product) {
            return res.status(404).json({
                message: "Product not found",
                success: false
            });
        }

        // Update product fields if provided
        if (productName) product.productName = productName;
        if (brandName) product.brandName = brandName;
        if (category) product.category = category;
        if (description) product.description = description;
        if (price) product.price = price;
        if (sellingPrice) product.sellingPrice = sellingPrice;

        // Handle image uploads
        if (req.files && req.files.length > 0) {
            const images = [];
            for (const file of req.files) {
                const fileUri = getDataUri(file);
                const cloudResponse = await cloudinary.uploader.upload(fileUri.content);
                images.push(cloudResponse.secure_url);
            }
            // Optionally replace or add the product's images
            product.images = images; // You could also concatenate with existing images if needed
        }

        // Save the updated product
        await product.save();

        // Send back the updated product
        res.status(200).json({
            message: "Product updated successfully.",
            product,
            success: true
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "An error occurred while updating the product.",
            success: false
        });
    }
};
