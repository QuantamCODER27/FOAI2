import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ShoppingBag, Truck, ShieldCheck } from 'lucide-react';
import { products } from '../data/products';
import Button from '../components/ui/Button';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
    const { id } = useParams();
    const { addToCart } = useCart();
    const product = products.find(p => p.id === parseInt(id));

    if (!product) {
        return (
            <div className="min-h-[50vh] flex flex-col items-center justify-center">
                <h2 className="text-2xl font-display font-bold text-coffee-900 mb-4">Product Not Found</h2>
                <Link to="/shop">
                    <Button variant="outline">Back to Shop</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <Link to="/shop" className="inline-flex items-center text-coffee-600 hover:text-coffee-900 mb-8 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Shop
            </Link>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
                {/* Product Image */}
                <div className="relative rounded-2xl overflow-hidden bg-stone-100 aspect-square">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Product Info */}
                <div className="space-y-8">
                    <div>
                        <h1 className="font-display text-4xl font-bold text-coffee-900 mb-2">{product.name}</h1>
                        <div className="text-2xl font-medium text-coffee-700">${product.price.toFixed(2)}</div>
                    </div>

                    <div className="prose prose-stone text-coffee-600">
                        <p>{product.description}</p>
                    </div>

                    {product.category === 'beans' && (
                        <div className="grid grid-cols-2 gap-4 border-y border-stone-200 py-6">
                            <div>
                                <span className="block text-sm text-coffee-500 font-medium uppercase tracking-wide">Roast Level</span>
                                <span className="text-lg font-display text-coffee-900">{product.roast}</span>
                            </div>
                            <div>
                                <span className="block text-sm text-coffee-500 font-medium uppercase tracking-wide">Region</span>
                                <span className="text-lg font-display text-coffee-900">{product.region}</span>
                            </div>
                            {product.farmer && (
                                <div className="col-span-2 pt-2">
                                    <span className="block text-sm text-coffee-500 font-medium uppercase tracking-wide">Grown By</span>
                                    <span className="text-lg font-display text-coffee-900">{product.farmer}</span>
                                </div>
                            )}
                        </div>
                    )}

                    <div className="space-y-4 pt-4">
                        <Button
                            size="lg"
                            className="w-full md:w-auto flex items-center justify-center gap-2"
                            onClick={() => addToCart(product)}
                        >
                            <ShoppingBag className="w-5 h-5" />
                            Add to Cart - ${product.price.toFixed(2)}
                        </Button>
                        <p className="text-sm text-coffee-500 text-center md:text-left">
                            Free shipping on orders over $50. Roasted fresh weekly.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm text-coffee-600 pt-4">
                        <div className="flex items-center gap-2">
                            <Truck className="w-5 h-5 text-green-dark" />
                            <span>Fast Delivery</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <ShieldCheck className="w-5 h-5 text-green-dark" />
                            <span>Quality Guarantee</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
