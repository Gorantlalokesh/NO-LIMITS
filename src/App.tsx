import React from 'react';
import MagneticProductCard from './components/MagneticProductCard';
import { useCartStore } from './store/useCartStore';
import CartDrawer from './components/CartDrawer';
import { products as allProducts } from './data/products';
import type { Product } from './data/products';
import { Link, useNavigate, BrowserRouter, Routes, Route } from 'react-router-dom';
import CartPage from './pages/CartPage';
import CategoryPage from './pages/CategoryPage';
import LocationSelector from './components/LocationSelector';

// Flash categories for the top scroller (matching our product categories)
const flashCategories = [
  { name: 'Fruits', slug: 'fruits', icon: '🍎' },
  { name: 'Vegetables', slug: 'vegetables', icon: '🥦' },
  { name: 'Dairy & Bread', slug: 'dairy', icon: '�' },
  { name: 'Rice & Dal', slug: 'rice-atta-dal', icon: '🍚' },
  { name: 'Masala', slug: 'masala-spices', icon: '🌶️' },
  { name: 'Dry Fruits', slug: 'dry-fruits', icon: '�' },
  { name: 'Oil & Ghee', slug: 'oil-ghee', icon: '🫗' },
  { name: 'Snacks', slug: 'snacks', icon: '🍪' },
  { name: 'Beverages', slug: 'beverages', icon: '🥤' },
  { name: 'Cleaning', slug: 'cleaning', icon: '🧹' },
  { name: 'Personal Care', slug: 'personal-care', icon: '🧴' },
  { name: 'Ice Cream', slug: 'ice-cream', icon: '🍦' },
  { name: 'Instant Food', slug: 'instant-food', icon: '🍳' },
  { name: 'Chocolates', slug: 'chocolates', icon: '🍫' },
  { name: 'Kitchen', slug: 'kitchen', icon: '�' },
  { name: 'Baby Care', slug: 'baby-care', icon: '👶' },
];

// Group products by category
function groupByCategory(products: Product[]) {
  const grouped: Record<string, Product[]> = {};
  for (const p of products) {
    if (!grouped[p.category]) grouped[p.category] = [];
    grouped[p.category].push(p);
  }
  return grouped;
}

// Category display names
const categoryLabels: Record<string, string> = {
  fruits: '🍎 Fresh Fruits',
  vegetables: '🥦 Fresh Vegetables',
  dairy: '� Dairy, Bread & Eggs',
  'rice-atta-dal': '🍚 Rice, Atta & Dal',
  'masala-spices': '🌶️ Masala & Spices',
  'dry-fruits': '� Dry Fruits & Nuts',
  'oil-ghee': '🫗 Cooking Oil & Ghee',
  snacks: '🍪 Snacks & Namkeen',
  beverages: '🥤 Beverages',
  cleaning: '🧹 Cleaning & Household',
  'personal-care': '🧴 Personal Care',
  'ice-cream': '🍦 Ice Cream & Frozen',
  'instant-food': '🍳 Instant & Ready to Eat',
  chocolates: '🍫 Chocolates & Sweets',
  kitchen: '� Kitchen Essentials',
  'baby-care': '👶 Baby Care',
};

// The order to display on homepage
const categoryOrder = [
  'fruits', 'vegetables', 'dairy', 'rice-atta-dal', 'masala-spices',
  'dry-fruits', 'oil-ghee', 'snacks', 'beverages', 'cleaning',
  'personal-care', 'ice-cream', 'instant-food', 'chocolates', 'kitchen', 'baby-care',
];

// Wrapper component so BrowserRouter is at the top
export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

function AppContent() {
  const totalItems = useCartStore((s) => s.totalItems);
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  // search state
  const [searchTerm, setSearchTerm] = React.useState('');
  const [searchResults, setSearchResults] = React.useState<Product[]>([]);

  const navigate = useNavigate();

  const grouped = React.useMemo(() => groupByCategory(allProducts), []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      {/* sticky top nav */}
      <header className="sticky top-0 bg-white shadow-sm z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Link to="/" className="text-electric-violet font-extrabold text-2xl hover:opacity-80 transition flex items-center">
              <span className="bg-electric-violet text-white rounded-lg px-2 py-1 mr-1 text-lg">NO</span>
              <span>LIMITS</span>
            </Link>
            <LocationSelector onLocationChange={(loc) => console.log('Location:', loc)} />
          </div>
          <div className="relative flex-1 mx-4 sm:mx-6 max-w-md">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                const v = e.target.value;
                setSearchTerm(v);
                if (v.trim()) {
                  const lower = v.toLowerCase();
                  setSearchResults(
                    allProducts.filter((p) => p.name.toLowerCase().includes(lower)).slice(0, 10)
                  );
                } else {
                  setSearchResults([]);
                }
              }}
              placeholder="Search for atta, dal, milk, snacks..."
              className="w-full border border-gray-300 rounded-full py-2 px-4 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-electric-violet bg-gray-50"
            />
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 absolute left-3 top-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            {searchResults.length > 0 && (
              <ul className="absolute z-20 bg-white w-full mt-1 rounded-lg shadow-lg max-h-72 overflow-y-auto border border-gray-100">
                {searchResults.map((r) => (
                  <li
                    key={r.id}
                    className="px-4 py-2.5 hover:bg-gray-50 cursor-pointer flex items-center space-x-3 border-b border-gray-50 last:border-0"
                    onClick={() => {
                      setSearchTerm('');
                      setSearchResults([]);
                      navigate(`/category/${r.category}`);
                    }}
                  >
                    <img src={r.imageURL} alt={r.name} className="w-10 h-10 rounded-lg object-cover" />
                    <div className="flex-1">
                      <div className="text-sm font-medium text-gray-800">{r.name}</div>
                      <div className="text-xs text-gray-500">{r.unit}</div>
                    </div>
                    <span className="text-sm font-semibold text-green-700">₹{r.price}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="relative cursor-pointer p-2 hover:bg-gray-100 rounded-full transition" onClick={() => setDrawerOpen(true)}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-7 w-7 text-gray-700"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 6m5-6v6m4-6v6m5-6l2 6"
              />
            </svg>
            {totalItems() > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-sunburst-orange text-white rounded-full text-xs w-5 h-5 flex items-center justify-center font-bold animate-bounce">
                {totalItems()}
              </span>
            )}
          </div>
        </div>
      </header>

      <CartDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />

      <Routes>
        <Route
          path="/"
          element={
            <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-10">
              {/* Delivery banner */}
              <div className="bg-gradient-to-r from-electric-violet to-purple-600 text-white rounded-2xl p-5 flex items-center justify-between shadow-lg">
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold">Delivery in 10 minutes ⚡</h1>
                  <p className="text-sm mt-1 opacity-90">Get groceries, fresh fruits, snacks & more delivered at your doorstep</p>
                </div>
                <div className="text-4xl">🛒</div>
              </div>

              <FlashSection />

              {categoryOrder.map((cat) => {
                const items = grouped[cat];
                if (!items || items.length === 0) return null;
                return (
                  <CategorySection
                    key={cat}
                    title={categoryLabels[cat] || cat}
                    slug={cat}
                    items={items}
                  />
                );
              })}
            </main>
          }
        />
        <Route path="/category/:slug" element={<CategoryPage />} />
        <Route path="/cart" element={<CartPage />} />
      </Routes>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 py-8 mt-12">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <div className="text-xl font-bold text-white mb-2">NO LIMITS</div>
          <p className="text-sm">Your one-stop shop for groceries, fruits, snacks & daily essentials.</p>
          <p className="text-xs mt-4 text-gray-500">© 2026 No Limits. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function FlashSection() {
  return (
    <div className="overflow-x-auto py-2 -mx-2">
      <div className="flex space-x-4 px-2">
        {flashCategories.map((cat) => (
          <Link
            key={cat.slug}
            to={`/category/${cat.slug}`}
            className="flex flex-col items-center justify-center min-w-[72px] p-3 bg-white shadow-sm rounded-xl text-center hover:shadow-md hover:scale-105 transition-all duration-200 border border-gray-100"
          >
            <div className="text-2xl mb-1.5">{cat.icon}</div>
            <div className="text-[11px] font-semibold text-gray-700 leading-tight whitespace-nowrap">{cat.name}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}

interface CategorySectionProps {
  title: string;
  slug: string;
  items: Product[];
}

function CategorySection({ title, slug, items }: CategorySectionProps) {
  // Show only first 4 items on homepage
  const displayItems = items.slice(0, 4);

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
          {title}
        </h2>
        <Link
          to={`/category/${slug}`}
          className="text-sm text-electric-violet hover:underline font-semibold flex items-center space-x-1"
        >
          <span>See All</span>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
      <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
        {displayItems.map((item) => (
          <MagneticProductCard
            key={item.id}
            id={item.id}
            price={item.price}
            mrp={item.mrp}
            image={item.imageURL}
            name={item.name}
            unit={item.unit}
            offer={item.offer}
          />
        ))}
      </div>
    </section>
  );
}
