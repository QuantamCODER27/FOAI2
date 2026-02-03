import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import Button from '../ui/Button';
import { useCart } from '../../context/CartContext';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    return (
        <div className="group">
            <div className="relative aspect-square overflow-hidden rounded-xl bg-stone-200">
                <Link to={`/product/${product.id}`}>
                    <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                </Link>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                        size="sm"
                        variant="secondary"
                        className="rounded-full w-10 h-10 p-0 flex items-center justify-center"
                        onClick={(e) => {
                            e.preventDefault();
                            addToCart(product);
                        }}
                    >
                        <ShoppingBag className="h-4 w-4" />
                    </Button>
                </div>
            </div>
            <div className="mt-4 flex justify-between">
                <div>
                    <h3 className="text-lg font-display font-medium text-coffee-900">
                        <Link to={`/product/${product.id}`}>
                            <span aria-hidden="true" className="absolute inset-0" />
                            {product.name}
                        </Link>
                    </h3>
                    <p className="mt-1 text-sm text-coffee-500 capitalize">{product.category}</p>
                </div>
                <p className="text-lg font-medium text-coffee-900">${product.price.toFixed(2)}</p>
            </div>
            {product.roast && (
                <div className="mt-2 flex gap-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-coffee-100 text-coffee-800">
                        {product.roast} Roast
                    </span>
                    {product.region && (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-stone-100 text-stone-600 truncate max-w-[150px]">
                            {product.region}
                        </span>
                    )}
                </div>
            )}
        </div>
    );
};

export default ProductCard;
