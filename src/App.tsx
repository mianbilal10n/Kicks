import { useEffect, useMemo, useState } from 'react';
import { heroSlides, products } from './data/products';
import { CartItem, FilterCategory, HeroSlide, InfoTopic, Product } from './types';
import { Header } from './components/Header';
import { SideMenu } from './components/SideMenu';
import { Hero } from './components/Hero';
import { SneakerShowcase } from './components/SneakerShowcase';
import { ProductSection } from './components/ProductSection';
import { CatalogPage } from './components/CatalogPage';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { InfoModal } from './components/InfoModal';
import { Footer } from './components/Footer';

const WISHLIST_STORAGE_KEY = 'thriftkicks_wishlist';
const CART_STORAGE_KEY = 'thriftkicks_cart';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [view, setView] = useState<'home' | 'catalog'>('home');
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('all');
  const [wishlistOnly, setWishlistOnly] = useState(false);

  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStorage<string[]>(WISHLIST_STORAGE_KEY, [])
  );
  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(CART_STORAGE_KEY, [])
  );

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [infoTopic, setInfoTopic] = useState<InfoTopic | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  const typedProducts = products as Product[];

  // Show 4 New Arrivals and 4 Featured Products on the homepage (all 12 remain in View All)
  const newArrivals = useMemo(
    () =>
      typedProducts.filter((p) => p.category === 'New Arrivals').slice(0, 4),
    [typedProducts]
  );

  const featuredProducts = useMemo(
    () => typedProducts.filter((p) => p.category === 'Featured').slice(0, 4),
    [typedProducts]
  );

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleAddToCart = (product: Product, size: string) => {
    setCartItems((prev) => {
      const existing = prev.find(
        (item) => item.product.id === product.id && item.size === size
      );
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, size, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (
    productId: string,
    size: string,
    delta: number
  ) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (productId: string, size: string) => {
    setCartItems((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && item.size === size)
      )
    );
  };

  const handleNavigateHome = () => {
    setView('home');
    setWishlistOnly(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (category: FilterCategory) => {
    setActiveCategory(category);
    setWishlistOnly(false);
    setView('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenWishlist = () => {
    setWishlistOnly(true);
    setActiveCategory('all');
    setView('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExploreMore = () => {
    if (view !== 'home') {
      setView('home');
      window.setTimeout(() => {
        document
          .getElementById('new-arrivals')
          ?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    document
      .getElementById('new-arrivals')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#111111]">
      <Header
        cartCount={cartCount}
        onOpenMenu={() => setIsMenuOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        onNavigateHome={handleNavigateHome}
        onSelectCategory={handleSelectCategory}
        onContactClick={() => setInfoTopic('contact')}
      />

      <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 pt-2 pb-10 sm:px-6 sm:pt-4 sm:pb-14 lg:px-8">
        {view === 'home' ? (
          <div className="space-y-14 sm:space-y-20">
            <Hero
              slides={heroSlides as HeroSlide[]}
              onShopNow={handleSelectCategory}
              onExploreMore={handleExploreMore}
            />

            <SneakerShowcase
              products={typedProducts}
              onAddToCart={handleAddToCart}
              onOpenFullModal={setSelectedProduct}
            />

            <ProductSection
              id="new-arrivals"
              title="New Arrivals"
              products={newArrivals}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
              onSelectProduct={setSelectedProduct}
              onViewAll={() => handleSelectCategory('new-in')}
            />

            <ProductSection
              id="featured-products"
              title="Featured Products"
              products={featuredProducts}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
              onSelectProduct={setSelectedProduct}
              onViewAll={() => handleSelectCategory('featured')}
            />
          </div>
        ) : (
          <CatalogPage
            products={typedProducts}
            activeCategory={activeCategory}
            wishlistOnly={wishlistOnly}
            wishlistIds={wishlistIds}
            onCategoryChange={setActiveCategory}
            onToggleWishlistOnly={() => setWishlistOnly((prev) => !prev)}
            onToggleWishlist={handleToggleWishlist}
            onSelectProduct={setSelectedProduct}
            onBackHome={handleNavigateHome}
          />
        )}
      </main>

      <Footer
        onSelectCategory={handleSelectCategory}
        onOpenInfo={setInfoTopic}
      />

      <SideMenu
        isOpen={isMenuOpen}
        wishlistCount={wishlistIds.length}
        cartCount={cartCount}
        onClose={() => setIsMenuOpen(false)}
        onNavigateHome={handleNavigateHome}
        onSelectCategory={handleSelectCategory}
        onOpenWishlist={handleOpenWishlist}
        onOpenCart={() => setIsCartOpen(true)}
        onContactClick={() => setInfoTopic('contact')}
      />

      <ProductModal
        product={selectedProduct}
        isWishlisted={
          selectedProduct ? wishlistIds.includes(selectedProduct.id) : false
        }
        onClose={() => setSelectedProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCartItems([])}
        onBrowseCatalog={() => handleSelectCategory('all')}
      />

      <InfoModal topic={infoTopic} onClose={() => setInfoTopic(null)} />
    </div>
  );
}
