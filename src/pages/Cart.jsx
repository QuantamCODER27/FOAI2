import { Link } from 'react-router-dom';
import { Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import Button from '../components/ui/Button';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();

    if (cartItems.length === 0) {
        return (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                <h2 className="text-3xl font-display font-bold text-coffee-900 mb-6">Your Cart is Empty</h2>
                <p className="text-coffee-600 mb-8">Looks like you haven't added any coffee yet.</p>
                <Link to="/shop">
                    <Button size="lg">Start Shopping</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl font-display font-bold text-coffee-900 mb-10">Shopping Cart</h1>

            <div className="flex flex-col lg:flex-row gap-12">
                {/* Cart Items */}
                <div className="flex-grow space-y-8">
                    {cartItems.map((item) => (
                        <div key={item.id} className="flex gap-6 border-b border-stone-200 pb-8">
                            <div className="w-24 h-24 sm:w-32 sm:h-32 bg-stone-100 rounded-xl overflow-hidden flex-shrink-0">
                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-grow flex flex-col justify-between">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="font-display text-lg font-bold text-coffee-900">
                                            <Link to={`/product/${item.id}`} className="hover:text-coffee-600 transition-colors">
                                                {item.name}
                                            </Link>
                                        </h3>
                                        <p className="text-coffee-500 text-sm capitalize">{item.category}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-medium text-coffee-900">${(item.price * item.quantity).toFixed(2)}</p>
                                        {item.quantity > 1 && (
                                            <p className="text-xs text-coffee-500">${item.price.toFixed(2)} each</p>
                                        )}
                                    </div>
                                </div>

                                <div className="flex justify-between items-end">
                                    <div className="flex items-center gap-3">
                                        <span className="text-sm text-coffee-600">Qty:</span>
                                        <select
                                            value={item.quantity}
                                            onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                                            className="rounded-md border-stone-300 py-1.5 text-base focus:border-coffee-500 focus:outline-none focus:ring-coffee-500 sm:text-sm"
                                        >
                                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                                                <option key={num} value={num}>{num}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="text-stone-400 hover:text-red-600 transition-colors"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Summary */}
                <div className="lg:w-96 flex-shrink-0">
                    <div className="bg-stone-50 rounded-xl p-8 sticky top-24">
                        <h2 className="text-lg font-medium text-coffee-900 mb-6">Order Summary</h2>
                        <div className="space-y-4 mb-6">
                            <div className="flex justify-between text-coffee-600">
                                <span>Subtotal</span>
                                <span>${cartTotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-coffee-600">
                                <span>Shipping</span>
                                <span>{cartTotal > 50 ? 'Free' : '$10.00'}</span>
                            </div>
                            <div className="border-t border-stone-200 pt-4 flex justify-between font-bold text-lg text-coffee-900">
                                <span>Total</span>
                                <span>${(cartTotal + (cartTotal > 50 ? 0 : 10)).toFixed(2)}</span>
                            </div>
                        </div>
                        <Button className="w-full flex items-center justify-center gap-2">
                            Proceed to Checkout <ArrowRight className="w-4 h-4" />
                        </Button>
                        <p className="mt-4 text-xs text-coffee-500 text-center">
                            Secure checkout served by Stripe (Mock).
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
