import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Collection from './components/Collection';
import Craftsmanship from './components/Craftsmanship';
import WatchCraftingMaterials from './components/WatchCraftingMaterials';
import Boutiques from './components/Boutiques';
import BrandStory from './components/BrandStory';
import Footer from './components/Footer';
import WatchDetailModal from './components/WatchDetailModal';
import AppointmentModal from './components/AppointmentModal';
import BillingModal from './components/BillingModal';
import SearchDrawer from './components/SearchDrawer';
import CartDrawer from './components/CartDrawer';
import { WATCH_COLLECTION } from './data/watches';

export default function App() {
  const [selectedWatch, setSelectedWatch] = useState(null);
  const [selectedBoutique, setSelectedBoutique] = useState(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isBillingOpen, setIsBillingOpen] = useState(false);
  
  // Default sample timepiece in cart for immediate billing testing
  const [cartItems, setCartItems] = useState([WATCH_COLLECTION[0]]);

  const handleAddToCart = (watch) => {
    setCartItems(prev => [...prev, watch]);
    setIsCartOpen(true);
  };

  const handleRemoveCartItem = (index) => {
    setCartItems(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#EDE9E1] selection:bg-[#EDE9E1] selection:text-[#050505] font-body relative">
      {/* Navbar Overlay */}
      <Navbar
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        cartCount={cartItems.length}
      />

      {/* Main Page Sections */}
      <main>
        {/* 300-Frame Liquid Scroll Canvas Hero Section */}
        <Hero onExploreClick={() => {
          const el = document.getElementById('collection');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }} />

        {/* Masterpiece Collection Showcase (4 Items per Row) */}
        <Collection onSelectWatch={(watch) => setSelectedWatch(watch)} />

        {/* Swiss Mechanical Movement Craftsmanship */}
        <Craftsmanship />

        {/* Raw Materials & Atelier Engineering */}
        <WatchCraftingMaterials />

        {/* Global Salons & Boutiques */}
        <Boutiques onBookAppointment={(boutique) => setSelectedBoutique(boutique)} />

        {/* Brand Heritage & Philosophy */}
        <BrandStory />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Overlays */}
      <WatchDetailModal
        watch={selectedWatch}
        onClose={() => setSelectedWatch(null)}
        onAddToCart={handleAddToCart}
      />

      <AppointmentModal
        boutique={selectedBoutique}
        onClose={() => setSelectedBoutique(null)}
      />

      <BillingModal
        isOpen={isBillingOpen}
        onClose={() => setIsBillingOpen(false)}
        cartItems={cartItems}
        onClearCart={() => setCartItems([])}
      />

      <SearchDrawer
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectWatch={(watch) => setSelectedWatch(watch)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onRemoveItem={handleRemoveCartItem}
        onOpenBilling={() => setIsBillingOpen(true)}
      />
    </div>
  );
}
