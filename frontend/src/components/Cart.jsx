import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import useCart from '../hooks/Cart/useCart';
import { MdDelete } from "react-icons/md";
import displayINRCurrency from '../helpers/dispayCurrency';
import axios from 'axios';
import { loadStripe } from '@stripe/stripe-js';
import { CardElement , Elements, useStripe, useElements } from '@stripe/react-stripe-js';
import CardInput from '../pages/CardInput'; // Import the new CardInput component

const stripePromise = loadStripe('pk_test_51QCOe4ClheDlv0mnOZBrQQ0TubI0sRxFZQQUmzyQW69BWD8fHEY2DgcSzCLoDQQjbLCgOPFEzzvUL2ywv9mdTygM00xsSKngQT');

const Cart = () => {
    const { cartItems } = useSelector(store => store.cart);
    const { getCartItems, updateCartProduct, deleteCartProduct } = useCart();
    const [clientSecret, setClientSecret] = useState('');
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);
    const [showPaymentForm, setShowPaymentForm] = useState(false);
    const userId = useSelector((state) => state.auth.user?.id);
    const { user } = useSelector(store => store.auth);

    const stripe = useStripe();
    const elements = useElements();

    useEffect(() => {
        getCartItems();
    }, []);

    useEffect(() => {
        const createPaymentIntent = async () => {
            if (cartItems.length) {
                try {
                    const res = await axios.post('http://localhost:5000/api/payment', {
                        cartItems,
                        userId,
                    });
                    setClientSecret(res.data.clientSecret);
                } catch (error) {
                    console.error('Error creating payment intent:', error);
                    setError('Payment creation failed.');
                }
            }
        };

        createPaymentIntent();
    }, [cartItems, userId]);

    // Only use valid items with a non-null productId
  const validCartItems = cartItems.filter(item => item.productId);

    const totalQty = validCartItems.reduce((prev, curr) => prev + curr.quantity, 0);
    const totalPrice = validCartItems.reduce((prev, curr) => prev + (curr.quantity * curr?.productId?.sellingPrice), 0);

    const handleQuantityChange = async (productId, newQuantity) => {
        if (newQuantity < 0) return;
        await updateCartProduct(productId, newQuantity);
        getCartItems();
    };

    const handleDeleteProduct = async (productId) => {
        await deleteCartProduct(productId);
        getCartItems();
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setLoading(true);

        if (!stripe || !elements) {
            console.error('Stripe or Elements not loaded');
            setError('Stripe has not loaded properly.');
            setLoading(false);
            return;
        }

        const cardElement = elements.getElement(CardElement);

        if (!cardElement) {
            console.error('Card element not found');
            setError('Card information is missing.');
            setLoading(false);
            return;
        }

        try {
            const { error: paymentError, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
                payment_method: {
                    card: cardElement,
                    billing_details: {
                        name: user?.name || "Guest",
                    },
                },
            });

            if (paymentError) {
                console.error('Payment failed:', paymentError);
                setError(paymentError.message);
                setSuccess(false);
            } else {
                console.log('Payment succeeded:', paymentIntent);
                setSuccess(true);
                setError(null);
            }
        } catch (error) {
            console.error('Error in payment submission:', error);
            setError('Payment processing failed.');
        }

        setLoading(false);
    };

    return (
        <div className="container mx-auto my-6">
            <h1 className="text-2xl font-bold text-center mb-6">Your Shopping Cart</h1>
            <div className="flex flex-col lg:flex-row gap-8 lg:justify-between p-4">
                <div className="w-full max-w-3xl">
                    {validCartItems.length === 0 ? (
                        <div className="bg-white p-6 rounded shadow-md text-center">
                            <p className="text-lg text-gray-600">Your cart is empty.</p>
                        </div>
                    ) : (
                        validCartItems.map((product) => (
                            <div key={product?._id} className="bg-white rounded-lg shadow-md p-4 flex gap-4 items-center border border-slate-300 hover:shadow-lg transition-shadow duration-300">
                                <div className="w-32 h-32 bg-slate-200 rounded-lg overflow-hidden flex-shrink-0">
                                    {product?.productId?.images && product?.productId?.images.length > 0 ? (
                                        <img src={product?.productId?.images[0]} alt={product?.productId?.productName} className="w-full h-full object-scale-down mix-blend-multiply" />
                                    ) : (
                                        <p>No Image Available</p>
                                    )}
                                </div>
                                <div className="flex-1">
                                    <h2 className="text-lg font-semibold line-clamp-1">{product?.productId?.productName}</h2>
                                    <p className="text-slate-500 capitalize">{product?.productId?.category}</p>
                                    <div className="flex justify-between items-center mt-2">
                                        <p className="text-red-600 font-medium text-lg">{displayINRCurrency(product?.productId?.price)}</p>
                                        <p className="text-slate-600 font-semibold text-lg">{displayINRCurrency(product?.productId?.sellingPrice * product?.quantity)}</p>
                                    </div>
                                    <div className="flex items-center gap-3 mt-2">
                                        <button className="border border-red-600 text-red-600 hover:bg-red-600 hover:text-white w-8 h-8 flex justify-center items-center rounded" onClick={() => handleQuantityChange(product?.productId, product.quantity - 1)}>-</button>
                                        <p className="font-semibold">{product.quantity}</p>
                                        <button className="border border-red-600 text-red-600 hover:bg-red-600 hover:text-white w-8 h-8 flex justify-center items-center rounded" onClick={() => handleQuantityChange(product?.productId, product.quantity + 1)}>+</button>
                                        {/* Delete Button */}
                                <div className="flex-shrink-0">
                                    <button className="text-red-600 hover:bg-red-600 hover:text-white rounded-full p-2 transition-colors duration-200" onClick={() => handleDeleteProduct(product?.productId)}>
                                        <MdDelete />
                                    </button>
                                </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className='mt-5 lg:mt-0 w-full max-w-sm'>
                    <div className='h-36 bg-white'>
                        <h2 className='text-white bg-red-600 px-4 py-1'>Summary</h2>
                        <div className='flex items-center justify-between px-4 gap-2 font-medium text-lg text-slate-600'>
                            <p>Quantity</p>
                            <p>{totalQty}</p>
                        </div>
                        <div className='flex items-center justify-between px-4 gap-2 font-medium text-lg text-slate-600'>
                            <p>Total Price</p>
                            <p>{displayINRCurrency(totalPrice)}</p>
                        </div>
                        <button 
                            className='bg-blue-600 p-2 text-white w-full mt-2' 
                            onClick={() => setShowPaymentForm(true)} // Show the payment form when clicked
                        >
                            Payment
                        </button>
                    </div>
                </div>

                {showPaymentForm && (
                    <form onSubmit={handleSubmit} className="mt-5 w-full max-w-md">
                        <CardInput />
                        {error && <div className="text-red-500">{error}</div>}
                        {success && <div className="text-green-500">Payment succeeded!</div>}
                        <button type="submit" disabled={!stripe || loading} className="bg-green-600 text-white px-4 py-2 mt-4 w-full rounded">
                            {loading ? 'Processing...' : 'Pay Now'}
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default Cart;
