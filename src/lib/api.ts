import { Product, ProductSchema } from '../types/product';

// Example fetch from a public API; you may swap to a grocery-specific endpoint.
export async function fetchProducts(): Promise<Product[]> {
  const res = await fetch('https://fakestoreapi.com/products?limit=12');
  const data = await res.json();

  // transform fields to match ProductSchema expectations
  const products: Product[] = data.map((item: any) => {
    return {
      id: String(item.id),
      name: item.title,
      price: item.price,
      image: item.image,
      freshness: '',
    };
  });

  // validate
  return products.map((p) => ProductSchema.parse(p));
}
