import { Product } from "../../models/productModel.js";
// Fetch product by ID
export const getProductById = async (req, res) => {
    try {
        const productId = req.params.id;
      const product = await Product.findById(productId);
      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }
      res.status(200).json({
        success:true,
        product
    })
    } catch (error) {
      res.status(500).json({ message: 'Server error' });
    }
  };