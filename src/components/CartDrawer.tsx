import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '../store/useCartStore';
import { products } from '../data/products';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const MotionDiv: any = motion.div;
  const [showCheckout, setShowCheckout] = React.useState(false);
  const [isProcessing, setIsProcessing] = React.useState(false);
  const [orderSuccess, setOrderSuccess] = React.useState(false);
  const [paymentMethod, setPaymentMethod] = React.useState<'upi' | 'card' | 'cod'>('upi');

  const items = useCartStore((s) => s.items);
  const totalItems = useCartStore((s) => s.totalItems);
  const totalPrice = useCartStore((s) => s.totalPrice);
  const increment = useCartStore((s) => s.increment);
  const decrement = useCartStore((s) => s.decrement);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);

  const [form, setForm] = React.useState({ name: '', phone: '', address: '', city: '', pincode: '' });
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  // Calculate total savings
  const totalSavings = React.useMemo(() => {
    return items.reduce((sum, item) => {
      const product = products.find((p) => p.id === item.id);
      if (product?.mrp && product.mrp > product.price) {
        return sum + (product.mrp - product.price) * item.quantity;
      }
      return sum;
    }, 0);
  }, [items]);

  const deliveryFee = totalPrice() >= 199 ? 0 : 25;
  const finalTotal = totalPrice() + deliveryFee;

  const handleCheckout = async () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = 'Required';
    if (!form.phone.trim() || form.phone.length < 10) errs.phone = 'Valid phone required';
    if (!form.address.trim()) errs.address = 'Required';
    if (!form.city.trim()) errs.city = 'Required';
    if (!form.pincode.trim() || form.pincode.length < 6) errs.pincode = 'Valid pincode required';
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setIsProcessing(true);
    await new Promise((r) => setTimeout(r, 2000));
    setIsProcessing(false);
    setOrderSuccess(true);
    setTimeout(() => {
      clearCart();
      setOrderSuccess(false);
      setShowCheckout(false);
      onClose();
    }, 3000);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Drawer */}
      <MotionDiv
        initial={{ x: '100%' }}
        animate={{ x: isOpen ? '0%' : '100%' }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="fixed right-0 top-0 h-full w-[380px] max-w-full bg-white shadow-2xl z-50 flex flex-col"
      >
        {/* Header */}
        <header className="p-4 border-b bg-gradient-to-r from-green-600 to-green-700 text-white flex justify-between items-center">
          <div>
            <h2 className="text-lg font-bold">Your Basket 🧺</h2>
            <p className="text-xs text-green-100">{totalItems()} items</p>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white text-2xl leading-none p-1">✕</button>
        </header>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
            <div className="text-6xl mb-4">🛒</div>
            <h3 className="text-lg font-semibold text-gray-800">Your basket is empty</h3>
            <p className="text-sm text-gray-500 mt-1">Add items to get started</p>
            <button onClick={onClose} className="mt-6 bg-green-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-700 transition">
              Browse Products
            </button>
          </div>
        ) : (
          <>
            {/* Savings banner */}
            {totalSavings > 0 && (
              <div className="bg-green-50 border-b border-green-100 px-4 py-2 flex items-center space-x-2">
                <span className="text-green-600 text-lg">🎉</span>
                <span className="text-sm font-medium text-green-700">You're saving ₹{totalSavings} on this order!</span>
              </div>
            )}

            {/* Free delivery banner */}
            {totalPrice() < 199 && (
              <div className="bg-orange-50 border-b border-orange-100 px-4 py-2">
                <p className="text-xs text-orange-700">Add ₹{199 - totalPrice()} more for <b>FREE delivery</b></p>
                <div className="w-full bg-orange-200 rounded-full h-1.5 mt-1">
                  <div className="bg-orange-500 h-1.5 rounded-full transition-all" style={{ width: `${Math.min((totalPrice() / 199) * 100, 100)}%` }} />
                </div>
              </div>
            )}

            {/* Cart items */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {items.map((item) => {
                const product = products.find((p) => p.id === item.id);
                return (
                  <div key={item.id} className="flex items-center space-x-3 bg-gray-50 rounded-xl p-3 group">
                    {/* Image */}
                    <img
                      src={item.image || ''}
                      alt={item.name}
                      className="w-14 h-14 rounded-lg object-cover bg-white border border-gray-200"
                      onError={(e) => { (e.target as HTMLImageElement).src = `https://via.placeholder.com/100/f3f4f6/9ca3af?text=${encodeURIComponent(item.name.charAt(0))}`; }}
                    />
                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-800 truncate">{item.name}</div>
                      <div className="flex items-baseline space-x-1 mt-0.5">
                        <span className="text-sm font-bold text-gray-900">₹{item.price * item.quantity}</span>
                        {product?.mrp && product.mrp > product.price && (
                          <span className="text-[10px] text-gray-400 line-through">₹{product.mrp * item.quantity}</span>
                        )}
                      </div>
                      {product?.unit && <div className="text-[10px] text-gray-400">{product.unit}</div>}
                    </div>
                    {/* Qty controls */}
                    <div className="flex items-center border-2 border-green-600 rounded-lg overflow-hidden">
                      <button onClick={() => decrement(item.id)} className="px-2 py-1 text-green-600 hover:bg-green-50 text-sm font-bold">−</button>
                      <span className="px-2 py-0.5 text-sm font-bold text-green-700 bg-green-50 min-w-[24px] text-center">{item.quantity}</span>
                      <button onClick={() => increment(item.id)} className="px-2 py-1 text-green-600 hover:bg-green-50 text-sm font-bold">+</button>
                    </div>
                    {/* Remove */}
                    <button onClick={() => removeItem(item.id)} className="text-gray-300 hover:text-red-500 transition opacity-0 group-hover:opacity-100">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Bill details */}
            <div className="border-t bg-gray-50 px-4 py-3 space-y-1.5">
              <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Bill Details</h4>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Item Total</span>
                <span className="text-gray-800">₹{totalPrice()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Delivery Fee</span>
                <span className={deliveryFee === 0 ? 'text-green-600 font-medium' : 'text-gray-800'}>
                  {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                </span>
              </div>
              {totalSavings > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-green-600">Total Savings</span>
                  <span className="text-green-600 font-medium">−₹{totalSavings}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-bold border-t border-gray-200 pt-2 mt-1">
                <span>Grand Total</span>
                <span className="text-green-700">₹{finalTotal}</span>
              </div>
            </div>

            {/* Checkout button */}
            <div className="p-4 border-t space-y-2">
              <button onClick={() => setShowCheckout(true)}
                className="w-full bg-green-600 text-white py-3 rounded-xl font-bold text-base hover:bg-green-700 transition-all shadow-lg shadow-green-600/20 flex items-center justify-center space-x-2">
                <span>Proceed to Checkout</span>
                <span className="bg-white/20 px-2 py-0.5 rounded text-sm">₹{finalTotal}</span>
              </button>
              <button onClick={clearCart} className="w-full text-red-500 text-sm py-1 hover:underline">Clear Cart</button>
            </div>
          </>
        )}
      </MotionDiv>

      {/* Checkout Modal */}
      {showCheckout && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[60]" onClick={() => !isProcessing && setShowCheckout(false)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto" onClick={(e: React.MouseEvent) => e.stopPropagation()}>
            {orderSuccess ? (
              <div className="p-10 text-center">
                <div className="text-6xl mb-4 animate-bounce">🎉</div>
                <h3 className="text-2xl font-bold text-green-700">Order Placed!</h3>
                <p className="text-gray-500 mt-2">Your order will be delivered in 10-15 minutes</p>
                <p className="text-sm text-gray-400 mt-1">Order total: ₹{finalTotal}</p>
              </div>
            ) : (
              <>
                <div className="bg-gradient-to-r from-green-600 to-green-700 p-5 text-white rounded-t-2xl flex justify-between items-center">
                  <div>
                    <h3 className="text-xl font-bold">Checkout</h3>
                    <p className="text-sm text-green-100">{totalItems()} items · ₹{finalTotal}</p>
                  </div>
                  <button onClick={() => setShowCheckout(false)} className="text-white/80 hover:text-white text-xl">✕</button>
                </div>

                <div className="p-5 space-y-5">
                  {/* Delivery info */}
                  <div>
                    <h4 className="font-bold text-gray-800 mb-3 text-sm">📍 Delivery Address</h4>
                    <div className="space-y-2">
                      {(['name', 'phone', 'address', 'city', 'pincode'] as const).map((field) => (
                        <div key={field}>
                          <input
                            type={field === 'phone' || field === 'pincode' ? 'tel' : 'text'}
                            placeholder={field === 'name' ? 'Full Name' : field === 'phone' ? 'Phone Number' : field === 'address' ? 'Complete Address' : field === 'city' ? 'City' : 'Pincode'}
                            className={`w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 ${errors[field] ? 'border-red-400' : 'border-gray-200'}`}
                            value={form[field]}
                            onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                          />
                          {errors[field] && <p className="text-red-500 text-[11px] mt-1">{errors[field]}</p>}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Payment */}
                  <div>
                    <h4 className="font-bold text-gray-800 mb-3 text-sm">💳 Payment Method</h4>
                    <div className="space-y-2">
                      {[
                        { val: 'upi' as const, label: 'UPI / GPay / PhonePe', icon: '📱' },
                        { val: 'card' as const, label: 'Credit / Debit Card', icon: '💳' },
                        { val: 'cod' as const, label: 'Cash on Delivery', icon: '💵' },
                      ].map((m) => (
                        <label key={m.val} className={`flex items-center p-3 rounded-lg cursor-pointer transition border-2 ${paymentMethod === m.val ? 'border-green-500 bg-green-50' : 'border-gray-100 hover:bg-gray-50'}`}>
                          <input type="radio" value={m.val} checked={paymentMethod === m.val}
                            onChange={() => setPaymentMethod(m.val)} className="w-4 h-4 accent-green-600" />
                          <span className="ml-2 text-lg">{m.icon}</span>
                          <span className="ml-2 text-sm font-medium text-gray-700">{m.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Order summary */}
                  <div className="bg-gray-50 rounded-xl p-4 space-y-1.5">
                    <div className="flex justify-between text-sm"><span>Item Total</span><span>₹{totalPrice()}</span></div>
                    <div className="flex justify-between text-sm"><span>Delivery</span><span className={deliveryFee === 0 ? 'text-green-600' : ''}>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span></div>
                    {totalSavings > 0 && <div className="flex justify-between text-sm text-green-600"><span>Savings</span><span>−₹{totalSavings}</span></div>}
                    <div className="flex justify-between font-bold pt-2 border-t"><span>Total</span><span className="text-green-700">₹{finalTotal}</span></div>
                  </div>

                  <button onClick={handleCheckout} disabled={isProcessing}
                    className="w-full bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700 disabled:opacity-60 transition-all text-base">
                    {isProcessing ? '⏳ Placing Order...' : `Pay ₹${finalTotal}`}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
