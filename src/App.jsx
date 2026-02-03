import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';

import Home from './pages/Home';
import Shop from './pages/Shop';

import ProductDetail from './pages/ProductDetail';

// Placeholder Pages
// Home imported from pages
// Shop imported from pages
// ProductDetail imported from pages
import Story from './pages/Story';

import Journey from './pages/Journey';

// Placeholder Pages
// Home imported from pages
// Shop imported from pages
// ProductDetail imported from pages
// Story imported from pages
// Journey imported from pages

import { CartProvider } from './context/CartContext';
import Cart from './pages/Cart';

function App() {
  return (
    <CartProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="shop" element={<Shop />} />
            <Route path="product/:id" element={<ProductDetail />} />
            <Route path="our-story" element={<Story />} />
            <Route path="journey" element={<Journey />} />
            <Route path="cart" element={<Cart />} />
          </Route>
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;
