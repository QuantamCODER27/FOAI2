import { Link } from 'react-router-dom';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../../context/CartContext';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { cartCount } = useCart();

    return (
        <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-sm border-b border-stone-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <Link to="/" className="flex-shrink-0 flex items-center">
                        <span className="font-display text-2xl font-bold text-coffee-900 tracking-tight">
                            Coffee Garden
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link to="/shop" className="text-coffee-700 hover:text-coffee-900 font-medium transition-colors">
                            Shop
                        </Link>
                        <Link to="/our-story" className="text-coffee-700 hover:text-coffee-900 font-medium transition-colors">
                            Our Story
                        </Link>
                        <Link to="/journey" className="text-coffee-700 hover:text-coffee-900 font-medium transition-colors">
                            The Journey
                        </Link>
                    </div>

                    {/* Icons */}
                    <div className="hidden md:flex items-center space-x-6">
                        <Link to="/cart" className="relative p-2 text-coffee-700 hover:text-coffee-900 transition-colors">
                            <ShoppingBag className="h-6 w-6" />
                            {cartCount > 0 && (
                                <span className="absolute top-0 right-0 h-4 w-4 bg-green-dark text-white text-[10px] font-bold flex items-center justify-center rounded-full">
                                    {cartCount}
                                </span>
                            )}
                        </Link>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2 rounded-md text-coffee-700 hover:text-coffee-900 focus:outline-none"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-b border-stone-200">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <Link
                            to="/shop"
                            className="block px-3 py-2 rounded-md text-base font-medium text-coffee-700 hover:text-coffee-900 hover:bg-coffee-50"
                        >
                            Shop
                        </Link>
                        <Link
                            to="/our-story"
                            className="block px-3 py-2 rounded-md text-base font-medium text-coffee-700 hover:text-coffee-900 hover:bg-coffee-50"
                        >
                            Our Story
                        </Link>
                        <Link
                            to="/journey"
                            className="block px-3 py-2 rounded-md text-base font-medium text-coffee-700 hover:text-coffee-900 hover:bg-coffee-50"
                        >
                            The Journey
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
