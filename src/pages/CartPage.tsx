import React from 'react';
import { Link } from 'react-router-dom';
import { useCartStore } from '../store/useCartStore';
import { products } from '../data/products';

export default function CartPage() {
  const items = useCartStore((s) => s.items);
  const totalItems = useCartStore((s) => s.totalItems);
  const totalPrice = useCartStore((s) => s.totalPrice);
  const increment = useCartStore((s) => s.increment);
  const decrement = useCartStore((s) => s.decrement);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);

  const totalSavings = items.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.id);
    if (product?.mrp && product.mrp > product.price) return sum + (product.mrp - product.price) * item.quantity;
    return sum;
  }, 0);

  const deliveryFee = totalPrice() >= 199 ? 0 : 25;

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-800">🧺 Your Cart</h1>
          <Link to="/" className="text-sm text-electric-violet hover:underline font-medium">← Continue Shopping</Link>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl shadow-sm">
            <div className="text-6xl mb-4">🛒</div>
            <h2 className="text-xl font-bold text-gray-700">Your cart is empty</h2>
            <p className="text-gray-400 mt-2">Start adding items to your cart</p>
            <Link to="/" className="inline-block mt-6 bg-green-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-700 transition">
              Shop Now
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {totalSavings > 0 && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center space-x-3">
                <span className="text-2xl">🎉</span>
                <span className="text-green-700 font-medium">You're saving ₹{totalSavings} on this order!</span>
              </div>
            )}

            <div className="bg-white rounded-xl shadow-sm divide-y">
              {items.map((item) => {
                const product = products.find((p) => p.id === item.id);
                return (
                  <div key={item.id} className="flex items-center p-4 space-x-4 group">
                    <img src={item.image || ''} alt={item.name}
                      className="w-20 h-20 rounded-xl object-cover bg-gray-100 border"
                      onError={(e) => { (e.target as HTMLImageElement).src = `https://via.placeholder.com/100`; }} />
                    <div className="flex-1">
                      <div className="font-medium text-gray-800">{item.name}</div>
                      {product?.unit && <div className="text-xs text-gray-400">{product.unit}</div>}
                      <div className="flex items-baseline space-x-2 mt-1">
                        <span className="font-bold text-gray-900">₹{item.price * item.quantity}</span>
                        {product?.mrp && product.mrp > product.price && (
                          <span className="text-xs text-gray-400 line-through">₹{product.mrp * item.quantity}</span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center border-2 border-green-600 rounded-lg">
                      <button onClick={() => decrement(item.id)} className="px-3 py-1.5 text-green-600 font-bold hover:bg-green-50">−</button>
                      <span className="px-3 py-1.5 font-bold text-green-700 bg-green-50">{item.quantity}</span>
                      <button onClick={() => increment(item.id)} className="px-3 py-1.5 text-green-600 font-bold hover:bg-green-50">+</button>
                    </div>
                    <button onClick={() => removeItem(item.id)} className="text-gray-300 hover:text-red-500 transition ml-2">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Bill */}
            <div className="bg-white rounded-xl shadow-sm p-5 space-y-2">
              <h3 className="font-bold text-gray-700 text-sm">Bill Details</h3>
              <div className="flex justify-between text-sm"><span>Item Total ({totalItems()} items)</span><span>₹{totalPrice()}</span></div>
              <div className="flex justify-between text-sm"><span>Delivery Fee</span><span className={deliveryFee === 0 ? 'text-green-600' : ''}>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span></div>
              {totalSavings > 0 && <div className="flex justify-between text-sm text-green-600"><span>Total Savings</span><span>−₹{totalSavings}</span></div>}
              <div className="flex justify-between text-lg font-bold border-t pt-3 mt-2"><span>Grand Total</span><span className="text-green-700">₹{totalPrice() + deliveryFee}</span></div>
            </div>

            <div className="flex space-x-3">
              <button onClick={clearCart} className="flex-1 border-2 border-red-400 text-red-500 py-3 rounded-xl font-bold hover:bg-red-50 transition">Clear Cart</button>
              <Link to="/" className="flex-1 bg-green-600 text-white py-3 rounded-xl font-bold text-center hover:bg-green-700 transition shadow-lg">
                Checkout · ₹{totalPrice() + deliveryFee}
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
