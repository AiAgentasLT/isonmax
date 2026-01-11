import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import SiteLayout from './layouts/SiteLayout';
import QuoteModal from './components/QuoteModal';
import ProductModal from './components/ProductModal';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import ProductDetail from './pages/ProductDetail';
import AdminLogin from './pages/admin/Login';
import AdminSetup from './pages/admin/Setup';
import AdminDashboard from './pages/admin/Dashboard';
import AdminProducts from './pages/admin/Products';
import ProductForm from './pages/admin/ProductForm';
import AdminCategories from './pages/admin/Categories';
import type { Product } from './data/catalog';

export default function App() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [selectedProduct] = useState<Product | null>(null);
  const [quoteProductName, setQuoteProductName] = useState<string>('');

  React.useEffect(() => {
    const handleOpenQuote = () => {
      setQuoteModalOpen(true);
    };

    window.addEventListener('openQuote', handleOpenQuote);
    return () => window.removeEventListener('openQuote', handleOpenQuote);
  }, []);

  const handleOpenQuote = (productName?: string) => {
    setQuoteProductName(productName || '');
    setQuoteModalOpen(true);
  };

  const handleRequestQuoteFromProduct = (productName: string) => {
    setQuoteProductName(productName);
    setQuoteModalOpen(true);
  };

  return (
    <>
      <Routes>
        {/* Admin routes */}
        <Route path="/admin/setup" element={<AdminSetup />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/products" element={<AdminProducts />} />
        <Route path="/admin/products/new" element={<ProductForm />} />
        <Route path="/admin/products/edit/:id" element={<ProductForm />} />
        <Route path="/admin/categories" element={<AdminCategories />} />

        {/* Language-specific routes */}
        <Route path="/en/*" element={<SiteLayout />}>
          <Route 
            index
            element={
              <Home 
                onOpenQuote={handleOpenQuote}
              />
            } 
          />
          <Route path="apie" element={<About onOpenQuote={handleOpenQuote} />} />
          <Route 
            path="produktai" 
            element={
              <Products 
                onOpenQuote={handleOpenQuote}
              />
            } 
          />
          <Route path="kontaktai" element={<Contact />} />
          <Route
            path="produktai/:categorySlug/:slug"
            element={<ProductDetail onOpenQuote={handleOpenQuote} />}
          />
          <Route
            path="produktai/:slug"
            element={<ProductDetail onOpenQuote={handleOpenQuote} />}
          />
        </Route>
        
        <Route path="/ru/*" element={<SiteLayout />}>
          <Route 
            index
            element={
              <Home 
                onOpenQuote={handleOpenQuote}
              />
            } 
          />
          <Route path="apie" element={<About onOpenQuote={handleOpenQuote} />} />
          <Route 
            path="produktai" 
            element={
              <Products 
                onOpenQuote={handleOpenQuote}
              />
            } 
          />
          <Route path="kontaktai" element={<Contact />} />
          <Route
            path="produktai/:categorySlug/:slug"
            element={<ProductDetail onOpenQuote={handleOpenQuote} />}
          />
          <Route
            path="produktai/:slug"
            element={<ProductDetail onOpenQuote={handleOpenQuote} />}
          />
        </Route>
        
        {/* Default Lithuanian routes */}
        <Route path="/" element={<SiteLayout />}>
          <Route 
            index
            element={
              <Home 
                onOpenQuote={handleOpenQuote}
              />
            } 
          />
          <Route path="apie" element={<About onOpenQuote={handleOpenQuote} />} />
          <Route 
            path="produktai" 
            element={
              <Products 
                onOpenQuote={handleOpenQuote}
              />
            } 
          />
          <Route path="kontaktai" element={<Contact />} />
          <Route
            path="produktai/:categorySlug/:slug"
            element={<ProductDetail onOpenQuote={handleOpenQuote} />}
          />
          <Route
            path="produktai/:slug"
            element={<ProductDetail onOpenQuote={handleOpenQuote} />}
          />
        </Route>
        
        {/* Catch all 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        productName={quoteProductName}
      />
      <ProductModal
        product={selectedProduct}
        isOpen={productModalOpen}
        onClose={() => setProductModalOpen(false)}
        onRequestQuote={handleRequestQuoteFromProduct}
      />
    </>
  );
}