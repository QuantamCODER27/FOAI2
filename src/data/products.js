// Assets (Reusing category images for now to simulate product shots)
import beansImage from '../assets/images/beans.png';
import brewerImage from '../assets/images/brewer.png';

export const products = [
    // Beans
    {
        id: 1,
        name: 'Ethiopian Yirgacheffe',
        category: 'beans',
        price: 22.00,
        image: beansImage,
        roast: 'Light',
        region: 'Gedeo Zone, Ethiopia',
        description: 'Bright and floral with notes of jasmine, bergamot, and peach.',
        farmer: 'Alemu Family',
    },
    {
        id: 2,
        name: 'Colombia Huila',
        category: 'beans',
        price: 19.50,
        image: beansImage,
        roast: 'Medium',
        region: 'Huila, Colombia',
        description: 'Balanced body with caramel sweetness and a hint of citrus.',
        farmer: 'Rodriguez Estate',
    },
    {
        id: 3,
        name: 'Sumatra Mandheling',
        category: 'beans',
        price: 21.00,
        image: beansImage,
        roast: 'Dark',
        region: 'North Sumatra, Indonesia',
        description: 'Full-bodied and earthy with herbal and spicy undertones.',
        farmer: 'Koperasi Ketiara',
    },
    {
        id: 4,
        name: 'Guatemala Antigua',
        category: 'beans',
        price: 20.00,
        image: beansImage,
        roast: 'Medium',
        region: 'Antigua, Guatemala',
        description: 'Complex and spicy with notes of cocoa and apple.',
        farmer: 'Farm Santa Clara',
    },

    // Brewers
    {
        id: 101,
        name: 'Classic Pour Over',
        category: 'brewers',
        price: 45.00,
        image: brewerImage, // Placeholder
        description: 'Elegant glass coffee maker for a pure brewing experience.',
    },
    {
        id: 102,
        name: 'French Press Pro',
        category: 'brewers',
        price: 35.00,
        image: brewerImage, // Placeholder
        description: 'Stainless steel plunger with heat-resistant glass.',
    },

    // Accessories
    {
        id: 201,
        name: 'Precision Grinder',
        category: 'accessories',
        price: 85.00,
        image: beansImage, // Placeholder
        description: 'Ceramic burr grinder for consistent grind size.',
    },
    {
        id: 202,
        name: 'Digital Scale',
        category: 'accessories',
        price: 25.00,
        image: beansImage, // Placeholder
        description: 'High-precision scale with built-in timer.',
    },
];
