import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-coffee-900 text-coffee-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="space-y-4">
                        <h3 className="font-display text-2xl font-bold text-cream">Coffee Garden</h3>
                        <p className="text-coffee-200 text-sm max-w-xs">
                            Cultivating connection from the soil to your cup. Sustainably sourced, ethically grown, and roasted with care.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-display text-lg font-semibold mb-4 text-cream">Shop</h4>
                        <ul className="space-y-2">
                            <li><Link to="/shop?category=beans" className="hover:text-cream-light transition-colors">Beans</Link></li>
                            <li><Link to="/shop?category=brewers" className="hover:text-cream-light transition-colors">Brewers</Link></li>
                            <li><Link to="/shop?category=accessories" className="hover:text-cream-light transition-colors">Accessories</Link></li>
                            <li><Link to="/subscription" className="hover:text-cream-light transition-colors">Subscriptions</Link></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="font-display text-lg font-semibold mb-4 text-cream">Company</h4>
                        <ul className="space-y-2">
                            <li><Link to="/our-story" className="hover:text-cream-light transition-colors">Our Story</Link></li>
                            <li><Link to="/journey" className="hover:text-cream-light transition-colors">The Journey</Link></li>
                            <li><Link to="/contact" className="hover:text-cream-light transition-colors">Contact Us</Link></li>
                            <li><Link to="/faq" className="hover:text-cream-light transition-colors">FAQ</Link></li>
                        </ul>
                    </div>

                    {/* Contact & Newsletter */}
                    <div>
                        <h4 className="font-display text-lg font-semibold mb-4 text-cream">Contact</h4>
                        <div className="space-y-3 text-sm text-coffee-200">
                            <div className="flex items-start">
                                <MapPin className="h-5 w-5 mr-2 shrink-0" />
                                <span>123 Coffee Lane<br />Seattle, WA 98101</span>
                            </div>
                            <div className="flex items-center">
                                <Mail className="h-5 w-5 mr-2 shrink-0" />
                                <span>hello@coffeegarden.com</span>
                            </div>
                            <div className="flex items-center">
                                <Phone className="h-5 w-5 mr-2 shrink-0" />
                                <span>(555) 123-4567</span>
                            </div>
                        </div>

                        <div className="mt-6 flex space-x-4">
                            <a href="#" className="text-coffee-300 hover:text-white transition-colors"><Instagram className="h-5 w-5" /></a>
                            <a href="#" className="text-coffee-300 hover:text-white transition-colors"><Twitter className="h-5 w-5" /></a>
                            <a href="#" className="text-coffee-300 hover:text-white transition-colors"><Facebook className="h-5 w-5" /></a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-coffee-800 mt-12 pt-8 text-center text-sm text-coffee-300">
                    <p>&copy; {new Date().getFullYear()} Coffee Garden Store. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
