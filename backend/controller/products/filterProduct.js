import { Product } from "../../models/productModel.js"; // Import your product model

export const filterProductController = async (req, res) => {
    try {
        // Get the category list from the request body, default to an empty array
        const categoryList = req.body.category || [];

        // Validate the category list
        if (!Array.isArray(categoryList) || categoryList.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Category list must be an array and cannot be empty.',
            });
        }

        // Fetch products that match any of the provided categories
        const products = await Product.find({
            category: { $in: categoryList } // Filter by categories
        });

        // Check if products were found
        if (products.length === 0) {
            return res.status(404).json({
                success: true,
                message: 'No products found for the specified categories.',
                products: [],
            });
        }

        // Respond with the found products
        res.status(200).json({
            success: true,
            products,
        });
    } catch (error) {
        // Log the error for debugging
        console.error("Error filtering products:", error);

        // Return a server error response
        res.status(500).json({
            success: false,
            message: 'Server Error',
        });
    }
};
