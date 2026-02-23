import React from 'react';
import { useParams, Link } from 'react-router-dom';
import MagneticProductCard from '../components/MagneticProductCard';
import { products } from '../data/products';
import type { Product } from '../data/products';

type SortOption = 'default' | 'price-asc' | 'price-desc' | 'name';

const categoryLabels: Record<string, string> = {
  fruits: '🍎 Fresh Fruits',
  vegetables: '🥦 Fresh Vegetables',
  dairy: '🥛 Dairy, Bread & Eggs',
  'rice-atta-dal': '🍚 Rice, Atta & Dal',
  'masala-spices': '🌶️ Masala & Spices',
  'dry-fruits': '🥜 Dry Fruits & Nuts',
  'oil-ghee': '🫗 Cooking Oil & Ghee',
  snacks: '🍪 Snacks & Namkeen',
  beverages: '🥤 Beverages',
  cleaning: '🧹 Cleaning & Household',
  'personal-care': '🧴 Personal Care',
  'ice-cream': '🍦 Ice Cream & Frozen',
  'instant-food': '🍳 Instant & Ready to Eat',
  chocolates: '🍫 Chocolates & Sweets',
  kitchen: '🧻 Kitchen Essentials',
  'baby-care': '👶 Baby Care',
};

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const category = slug?.toLowerCase() || '';

  const [sort, setSort] = React.useState<SortOption>('default');
  const [minPrice, setMinPrice] = React.useState(0);
  const [maxPrice, setMaxPrice] = React.useState(1000);

  const items: Product[] = React.useMemo(() => {
    let filtered = products.filter(
      (p) => p.category.toLowerCase() === category && p.price >= minPrice && p.price <= maxPrice
    );

    if (sort === 'price-asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-desc') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sort === 'name') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    return filtered;
  }, [category, sort, minPrice, maxPrice]);

  if (!slug) {
    return <div className="p-6">Category not found</div>;
  }

  const categoryBannerColor: Record<string, string> = {
    fruits: 'from-green-100 to-green-50',
    vegetables: 'from-emerald-100 to-emerald-50',
    dairy: 'from-blue-100 to-blue-50',
    'rice-atta-dal': 'from-amber-100 to-amber-50',
    'masala-spices': 'from-red-100 to-red-50',
    'dry-fruits': 'from-yellow-100 to-yellow-50',
    'oil-ghee': 'from-orange-100 to-orange-50',
    snacks: 'from-orange-100 to-orange-50',
    beverages: 'from-purple-100 to-purple-50',
    cleaning: 'from-sky-100 to-sky-50',
    'personal-care': 'from-pink-100 to-pink-50',
    'ice-cream': 'from-cyan-100 to-cyan-50',
    'instant-food': 'from-amber-100 to-amber-50',
    chocolates: 'from-rose-100 to-rose-50',
    kitchen: 'from-gray-100 to-gray-50',
    'baby-care': 'from-pink-100 to-pink-50',
  };

  const bannerGradient = categoryBannerColor[category] || 'from-gray-100 to-gray-50';
  const displayTitle = categoryLabels[category] || slug.replace(/-/g, ' ');

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Banner */}
      <div className={`bg-gradient-to-r ${bannerGradient} py-10 shadow-sm`}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center text-sm text-gray-500 mb-3">
            <Link to="/" className="hover:text-electric-violet transition">Home</Link>
            <span className="mx-2">›</span>
            <span className="text-gray-700 capitalize">{slug.replace(/-/g, ' ')}</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">{displayTitle}</h1>
          <p className="text-gray-600 mt-1">
            {items.length} {items.length === 1 ? 'product' : 'products'} available
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Filters & Sorting Bar */}
        <div className="mb-6 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Sort Dropdown */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Sort by</label>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-electric-violet"
              >
                <option value="default">Relevance</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name">Name A-Z</option>
              </select>
            </div>

            {/* Min Price */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Min Price: ₹{minPrice}</label>
              <input
                type="range"
                min="0"
                max="500"
                step="10"
                value={minPrice}
                onChange={(e) => setMinPrice(Number(e.target.value))}
                className="w-full accent-electric-violet"
              />
            </div>

            {/* Max Price */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Max Price: ₹{maxPrice}</label>
              <input
                type="range"
                min="10"
                max="1000"
                step="10"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-electric-violet"
              />
            </div>
          </div>
        </div>

        {/* Results */}
        {items.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-gray-500 text-lg">No products match your filters.</p>
            <p className="text-gray-400 text-sm mt-2">Try adjusting your price range.</p>
          </div>
        ) : (
          <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
            {items.map((item) => (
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
        )}
      </div>
    </main>
  );
}
