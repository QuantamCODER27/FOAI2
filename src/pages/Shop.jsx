import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/shop/ProductCard';
import Button from '../components/ui/Button';
import { Filter } from 'lucide-react';

const Shop = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const initialCategory = searchParams.get('category') || 'all';
    const [activeCategory, setActiveCategory] = useState(initialCategory);

    useEffect(() => {
        setActiveCategory(searchParams.get('category') || 'all');
    }, [searchParams]);

    const handleCategoryChange = (category) => {
        setActiveCategory(category);
        if (category === 'all') {
            searchParams.delete('category');
            setSearchParams(searchParams);
        } else {
            setSearchParams({ category });
        }
    };

    const filteredProducts = activeCategory === 'all'
        ? products
        : products.filter(p => p.category === activeCategory);

    const categories = [
        { id: 'all', label: 'All Products' },
        { id: 'beans', label: 'Coffee Beans' },
        { id: 'brewers', label: 'Brewers' },
        { id: 'accessories', label: 'Accessories' },
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-10">
                <div>
                    <h1 className="font-display text-4xl font-bold text-coffee-900 mb-2">Shop Our Collection</h1>
                    <p className="text-coffee-600">Ethically sourced, carefully roasted, and delivered to your door.</p>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Filters (Desktop Sidebar / Mobile Horizontal) */}
                <div className="lg:w-64 flex-shrink-0">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-200 sticky top-24">
                        <div className="flex items-center gap-2 mb-4 text-coffee-800 font-medium">
                            <Filter className="w-5 h-5" />
                            <span>Categories</span>
                        </div>
                        <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0">
                            {categories.map((cat) => (
                                <button
                                    key={cat.id}
                                    onClick={() => handleCategoryChange(cat.id)}
                                    className={`text-left px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${activeCategory === cat.id
                                            ? 'bg-coffee-100 text-coffee-800'
                                            : 'text-coffee-600 hover:bg-stone-50'
                                        }`}
                                >
                                    {cat.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Product Grid */}
                <div className="flex-1">
                    {filteredProducts.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 bg-white rounded-xl border border-stone-200 border-dashed">
                            <p className="text-coffee-500 text-lg">No products found in this category.</p>
                            <Button
                                variant="ghost"
                                className="mt-4"
                                onClick={() => handleCategoryChange('all')}
                            >
                                Clear Filters
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Shop;
