import Stripe from 'stripe';
import AddToCart from '../../models/cartProduct.js';
import { User } from '../../models/userModel.js';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const processPayment = async (req, res) => {
  const { userId } = req.body; // We'll fetch cartItems server-side

  try {
    // Fetch user and verify existence
    console.log('userId:', userId);
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Retrieve cart items from DB and populate product details
    const cartItems = await AddToCart.find({ userId }).populate('productId');

    // Filter out invalid items (missing product or sellingPrice)
    const validItems = cartItems.filter(
      item => item.productId && item.productId.sellingPrice != null
    );

    // Calculate total amount in paise
    const totalAmount = validItems.reduce((sum, item) => {
      const price = item.productId.sellingPrice;
      return sum + price * item.quantity * 100;
    }, 0);

    // Create a PaymentIntent with Stripe
    const paymentIntent = await stripe.paymentIntents.create({
      amount: totalAmount,
      currency: 'inr',
      payment_method_types: ['card'],
      receipt_email: user.email,
    });

    // Send client secret back to frontend
    return res.status(200).json({
      success: true,
      clientSecret: paymentIntent.client_secret,
    });

  } catch (error) {
    console.error('Error processing payment:', error);
    return res.status(500).json({ error: error.message });
  }
};
