import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AnnouncementStrip from './components/AnnouncementStrip';
import Home from './pages/Home';
import Products from './pages/Products';
import About from './pages/About';
import Contact from './pages/Contact';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import TrackOrder from './pages/TrackOrder';
import AdminPanel from './pages/AdminPanel';
import WhatsAppButton from './components/WhatsAppButton';
import './App.css';

function App() {
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([
    {
      id: 1,
      name: 'Chicken Breast (Boneless)',
      category: 'Premium Cuts',
      price: 850,
      unit: 'per kg',
      image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500&h=500&fit=crop',
      description: 'Lean, tender boneless chicken breast perfect for grilling',
      inStock: true
    },
    {
      id: 2,
      name: 'Chicken Wings',
      category: 'Popular',
      price: 650,
      unit: 'per kg',
      image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500&h=500&fit=crop',
      description: 'Juicy chicken wings, great for parties and BBQ',
      inStock: true
    },
    {
      id: 3,
      name: 'Chicken Drumsticks',
      category: 'Popular',
      price: 550,
      unit: 'per kg',
      image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=500&h=500&fit=crop',
      description: 'Flavorful drumsticks, perfect for kids and families',
      inStock: true
    },
    {
      id: 4,
      name: 'Whole Chicken',
      category: 'Premium Cuts',
      price: 700,
      unit: 'per kg',
      image: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=500&h=500&fit=crop',
      description: 'Farm-fresh whole chicken, cleaned and ready to cook',
      inStock: true
    },
    {
      id: 5,
      name: 'Chicken Thighs (Boneless)',
      category: 'Premium Cuts',
      price: 750,
      unit: 'per kg',
      image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500&h=500&fit=crop',
      description: 'Tender and juicy boneless chicken thighs',
      inStock: true
    },
    {
      id: 6,
      name: 'Chicken Legs',
      category: 'Popular',
      price: 580,
      unit: 'per kg',
      image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=500&h=500&fit=crop',
      description: 'Succulent chicken legs with bone',
      inStock: true
    },
    {
      id: 7,
      name: 'Chicken Breast (With Bone)',
      category: 'Economy',
      price: 680,
      unit: 'per kg',
      image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500&h=500&fit=crop',
      description: 'Chicken breast with bone, economical choice',
      inStock: true
    },
    {
      id: 8,
      name: 'Chicken Mince',
      category: 'Ground',
      price: 720,
      unit: 'per kg',
      image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500&h=500&fit=crop',
      description: 'Fresh ground chicken for kebabs and burgers',
      inStock: true
    },
    {
      id: 9,
      name: 'Chicken Wings (Party Pack)',
      category: 'Special Packs',
      price: 1200,
      unit: '2 kg pack',
      image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500&h=500&fit=crop',
      description: 'Bulk wings pack perfect for gatherings',
      inStock: true
    },
    {
      id: 10,
      name: 'Chicken Tikka Pieces',
      category: 'Marinated',
      price: 950,
      unit: 'per kg',
      image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500&h=500&fit=crop',
      description: 'Pre-marinated tikka pieces, ready to cook',
      inStock: true
    },
    {
      id: 11,
      name: 'Chicken Biryani Cut',
      category: 'Special Cuts',
      price: 680,
      unit: 'per kg',
      image: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=500&h=500&fit=crop',
      description: 'Special cut pieces perfect for biryani',
      inStock: true
    },
    {
      id: 12,
      name: 'Chicken Karahi Cut',
      category: 'Special Cuts',
      price: 680,
      unit: 'per kg',
      image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=500&h=500&fit=crop',
      description: 'Specially cut for chicken karahi',
      inStock: true
    }
  ]);

  const [featuredProductIds, setFeaturedProductIds] = useState([1, 2, 3, 4]);
  
  const [news, setNews] = useState([
    {
      id: 1,
      title: 'New Product Launch',
      description: 'Introducing our premium marinated chicken range',
      date: 'Feb 10, 2026',
      image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      title: 'Expanded Delivery',
      description: 'Now delivering to more areas in Rawalpindi',
      date: 'Feb 8, 2026',
      image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&h=300&fit=crop'
    }
  ]);

  const [offers, setOffers] = useState([
    {
      id: 1,
      title: 'Weekend Special',
      description: 'Get 20% off on orders above Rs. 2000',
      icon: '🎉',
      color: '#FF6B6B'
    },
    {
      id: 2,
      title: 'Free Delivery',
      description: 'On orders above Rs. 1500',
      icon: '🚚',
      color: '#4ECDC4'
    },
    {
      id: 3,
      title: 'Fresh Daily',
      description: 'Farm fresh delivery every morning',
      icon: '🌅',
      color: '#FFE66D'
    }
  ]);

  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
    const savedOrders = localStorage.getItem('orders');
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }
    const savedProducts = localStorage.getItem('products');
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    }
    const savedFeatured = localStorage.getItem('featuredProductIds');
    if (savedFeatured) {
      setFeaturedProductIds(JSON.parse(savedFeatured));
    }
    const savedNews = localStorage.getItem('news');
    if (savedNews) {
      setNews(JSON.parse(savedNews));
    }
    const savedOffers = localStorage.getItem('offers');
    if (savedOffers) {
      setOffers(JSON.parse(savedOffers));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('featuredProductIds', JSON.stringify(featuredProductIds));
  }, [featuredProductIds]);

  useEffect(() => {
    localStorage.setItem('news', JSON.stringify(news));
  }, [news]);

  useEffect(() => {
    localStorage.setItem('offers', JSON.stringify(offers));
  }, [offers]);

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity === 0) {
      removeFromCart(productId);
    } else {
      setCart(cart.map(item =>
        item.id === productId ? { ...item, quantity } : item
      ));
    }
  };

  const clearCart = () => {
    setCart([]);
  };

  const placeOrder = (orderDetails) => {
    const newOrder = {
      id: Date.now(),
      ...orderDetails,
      items: cart,
      status: 'Pending',
      date: new Date().toISOString(),
    };
    setOrders([...orders, newOrder]);
    clearCart();
    return newOrder.id;
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders(orders.map(order =>
      order.id === orderId ? { ...order, status } : order
    ));
  };

  const updateProduct = (productId, updates) => {
    setProducts(products.map(product =>
      product.id === productId ? { ...product, ...updates } : product
    ));
  };

  const addProduct = (newProduct) => {
    const productWithId = {
      ...newProduct,
      id: Date.now(),
      inStock: true
    };
    setProducts([...products, productWithId]);
  };

  const deleteProduct = (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts(products.filter(product => product.id !== productId));
    }
  };

  return (
    <Router>
      <div className="App">
        <Navbar cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)} />
        <AnnouncementStrip />
        <Routes>
          <Route path="/" element={<Home addToCart={addToCart} products={products} featuredProductIds={featuredProductIds} news={news} offers={offers} />} />
          <Route path="/products" element={<Products addToCart={addToCart} products={products} />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                updateQuantity={updateQuantity}
                removeFromCart={removeFromCart}
              />
            }
          />
          <Route
            path="/checkout"
            element={<Checkout cart={cart} placeOrder={placeOrder} />}
          />
          <Route
            path="/track-order"
            element={<TrackOrder orders={orders} />}
          />
          <Route
            path="/admin"
            element={
              <AdminPanel
                orders={orders}
                products={products}
                updateOrderStatus={updateOrderStatus}
                updateProduct={updateProduct}
                addProduct={addProduct}
                deleteProduct={deleteProduct}
                featuredProductIds={featuredProductIds}
                setFeaturedProductIds={setFeaturedProductIds}
                news={news}
                setNews={setNews}
                offers={offers}
                setOffers={setOffers}
              />
            }
          />
        </Routes>
        <Footer />
        <WhatsAppButton />
      </div>
    </Router>
  );
}

export default App;
