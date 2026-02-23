import React from 'react';
import { motion } from 'framer-motion';
import { useCartStore } from '../store/useCartStore';
import { products } from '../data/products';
import ProductDetailModal from './ProductDetailModal';

interface MagneticProductCardProps {
  id?: string;
  image?: string;
  name?: string;
  price?: number;
  mrp?: number;
  unit?: string;
  offer?: string;
  freshness?: string;
  onAdd?: (product: any) => void;
}

export default function MagneticProductCard({
  id, price = 0, mrp, image, name, unit, offer, onAdd,
}: MagneticProductCardProps) {
  const AddMotionDiv: any = motion.div;
  const addItem = useCartStore((s) => s.addItem);
  const items = useCartStore((s) => s.items);
  const increment = useCartStore((s) => s.increment);
  const decrement = useCartStore((s) => s.decrement);
  const [showDetail, setShowDetail] = React.useState(false);

  const cartItem = items.find((i) => i.id === String(id));
  const qty = cartItem?.quantity || 0;
  const discount = mrp && mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;
  const product = products.find((p) => p.id === String(id));

  const handleAdd = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    const prod = { id: String(id), name: name || '', price, image };
    addItem(prod);
    if (onAdd) onAdd(prod);
  };

  return (
    <>
      <AddMotionDiv
        className="relative rounded-xl bg-white shadow-sm overflow-hidden group hover:shadow-lg transition-all duration-300 border border-gray-100 cursor-pointer"
        whileHover={{ y: -2 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        onClick={() => setShowDetail(true)}
      >
        {discount > 0 && (
          <div className="absolute top-2 left-2 z-10 bg-green-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">{discount}% OFF</div>
        )}
        {offer && (
          <div className="absolute top-2 right-2 z-10 bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">{offer}</div>
        )}

        <div className="h-32 sm:h-36 w-full overflow-hidden relative bg-gray-50 flex items-center justify-center">
          <img src={image} alt={name} className="object-cover h-full w-full transform transition-transform duration-300 group-hover:scale-110" loading="lazy"
            onError={(e) => { (e.target as HTMLImageElement).src = `https://via.placeholder.com/400x300/f3f4f6/9ca3af?text=${encodeURIComponent(name || 'Product')}`; }} />
        </div>

        <div className="p-3">
          {product?.brand && <p className="text-[10px] text-green-600 font-semibold uppercase">{product.brand}</p>}
          <div className="text-gray-800 font-medium text-sm leading-tight line-clamp-2 min-h-[2.25rem]">{name}</div>
          {unit && <div className="text-[11px] text-gray-400 mt-0.5">{unit}{product?.weight && product.weight !== unit ? ` · ${product.weight}` : ''}</div>}
          {product?.expiry && <div className="text-[10px] text-orange-500 mt-0.5">🗓 {product.expiry}</div>}
          <div className="flex items-center justify-between mt-2">
            <div>
              <span className="text-base font-bold text-gray-900">₹{price}</span>
              {mrp && mrp > price && <span className="text-[11px] text-gray-400 line-through ml-1">₹{mrp}</span>}
            </div>
            {qty === 0 ? (
              <button onClick={handleAdd} className="px-3 py-1 rounded-lg text-xs font-bold border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white transition-all duration-200">ADD</button>
            ) : (
              <div className="flex items-center border-2 border-green-600 rounded-lg overflow-hidden" onClick={(e) => e.stopPropagation()}>
                <button onClick={(e) => { e.stopPropagation(); decrement(String(id)); }} className="px-2 py-1 text-green-600 hover:bg-green-50 text-sm font-bold">−</button>
                <span className="px-2 py-1 text-sm font-bold text-green-700 bg-green-50 min-w-[24px] text-center">{qty}</span>
                <button onClick={(e) => { e.stopPropagation(); increment(String(id)); }} className="px-2 py-1 text-green-600 hover:bg-green-50 text-sm font-bold">+</button>
              </div>
            )}
          </div>
        </div>
      </AddMotionDiv>

      {showDetail && product && (
        <ProductDetailModal product={product} onClose={() => setShowDetail(false)} />
      )}
    </>
  );
}
