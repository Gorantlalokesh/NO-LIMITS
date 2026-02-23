import React from 'react';
import { Product } from '../data/products';
import { useCartStore } from '../store/useCartStore';

interface Props {
    product: Product;
    onClose: () => void;
}

export default function ProductDetailModal({ product, onClose }: Props) {
    const addItem = useCartStore((s) => s.addItem);
    const items = useCartStore((s) => s.items);
    const increment = useCartStore((s) => s.increment);
    const decrement = useCartStore((s) => s.decrement);

    const cartItem = items.find((i) => i.id === product.id);
    const qty = cartItem?.quantity || 0;
    const discount = product.mrp && product.mrp > product.price ? Math.round(((product.mrp - product.price) / product.mrp) * 100) : 0;

    const handleAdd = () => {
        addItem({ id: product.id, name: product.name, price: product.price, image: product.imageURL });
    };

    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={onClose}>
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                {/* Image */}
                <div className="relative">
                    <img src={product.imageURL} alt={product.name}
                        className="w-full h-56 object-cover rounded-t-2xl"
                        onError={(e) => { (e.target as HTMLImageElement).src = `https://via.placeholder.com/400x250/f3f4f6/9ca3af?text=${encodeURIComponent(product.name)}`; }} />
                    <button onClick={onClose} className="absolute top-3 right-3 bg-white/90 rounded-full w-8 h-8 flex items-center justify-center shadow-md hover:bg-white text-gray-600">✕</button>
                    {discount > 0 && (
                        <div className="absolute top-3 left-3 bg-green-600 text-white text-xs font-bold px-2 py-1 rounded-lg">{discount}% OFF</div>
                    )}
                    {product.offer && (
                        <div className="absolute bottom-3 left-3 bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-lg">{product.offer}</div>
                    )}
                </div>

                {/* Details */}
                <div className="p-5 space-y-4">
                    {/* Name and Brand */}
                    <div>
                        {product.brand && <p className="text-xs text-green-600 font-semibold uppercase tracking-wider">{product.brand}</p>}
                        <h2 className="text-xl font-bold text-gray-800 mt-0.5">{product.name}</h2>
                        <p className="text-sm text-gray-400 mt-0.5">{product.unit}{product.weight && product.weight !== product.unit ? ` · ${product.weight}` : ''}</p>
                    </div>

                    {/* Price */}
                    <div className="flex items-center space-x-3">
                        <span className="text-2xl font-bold text-gray-900">₹{product.price}</span>
                        {product.mrp && product.mrp > product.price && (
                            <>
                                <span className="text-lg text-gray-400 line-through">₹{product.mrp}</span>
                                <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded">Save ₹{product.mrp - product.price}</span>
                            </>
                        )}
                    </div>

                    {/* Description */}
                    {product.description && (
                        <div className="bg-gray-50 rounded-xl p-3">
                            <h4 className="text-xs font-bold text-gray-500 uppercase mb-1">Product Details</h4>
                            <p className="text-sm text-gray-700 leading-relaxed">{product.description}</p>
                        </div>
                    )}

                    {/* Info Grid */}
                    <div className="grid grid-cols-2 gap-2">
                        {product.weight && (
                            <div className="bg-blue-50 rounded-lg p-2.5">
                                <p className="text-[10px] text-blue-500 font-bold uppercase">Net Weight</p>
                                <p className="text-sm font-semibold text-blue-800">{product.weight}</p>
                            </div>
                        )}
                        {product.expiry && (
                            <div className="bg-orange-50 rounded-lg p-2.5">
                                <p className="text-[10px] text-orange-500 font-bold uppercase">Shelf Life</p>
                                <p className="text-sm font-semibold text-orange-800">{product.expiry}</p>
                            </div>
                        )}
                        <div className="bg-purple-50 rounded-lg p-2.5">
                            <p className="text-[10px] text-purple-500 font-bold uppercase">Category</p>
                            <p className="text-sm font-semibold text-purple-800 capitalize">{product.category.replace(/-/g, ' ')}</p>
                        </div>
                        <div className="bg-green-50 rounded-lg p-2.5">
                            <p className="text-[10px] text-green-500 font-bold uppercase">Pack Size</p>
                            <p className="text-sm font-semibold text-green-800">{product.unit}</p>
                        </div>
                    </div>

                    {/* Add to Cart */}
                    <div className="pt-2">
                        {qty === 0 ? (
                            <button onClick={handleAdd}
                                className="w-full bg-green-600 text-white py-3 rounded-xl font-bold text-base hover:bg-green-700 transition-all shadow-lg shadow-green-600/20">
                                Add to Basket · ₹{product.price}
                            </button>
                        ) : (
                            <div className="flex items-center justify-between bg-green-50 rounded-xl p-2">
                                <div className="flex items-center border-2 border-green-600 rounded-lg overflow-hidden">
                                    <button onClick={() => decrement(product.id)} className="px-4 py-2 text-green-600 font-bold hover:bg-green-100 text-lg">−</button>
                                    <span className="px-4 py-2 font-bold text-green-700 bg-white min-w-[40px] text-center text-lg">{qty}</span>
                                    <button onClick={() => increment(product.id)} className="px-4 py-2 text-green-600 font-bold hover:bg-green-100 text-lg">+</button>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm text-gray-500">Item Total</p>
                                    <p className="text-lg font-bold text-green-700">₹{product.price * qty}</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
