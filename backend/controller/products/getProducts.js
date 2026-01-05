import { Product } from "../../models/productModel.js";

export const getProducts = async (req, res) => {
    // Get the search query from request parameters, default to an empty string
    const searchQuery = req.query.search || '';

    try {
        // Log the search query for debugging
        console.log("Search Query:", searchQuery);

        // Find products that match the search query in the title or description
        const products = await Product.find({
            $or: [
                { productName: { $regex: searchQuery, $options: 'i' } }, // Case-insensitive search in title
                { category: { $regex: searchQuery, $options: 'i' } } // Case-insensitive search in description
            ]
        });

        // Check if products were found
        if (products.length === 0) {
            return res.status(404).json({
                success: true,
                message: 'No products found matching your search.',
                products: []
            });
        }

        // Respond with found products
        res.status(200).json({
            success: true,
            products
        });
    } catch (error) {
        // Log the error for debugging
        console.error("Error fetching products:", error);

        // Return a server error response
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};
