import { Product } from "../../models/productModel.js";


// Get products by category
export const getCategoryWiseProduct = async (req, res) => {
    const { category } = req.params;

    try {
        const products = await Product.find({ category });
        if (products.length === 0) {
            return res.status(404).json({ message: 'No products found in this category.' });
        }
        res.status(200).json({
            success:true , 
            products
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};


