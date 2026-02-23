export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  imageURL: string;
  unit: string;
  mrp?: number;
  offer?: string;
  description?: string;
  expiry?: string;
  brand?: string;
  weight?: string;
}

export const products: Product[] = [
  // ═══ 🍎 FRUITS ═══
  { id: 'f1', name: 'Fresh Bananas', price: 40, mrp: 50, category: 'fruits', unit: '1 dozen', offer: 'Best Seller', imageURL: 'https://images.pexels.com/photos/2316466/pexels-photo-2316466.jpeg?auto=compress&w=300' },
  { id: 'f2', name: 'Shimla Apple', price: 160, mrp: 200, category: 'fruits', unit: '1 kg', offer: '20% OFF', imageURL: 'https://images.pexels.com/photos/1510392/pexels-photo-1510392.jpeg?auto=compress&w=300' },
  { id: 'f3', name: 'Nagpur Orange', price: 80, mrp: 100, category: 'fruits', unit: '1 kg', imageURL: 'https://images.pexels.com/photos/2611810/pexels-photo-2611810.jpeg?auto=compress&w=300' },
  { id: 'f4', name: 'Alphonso Mango', price: 350, mrp: 450, category: 'fruits', unit: '1 kg', offer: 'Season Special', imageURL: 'https://images.pexels.com/photos/2294471/pexels-photo-2294471.jpeg?auto=compress&w=300' },
  { id: 'f5', name: 'Papaya', price: 45, mrp: 60, category: 'fruits', unit: '1 pc', imageURL: 'https://images.pexels.com/photos/5945569/pexels-photo-5945569.jpeg?auto=compress&w=300' },
  { id: 'f6', name: 'Watermelon', price: 35, mrp: 50, category: 'fruits', unit: '1 kg', offer: '30% OFF', imageURL: 'https://images.pexels.com/photos/1313267/pexels-photo-1313267.jpeg?auto=compress&w=300' },
  { id: 'f7', name: 'Pomegranate', price: 180, mrp: 220, category: 'fruits', unit: '1 kg', imageURL: 'https://images.pexels.com/photos/65256/pomegranate-open-cores-fruit-65256.jpeg?auto=compress&w=300' },
  { id: 'f8', name: 'Green Grapes', price: 75, mrp: 90, category: 'fruits', unit: '500 g', imageURL: 'https://images.pexels.com/photos/708777/pexels-photo-708777.jpeg?auto=compress&w=300' },
  { id: 'f9', name: 'Guava (Amrud)', price: 60, mrp: 80, category: 'fruits', unit: '1 kg', imageURL: 'https://images.pexels.com/photos/3586966/pexels-photo-3586966.jpeg?auto=compress&w=300' },
  { id: 'f10', name: 'Kiwi (Imported)', price: 120, mrp: 150, category: 'fruits', unit: '3 pcs', offer: 'Exotic', imageURL: 'https://images.pexels.com/photos/51312/kiwi-fruit-vitamins-healthy-eating-51312.jpeg?auto=compress&w=300' },
  { id: 'f11', name: 'Strawberries', price: 150, mrp: 180, category: 'fruits', unit: '200 g', imageURL: 'https://images.pexels.com/photos/46174/strawberries-berries-fruit-freshness-46174.jpeg?auto=compress&w=300' },
  { id: 'f12', name: 'Pineapple', price: 55, mrp: 70, category: 'fruits', unit: '1 pc', imageURL: 'https://images.pexels.com/photos/1071878/pexels-photo-1071878.jpeg?auto=compress&w=300' },
  { id: 'f13', name: 'Sweet Lime (Mosambi)', price: 70, mrp: 85, category: 'fruits', unit: '1 kg', imageURL: 'https://images.pexels.com/photos/1414110/pexels-photo-1414110.jpeg?auto=compress&w=300' },
  { id: 'f14', name: 'Coconut (Fresh)', price: 40, mrp: 50, category: 'fruits', unit: '1 pc', imageURL: 'https://images.pexels.com/photos/1652002/pexels-photo-1652002.jpeg?auto=compress&w=300' },
  { id: 'f15', name: 'Dragon Fruit', price: 120, mrp: 160, category: 'fruits', unit: '1 pc', offer: 'Exotic', imageURL: 'https://images.pexels.com/photos/2907428/pexels-photo-2907428.jpeg?auto=compress&w=300' },

  // ═══ 🥦 VEGETABLES ═══
  { id: 'v1', name: 'Onion', price: 35, mrp: 45, category: 'vegetables', unit: '1 kg', offer: 'Daily Need', imageURL: 'https://images.pexels.com/photos/4197444/pexels-photo-4197444.jpeg?auto=compress&w=300' },
  { id: 'v2', name: 'Tomato', price: 30, mrp: 40, category: 'vegetables', unit: '1 kg', imageURL: 'https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&w=300' },
  { id: 'v3', name: 'Potato (Aloo)', price: 28, mrp: 35, category: 'vegetables', unit: '1 kg', imageURL: 'https://images.pexels.com/photos/144248/potatoes-vegetables-erdfrucht-bio-144248.jpeg?auto=compress&w=300' },
  { id: 'v4', name: 'Green Capsicum', price: 40, mrp: 55, category: 'vegetables', unit: '500 g', imageURL: 'https://images.pexels.com/photos/128536/pexels-photo-128536.jpeg?auto=compress&w=300' },
  { id: 'v5', name: 'Carrot', price: 45, mrp: 60, category: 'vegetables', unit: '500 g', offer: 'Farm Fresh', imageURL: 'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&w=300' },
  { id: 'v6', name: 'Cauliflower (Gobi)', price: 30, mrp: 40, category: 'vegetables', unit: '1 pc', imageURL: 'https://images.pexels.com/photos/6316515/pexels-photo-6316515.jpeg?auto=compress&w=300' },
  { id: 'v7', name: 'Lady Finger (Bhindi)', price: 40, mrp: 50, category: 'vegetables', unit: '500 g', imageURL: 'https://images.pexels.com/photos/3738766/pexels-photo-3738766.jpeg?auto=compress&w=300' },
  { id: 'v8', name: 'Spinach (Palak)', price: 25, mrp: 30, category: 'vegetables', unit: '1 bunch', imageURL: 'https://images.pexels.com/photos/2325843/pexels-photo-2325843.jpeg?auto=compress&w=300' },
  { id: 'v9', name: 'Cucumber (Kheera)', price: 25, mrp: 35, category: 'vegetables', unit: '500 g', imageURL: 'https://images.pexels.com/photos/2329440/pexels-photo-2329440.jpeg?auto=compress&w=300' },
  { id: 'v10', name: 'Green Chilli', price: 20, mrp: 30, category: 'vegetables', unit: '200 g', imageURL: 'https://images.pexels.com/photos/3296398/pexels-photo-3296398.jpeg?auto=compress&w=300' },
  { id: 'v11', name: 'Ginger (Adrak)', price: 25, mrp: 35, category: 'vegetables', unit: '200 g', imageURL: 'https://images.pexels.com/photos/4022087/pexels-photo-4022087.jpeg?auto=compress&w=300' },
  { id: 'v12', name: 'Garlic (Lahsun)', price: 30, mrp: 40, category: 'vegetables', unit: '200 g', imageURL: 'https://images.pexels.com/photos/1392585/pexels-photo-1392585.jpeg?auto=compress&w=300' },
  { id: 'v13', name: 'Beetroot', price: 35, mrp: 45, category: 'vegetables', unit: '500 g', imageURL: 'https://images.pexels.com/photos/2325832/pexels-photo-2325832.jpeg?auto=compress&w=300' },
  { id: 'v14', name: 'Coriander Leaves', price: 10, mrp: 15, category: 'vegetables', unit: '1 bunch', offer: '₹10 Only', imageURL: 'https://images.pexels.com/photos/2518707/pexels-photo-2518707.jpeg?auto=compress&w=300' },
  { id: 'v15', name: 'Cabbage', price: 25, mrp: 35, category: 'vegetables', unit: '1 pc', imageURL: 'https://images.pexels.com/photos/2518893/pexels-photo-2518893.jpeg?auto=compress&w=300' },
  { id: 'v16', name: 'Mushroom (Button)', price: 55, mrp: 70, category: 'vegetables', unit: '200 g', imageURL: 'https://images.pexels.com/photos/36438/mushrooms-702406.jpeg?auto=compress&w=300' },
  { id: 'v17', name: 'Brinjal (Baingan)', price: 30, mrp: 40, category: 'vegetables', unit: '500 g', imageURL: 'https://images.pexels.com/photos/5505118/pexels-photo-5505118.jpeg?auto=compress&w=300' },
  { id: 'v18', name: 'Lemon (Nimbu)', price: 30, mrp: 40, category: 'vegetables', unit: '250 g', offer: 'Daily Essential', imageURL: 'https://images.pexels.com/photos/1414651/pexels-photo-1414651.jpeg?auto=compress&w=300' },
  { id: 'v19', name: 'Sweet Potato', price: 40, mrp: 50, category: 'vegetables', unit: '500 g', imageURL: 'https://images.pexels.com/photos/89247/pexels-photo-89247.jpeg?auto=compress&w=300' },
  { id: 'v20', name: 'Mint Leaves (Pudina)', price: 10, mrp: 15, category: 'vegetables', unit: '1 bunch', imageURL: 'https://images.pexels.com/photos/1337585/pexels-photo-1337585.jpeg?auto=compress&w=300' },
  { id: 'v21', name: 'Curry Leaves', price: 10, category: 'vegetables', unit: '1 bunch', imageURL: 'https://images.pexels.com/photos/5946081/pexels-photo-5946081.jpeg?auto=compress&w=300' },
  { id: 'v22', name: 'Sweet Corn', price: 30, mrp: 40, category: 'vegetables', unit: '2 pcs', imageURL: 'https://images.pexels.com/photos/547263/pexels-photo-547263.jpeg?auto=compress&w=300' },

  // ═══ 🥛 DAIRY, BREAD & EGGS ═══
  { id: 'd1', name: 'Amul Taaza Milk', price: 27, category: 'dairy', unit: '500 ml', offer: 'Daily Essential', imageURL: 'https://images.pexels.com/photos/248412/pexels-photo-248412.jpeg?auto=compress&w=300' },
  { id: 'd2', name: 'Amul Gold Full Cream Milk', price: 35, category: 'dairy', unit: '500 ml', imageURL: 'https://images.pexels.com/photos/1435706/pexels-photo-1435706.jpeg?auto=compress&w=300' },
  { id: 'd3', name: 'Fresh Curd (Dahi)', price: 40, mrp: 45, category: 'dairy', unit: '400 g', imageURL: 'https://images.pexels.com/photos/4397920/pexels-photo-4397920.jpeg?auto=compress&w=300' },
  { id: 'd4', name: 'Amul Butter', price: 56, category: 'dairy', unit: '100 g', offer: 'Best Seller', imageURL: 'https://images.pexels.com/photos/531334/pexels-photo-531334.jpeg?auto=compress&w=300' },
  { id: 'd5', name: 'Cheese Slices', price: 99, mrp: 110, category: 'dairy', unit: '10 pcs', imageURL: 'https://images.pexels.com/photos/821365/pexels-photo-821365.jpeg?auto=compress&w=300' },
  { id: 'd6', name: 'Paneer (Fresh)', price: 90, mrp: 100, category: 'dairy', unit: '200 g', imageURL: 'https://images.pexels.com/photos/4087611/pexels-photo-4087611.jpeg?auto=compress&w=300' },
  { id: 'd7', name: 'White Bread', price: 40, category: 'dairy', unit: '1 pack', imageURL: 'https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&w=300' },
  { id: 'd8', name: 'Farm Eggs (12 pcs)', price: 80, mrp: 96, category: 'dairy', unit: '12 pcs', offer: 'Protein Pack', imageURL: 'https://images.pexels.com/photos/162712/egg-white-food-protein-162712.jpeg?auto=compress&w=300' },
  { id: 'd9', name: 'Brown Bread', price: 45, category: 'dairy', unit: '1 pack', offer: 'Healthy', imageURL: 'https://images.pexels.com/photos/209206/pexels-photo-209206.jpeg?auto=compress&w=300' },
  { id: 'd10', name: 'Fresh Cream', price: 45, mrp: 55, category: 'dairy', unit: '200 ml', imageURL: 'https://images.pexels.com/photos/4110541/pexels-photo-4110541.jpeg?auto=compress&w=300' },
  { id: 'd11', name: 'Amul Lassi', price: 25, category: 'dairy', unit: '200 ml', imageURL: 'https://images.pexels.com/photos/3625372/pexels-photo-3625372.jpeg?auto=compress&w=300' },
  { id: 'd12', name: 'Cheese Block', price: 130, mrp: 150, category: 'dairy', unit: '200 g', imageURL: 'https://images.pexels.com/photos/773253/pexels-photo-773253.jpeg?auto=compress&w=300' },

  // ═══ 🍚 RICE, ATTA & DAL ═══
  { id: 'r1', name: 'Basmati Rice', price: 189, mrp: 220, category: 'rice-atta-dal', unit: '1 kg', offer: 'Best Seller', imageURL: 'https://images.pexels.com/photos/4110251/pexels-photo-4110251.jpeg?auto=compress&w=300' },
  { id: 'r2', name: 'Wheat Flour (Atta)', price: 245, mrp: 280, category: 'rice-atta-dal', unit: '5 kg', offer: '₹35 OFF', imageURL: 'https://images.pexels.com/photos/5765/flour-powder-wheat-jar.jpeg?auto=compress&w=300' },
  { id: 'r3', name: 'Toor Dal (Arhar)', price: 140, mrp: 165, category: 'rice-atta-dal', unit: '1 kg', imageURL: 'https://images.pexels.com/photos/4110476/pexels-photo-4110476.jpeg?auto=compress&w=300' },
  { id: 'r4', name: 'Moong Dal', price: 130, mrp: 155, category: 'rice-atta-dal', unit: '1 kg', imageURL: 'https://images.pexels.com/photos/7511774/pexels-photo-7511774.jpeg?auto=compress&w=300' },
  { id: 'r5', name: 'Chana Dal', price: 95, mrp: 110, category: 'rice-atta-dal', unit: '1 kg', imageURL: 'https://images.pexels.com/photos/4110453/pexels-photo-4110453.jpeg?auto=compress&w=300' },
  { id: 'r6', name: 'Masoor Dal (Red Lentil)', price: 110, mrp: 130, category: 'rice-atta-dal', unit: '1 kg', imageURL: 'https://images.pexels.com/photos/7511689/pexels-photo-7511689.jpeg?auto=compress&w=300' },
  { id: 'r7', name: 'Sona Masoori Rice', price: 75, mrp: 90, category: 'rice-atta-dal', unit: '1 kg', imageURL: 'https://images.pexels.com/photos/4110255/pexels-photo-4110255.jpeg?auto=compress&w=300' },
  { id: 'r8', name: 'Rajma (Kidney Beans)', price: 120, mrp: 145, category: 'rice-atta-dal', unit: '1 kg', imageURL: 'https://images.pexels.com/photos/4110456/pexels-photo-4110456.jpeg?auto=compress&w=300' },
  { id: 'r9', name: 'Poha (Flattened Rice)', price: 42, mrp: 50, category: 'rice-atta-dal', unit: '500 g', imageURL: 'https://images.pexels.com/photos/4110252/pexels-photo-4110252.jpeg?auto=compress&w=300' },
  { id: 'r10', name: 'Urad Dal', price: 125, mrp: 150, category: 'rice-atta-dal', unit: '1 kg', imageURL: 'https://images.pexels.com/photos/4110477/pexels-photo-4110477.jpeg?auto=compress&w=300' },
  { id: 'r11', name: 'Besan (Gram Flour)', price: 55, mrp: 65, category: 'rice-atta-dal', unit: '500 g', imageURL: 'https://images.pexels.com/photos/4110254/pexels-photo-4110254.jpeg?auto=compress&w=300' },
  { id: 'r12', name: 'Suji / Rava', price: 38, mrp: 45, category: 'rice-atta-dal', unit: '500 g', imageURL: 'https://images.pexels.com/photos/4110253/pexels-photo-4110253.jpeg?auto=compress&w=300' },

  // ═══ 🌶️ MASALA & SPICES — each with unique realistic image ═══
  { id: 'm1', name: 'MDH Chana Masala', price: 65, mrp: 78, category: 'masala-spices', unit: '100 g', imageURL: 'https://images.pexels.com/photos/2802527/pexels-photo-2802527.jpeg?auto=compress&w=300' },
  { id: 'm2', name: 'Everest Garam Masala', price: 80, mrp: 95, category: 'masala-spices', unit: '100 g', offer: 'Best Seller', imageURL: 'https://images.pexels.com/photos/2679501/pexels-photo-2679501.jpeg?auto=compress&w=300' },
  { id: 'm3', name: 'Turmeric Powder (Haldi)', price: 45, mrp: 55, category: 'masala-spices', unit: '200 g', imageURL: 'https://images.pexels.com/photos/4198370/pexels-photo-4198370.jpeg?auto=compress&w=300' },
  { id: 'm4', name: 'Red Chilli Powder', price: 55, mrp: 65, category: 'masala-spices', unit: '200 g', imageURL: 'https://images.pexels.com/photos/1340116/pexels-photo-1340116.jpeg?auto=compress&w=300' },
  { id: 'm5', name: 'Cumin Seeds (Jeera)', price: 70, mrp: 85, category: 'masala-spices', unit: '200 g', imageURL: 'https://images.pexels.com/photos/4198938/pexels-photo-4198938.jpeg?auto=compress&w=300' },
  { id: 'm6', name: 'Coriander Powder', price: 40, mrp: 50, category: 'masala-spices', unit: '200 g', imageURL: 'https://images.pexels.com/photos/6087010/pexels-photo-6087010.jpeg?auto=compress&w=300' },
  { id: 'm7', name: 'Kitchen King Masala', price: 85, mrp: 99, category: 'masala-spices', unit: '100 g', offer: 'Buy 2 Save ₹20', imageURL: 'https://images.pexels.com/photos/2679501/pexels-photo-2679501.jpeg?auto=compress&w=300' },
  { id: 'm8', name: 'Black Pepper (Kali Mirch)', price: 95, mrp: 120, category: 'masala-spices', unit: '100 g', imageURL: 'https://images.pexels.com/photos/4198939/pexels-photo-4198939.jpeg?auto=compress&w=300' },
  { id: 'm9', name: 'Mustard Seeds (Rai)', price: 30, mrp: 38, category: 'masala-spices', unit: '200 g', imageURL: 'https://images.pexels.com/photos/4198364/pexels-photo-4198364.jpeg?auto=compress&w=300' },
  { id: 'm10', name: 'Pav Bhaji Masala', price: 45, mrp: 55, category: 'masala-spices', unit: '100 g', imageURL: 'https://images.pexels.com/photos/674483/pexels-photo-674483.jpeg?auto=compress&w=300' },
  { id: 'm11', name: 'Biryani Masala', price: 75, mrp: 90, category: 'masala-spices', unit: '100 g', offer: 'Special', imageURL: 'https://images.pexels.com/photos/674483/pexels-photo-674483.jpeg?auto=compress&w=300' },
  { id: 'm12', name: 'Sambhar Masala', price: 50, mrp: 60, category: 'masala-spices', unit: '100 g', imageURL: 'https://images.pexels.com/photos/2802527/pexels-photo-2802527.jpeg?auto=compress&w=300' },

  // ═══ 🥜 DRY FRUITS ═══
  { id: 'n1', name: 'Almonds (Badam)', price: 220, mrp: 280, category: 'dry-fruits', unit: '200 g', offer: '21% OFF', imageURL: 'https://images.pexels.com/photos/1295572/pexels-photo-1295572.jpeg?auto=compress&w=300' },
  { id: 'n2', name: 'Cashew Nuts (Kaju)', price: 240, mrp: 310, category: 'dry-fruits', unit: '200 g', imageURL: 'https://images.pexels.com/photos/4198366/pexels-photo-4198366.jpeg?auto=compress&w=300' },
  { id: 'n3', name: 'Raisins (Kishmish)', price: 95, mrp: 120, category: 'dry-fruits', unit: '200 g', imageURL: 'https://images.pexels.com/photos/4198371/pexels-photo-4198371.jpeg?auto=compress&w=300' },
  { id: 'n4', name: 'Walnuts (Akhrot)', price: 280, mrp: 350, category: 'dry-fruits', unit: '200 g', offer: 'Premium', imageURL: 'https://images.pexels.com/photos/4033325/pexels-photo-4033325.jpeg?auto=compress&w=300' },
  { id: 'n5', name: 'Pistachios (Pista)', price: 300, mrp: 380, category: 'dry-fruits', unit: '200 g', imageURL: 'https://images.pexels.com/photos/4198375/pexels-photo-4198375.jpeg?auto=compress&w=300' },
  { id: 'n6', name: 'Dates (Khajoor)', price: 120, mrp: 150, category: 'dry-fruits', unit: '500 g', offer: 'Buy 2 Get 1', imageURL: 'https://images.pexels.com/photos/3872406/pexels-photo-3872406.jpeg?auto=compress&w=300' },
  { id: 'n7', name: 'Peanuts (Moongphali)', price: 45, mrp: 55, category: 'dry-fruits', unit: '500 g', imageURL: 'https://images.pexels.com/photos/4198368/pexels-photo-4198368.jpeg?auto=compress&w=300' },
  { id: 'n8', name: 'Anjeer (Dried Figs)', price: 190, mrp: 240, category: 'dry-fruits', unit: '200 g', imageURL: 'https://images.pexels.com/photos/4198383/pexels-photo-4198383.jpeg?auto=compress&w=300' },

  // ═══ 🫗 OIL & GHEE ═══
  { id: 'o1', name: 'Sunflower Oil', price: 155, mrp: 180, category: 'oil-ghee', unit: '1 L', imageURL: 'https://images.pexels.com/photos/725998/pexels-photo-725998.jpeg?auto=compress&w=300' },
  { id: 'o2', name: 'Saffola Gold Oil', price: 189, mrp: 210, category: 'oil-ghee', unit: '1 L', offer: 'Heart Healthy', imageURL: 'https://images.pexels.com/photos/1022385/pexels-photo-1022385.jpeg?auto=compress&w=300' },
  { id: 'o3', name: 'Pure Desi Ghee', price: 560, mrp: 620, category: 'oil-ghee', unit: '1 L', offer: 'Best Seller', imageURL: 'https://images.pexels.com/photos/4033326/pexels-photo-4033326.jpeg?auto=compress&w=300' },
  { id: 'o4', name: 'Mustard Oil', price: 175, mrp: 200, category: 'oil-ghee', unit: '1 L', imageURL: 'https://images.pexels.com/photos/33783/olive-oil-salad-dressing-cooking-olive.jpeg?auto=compress&w=300' },
  { id: 'o5', name: 'Coconut Oil', price: 110, mrp: 130, category: 'oil-ghee', unit: '500 ml', imageURL: 'https://images.pexels.com/photos/725998/pexels-photo-725998.jpeg?auto=compress&w=300' },
  { id: 'o6', name: 'Olive Oil (Extra Virgin)', price: 450, mrp: 550, category: 'oil-ghee', unit: '500 ml', offer: 'Imported', imageURL: 'https://images.pexels.com/photos/1022385/pexels-photo-1022385.jpeg?auto=compress&w=300' },

  // ═══ 🍪 SNACKS ═══
  { id: 's1', name: 'Potato Chips (Salted)', price: 20, category: 'snacks', unit: '52 g', imageURL: 'https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg?auto=compress&w=300' },
  { id: 's2', name: 'Kurkure Masala Munch', price: 20, category: 'snacks', unit: '80 g', offer: '₹5 OFF', imageURL: 'https://images.pexels.com/photos/2424744/pexels-photo-2424744.jpeg?auto=compress&w=300' },
  { id: 's3', name: 'Aloo Bhujia Namkeen', price: 80, mrp: 95, category: 'snacks', unit: '400 g', offer: 'Best Seller', imageURL: 'https://images.pexels.com/photos/1618898/pexels-photo-1618898.jpeg?auto=compress&w=300' },
  { id: 's4', name: 'Parle-G Biscuits', price: 10, category: 'snacks', unit: '80 g', offer: '₹10 Only', imageURL: 'https://images.pexels.com/photos/230325/pexels-photo-230325.jpeg?auto=compress&w=300' },
  { id: 's5', name: 'Butter Cookies', price: 30, category: 'snacks', unit: '120 g', imageURL: 'https://images.pexels.com/photos/890577/pexels-photo-890577.jpeg?auto=compress&w=300' },
  { id: 's6', name: 'Chocolate Cream Biscuits', price: 30, category: 'snacks', unit: '120 g', imageURL: 'https://images.pexels.com/photos/3992134/pexels-photo-3992134.jpeg?auto=compress&w=300' },
  { id: 's7', name: 'Instant Noodles (4 Pack)', price: 56, category: 'snacks', unit: '4 pcs', offer: 'Family Pack', imageURL: 'https://images.pexels.com/photos/2456435/pexels-photo-2456435.jpeg?auto=compress&w=300' },
  { id: 's8', name: 'Dark Fantasy Fills', price: 45, mrp: 50, category: 'snacks', unit: '150 g', imageURL: 'https://images.pexels.com/photos/3992134/pexels-photo-3992134.jpeg?auto=compress&w=300' },
  { id: 's9', name: 'Popcorn (Butter)', price: 30, mrp: 40, category: 'snacks', unit: '70 g', offer: 'Movie Night', imageURL: 'https://images.pexels.com/photos/33129/popcorn-movie-party-entertainment.jpeg?auto=compress&w=300' },
  { id: 's10', name: 'Marie Gold Biscuits', price: 30, category: 'snacks', unit: '250 g', imageURL: 'https://images.pexels.com/photos/230325/pexels-photo-230325.jpeg?auto=compress&w=300' },
  { id: 's11', name: 'Mixture Namkeen', price: 60, mrp: 70, category: 'snacks', unit: '200 g', imageURL: 'https://images.pexels.com/photos/1618898/pexels-photo-1618898.jpeg?auto=compress&w=300' },
  { id: 's12', name: 'Cream Rolls', price: 25, category: 'snacks', unit: '6 pcs', imageURL: 'https://images.pexels.com/photos/2135/food-france-morning-breakfast.jpeg?auto=compress&w=300' },

  // ═══ 🥤 BEVERAGES ═══
  { id: 'b1', name: 'Cola Drink', price: 40, category: 'beverages', unit: '750 ml', imageURL: 'https://images.pexels.com/photos/50593/coca-cola-cold-drink-soft-drink-coke-50593.jpeg?auto=compress&w=300' },
  { id: 'b2', name: 'Premium Tea Leaves', price: 180, mrp: 210, category: 'beverages', unit: '500 g', offer: '₹30 OFF', imageURL: 'https://images.pexels.com/photos/1417945/pexels-photo-1417945.jpeg?auto=compress&w=300' },
  { id: 'b3', name: 'Instant Coffee', price: 210, mrp: 250, category: 'beverages', unit: '100 g', offer: 'Best Seller', imageURL: 'https://images.pexels.com/photos/585753/pexels-photo-585753.jpeg?auto=compress&w=300' },
  { id: 'b4', name: 'Mineral Water', price: 20, category: 'beverages', unit: '1 L', imageURL: 'https://images.pexels.com/photos/327090/pexels-photo-327090.jpeg?auto=compress&w=300' },
  { id: 'b5', name: 'Mango Juice', price: 99, mrp: 120, category: 'beverages', unit: '1 L', imageURL: 'https://images.pexels.com/photos/2611917/pexels-photo-2611917.jpeg?auto=compress&w=300' },
  { id: 'b6', name: 'Mango Frooti', price: 15, category: 'beverages', unit: '200 ml', offer: '₹15 Only', imageURL: 'https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&w=300' },
  { id: 'b7', name: 'Chocolate Health Drink', price: 260, mrp: 300, category: 'beverages', unit: '500 g', imageURL: 'https://images.pexels.com/photos/3020919/pexels-photo-3020919.jpeg?auto=compress&w=300' },
  { id: 'b8', name: 'Lemon Soda', price: 38, category: 'beverages', unit: '750 ml', imageURL: 'https://images.pexels.com/photos/2983100/pexels-photo-2983100.jpeg?auto=compress&w=300' },
  { id: 'b9', name: 'Green Tea', price: 145, mrp: 170, category: 'beverages', unit: '25 bags', offer: 'Healthy', imageURL: 'https://images.pexels.com/photos/1493080/pexels-photo-1493080.jpeg?auto=compress&w=300' },
  { id: 'b10', name: 'Malted Health Drink', price: 230, mrp: 270, category: 'beverages', unit: '500 g', offer: '₹40 OFF', imageURL: 'https://images.pexels.com/photos/3020919/pexels-photo-3020919.jpeg?auto=compress&w=300' },
  { id: 'b11', name: 'Coconut Water', price: 35, category: 'beverages', unit: '200 ml', imageURL: 'https://images.pexels.com/photos/1652002/pexels-photo-1652002.jpeg?auto=compress&w=300' },
  { id: 'b12', name: 'Buttermilk (Chaas)', price: 20, category: 'beverages', unit: '200 ml', imageURL: 'https://images.pexels.com/photos/3625372/pexels-photo-3625372.jpeg?auto=compress&w=300' },

  // ═══ 🧹 CLEANING ═══
  { id: 'c1', name: 'Detergent Powder', price: 99, mrp: 115, category: 'cleaning', unit: '500 g', imageURL: 'https://images.pexels.com/photos/4239013/pexels-photo-4239013.jpeg?auto=compress&w=300' },
  { id: 'c2', name: 'Dish Wash Bar', price: 30, category: 'cleaning', unit: '200 g', imageURL: 'https://images.pexels.com/photos/4239014/pexels-photo-4239014.jpeg?auto=compress&w=300' },
  { id: 'c3', name: 'Toilet Cleaner', price: 89, mrp: 105, category: 'cleaning', unit: '500 ml', offer: '15% OFF', imageURL: 'https://images.pexels.com/photos/4239037/pexels-photo-4239037.jpeg?auto=compress&w=300' },
  { id: 'c4', name: 'Floor Cleaner (Citrus)', price: 120, mrp: 140, category: 'cleaning', unit: '500 ml', imageURL: 'https://images.pexels.com/photos/4239036/pexels-photo-4239036.jpeg?auto=compress&w=300' },
  { id: 'c5', name: 'Steel Scrub Pad', price: 35, category: 'cleaning', unit: '3 pcs', imageURL: 'https://images.pexels.com/photos/4239019/pexels-photo-4239019.jpeg?auto=compress&w=300' },
  { id: 'c6', name: 'Dishwash Liquid', price: 99, mrp: 120, category: 'cleaning', unit: '250 ml', offer: 'Combo Deal', imageURL: 'https://images.pexels.com/photos/4239015/pexels-photo-4239015.jpeg?auto=compress&w=300' },
  { id: 'c7', name: 'Room Freshener', price: 55, mrp: 65, category: 'cleaning', unit: '75 g', imageURL: 'https://images.pexels.com/photos/3270223/pexels-photo-3270223.jpeg?auto=compress&w=300' },
  { id: 'c8', name: 'Mosquito Repellent', price: 65, mrp: 78, category: 'cleaning', unit: '45 ml', imageURL: 'https://images.pexels.com/photos/4239038/pexels-photo-4239038.jpeg?auto=compress&w=300' },
  { id: 'c9', name: 'Glass Cleaner Spray', price: 85, mrp: 99, category: 'cleaning', unit: '500 ml', imageURL: 'https://images.pexels.com/photos/4239016/pexels-photo-4239016.jpeg?auto=compress&w=300' },
  { id: 'c10', name: 'Garbage Bags', price: 60, mrp: 75, category: 'cleaning', unit: '30 pcs', imageURL: 'https://images.pexels.com/photos/4239039/pexels-photo-4239039.jpeg?auto=compress&w=300' },

  // ═══ 🧴 PERSONAL CARE ═══
  { id: 'p1', name: 'Moisturizing Soap', price: 55, category: 'personal-care', unit: '100 g', imageURL: 'https://images.pexels.com/photos/3735218/pexels-photo-3735218.jpeg?auto=compress&w=300' },
  { id: 'p2', name: 'Anti-Dandruff Shampoo', price: 180, mrp: 210, category: 'personal-care', unit: '180 ml', imageURL: 'https://images.pexels.com/photos/3993398/pexels-photo-3993398.jpeg?auto=compress&w=300' },
  { id: 'p3', name: 'Mint Fresh Toothpaste', price: 95, mrp: 110, category: 'personal-care', unit: '150 g', offer: 'Best Seller', imageURL: 'https://images.pexels.com/photos/3737601/pexels-photo-3737601.jpeg?auto=compress&w=300' },
  { id: 'p4', name: 'Antibacterial Handwash', price: 99, mrp: 115, category: 'personal-care', unit: '200 ml', imageURL: 'https://images.pexels.com/photos/3987148/pexels-photo-3987148.jpeg?auto=compress&w=300' },
  { id: 'p5', name: 'Body Lotion', price: 199, mrp: 240, category: 'personal-care', unit: '200 ml', offer: '17% OFF', imageURL: 'https://images.pexels.com/photos/3018845/pexels-photo-3018845.jpeg?auto=compress&w=300' },
  { id: 'p6', name: 'Bathing Soap (4 Pack)', price: 120, mrp: 148, category: 'personal-care', unit: '4 pcs', offer: 'Save ₹28', imageURL: 'https://images.pexels.com/photos/3735149/pexels-photo-3735149.jpeg?auto=compress&w=300' },
  { id: 'p7', name: 'Razor (Pack of 5)', price: 50, category: 'personal-care', unit: '5 pcs', imageURL: 'https://images.pexels.com/photos/3737579/pexels-photo-3737579.jpeg?auto=compress&w=300' },
  { id: 'p8', name: 'Petroleum Jelly', price: 95, mrp: 110, category: 'personal-care', unit: '100 ml', imageURL: 'https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&w=300' },
  { id: 'p9', name: 'Sanitary Pads (XL)', price: 85, mrp: 99, category: 'personal-care', unit: '8 pcs', offer: '14% OFF', imageURL: 'https://images.pexels.com/photos/3737592/pexels-photo-3737592.jpeg?auto=compress&w=300' },
  { id: 'p10', name: 'Antiseptic Liquid', price: 120, mrp: 140, category: 'personal-care', unit: '200 ml', imageURL: 'https://images.pexels.com/photos/3987148/pexels-photo-3987148.jpeg?auto=compress&w=300' },
  { id: 'p11', name: 'Toothbrush (Medium)', price: 30, category: 'personal-care', unit: '1 pc', imageURL: 'https://images.pexels.com/photos/3737601/pexels-photo-3737601.jpeg?auto=compress&w=300' },
  { id: 'p12', name: 'Hair Oil', price: 80, mrp: 95, category: 'personal-care', unit: '200 ml', imageURL: 'https://images.pexels.com/photos/3993398/pexels-photo-3993398.jpeg?auto=compress&w=300' },
  { id: 'p13', name: 'Face Wash', price: 120, mrp: 145, category: 'personal-care', unit: '100 ml', offer: '17% OFF', imageURL: 'https://images.pexels.com/photos/3737579/pexels-photo-3737579.jpeg?auto=compress&w=300' },
  { id: 'p14', name: 'Sunscreen Lotion', price: 199, mrp: 250, category: 'personal-care', unit: '50 ml', offer: '20% OFF', imageURL: 'https://images.pexels.com/photos/3018845/pexels-photo-3018845.jpeg?auto=compress&w=300' },

  // ═══ 🍦 FROZEN ═══
  { id: 'i1', name: 'Vanilla Ice Cream Tub', price: 75, mrp: 90, category: 'ice-cream', unit: '500 ml', offer: '20% OFF', imageURL: 'https://images.pexels.com/photos/1352281/pexels-photo-1352281.jpeg?auto=compress&w=300' },
  { id: 'i2', name: 'Chocolate Cone', price: 40, category: 'ice-cream', unit: '1 pc', imageURL: 'https://images.pexels.com/photos/1739347/pexels-photo-1739347.jpeg?auto=compress&w=300' },
  { id: 'i3', name: 'Frozen Green Peas', price: 85, mrp: 100, category: 'ice-cream', unit: '500 g', imageURL: 'https://images.pexels.com/photos/255469/pexels-photo-255469.jpeg?auto=compress&w=300' },
  { id: 'i4', name: 'French Fries (Frozen)', price: 145, mrp: 170, category: 'ice-cream', unit: '450 g', offer: 'Party Pack', imageURL: 'https://images.pexels.com/photos/1893555/pexels-photo-1893555.jpeg?auto=compress&w=300' },
  { id: 'i5', name: 'Frozen Parathas', price: 90, mrp: 110, category: 'ice-cream', unit: '5 pcs', imageURL: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&w=300' },
  { id: 'i6', name: 'Chocobar Ice Cream', price: 30, category: 'ice-cream', unit: '1 pc', imageURL: 'https://images.pexels.com/photos/1352281/pexels-photo-1352281.jpeg?auto=compress&w=300' },

  // ═══ 🍳 INSTANT FOOD ═══
  { id: 'in1', name: 'Ready to Eat Rajma', price: 85, mrp: 99, category: 'instant-food', unit: '300 g', imageURL: 'https://images.pexels.com/photos/674574/pexels-photo-674574.jpeg?auto=compress&w=300' },
  { id: 'in2', name: 'Cup Noodles', price: 45, category: 'instant-food', unit: '70 g', imageURL: 'https://images.pexels.com/photos/2456435/pexels-photo-2456435.jpeg?auto=compress&w=300' },
  { id: 'in3', name: 'Tomato Soup Sachets', price: 45, mrp: 55, category: 'instant-food', unit: '4 pcs', imageURL: 'https://images.pexels.com/photos/539451/pexels-photo-539451.jpeg?auto=compress&w=300' },
  { id: 'in4', name: 'Masala Oats', price: 99, mrp: 120, category: 'instant-food', unit: '500 g', offer: 'Healthy', imageURL: 'https://images.pexels.com/photos/216951/pexels-photo-216951.jpeg?auto=compress&w=300' },
  { id: 'in5', name: 'Chocos Cereal', price: 130, mrp: 155, category: 'instant-food', unit: '385 g', imageURL: 'https://images.pexels.com/photos/135525/pexels-photo-135525.jpeg?auto=compress&w=300' },
  { id: 'in6', name: 'Noodles (6 Pack)', price: 78, mrp: 90, category: 'instant-food', unit: '6 pcs', offer: 'Value Pack', imageURL: 'https://images.pexels.com/photos/2456435/pexels-photo-2456435.jpeg?auto=compress&w=300' },
  { id: 'in7', name: 'Upma Ready Mix', price: 55, mrp: 65, category: 'instant-food', unit: '200 g', imageURL: 'https://images.pexels.com/photos/674574/pexels-photo-674574.jpeg?auto=compress&w=300' },
  { id: 'in8', name: 'Rolled Oats', price: 115, mrp: 140, category: 'instant-food', unit: '400 g', offer: '18% OFF', imageURL: 'https://images.pexels.com/photos/216951/pexels-photo-216951.jpeg?auto=compress&w=300' },

  // ═══ 🍫 CHOCOLATES ═══
  { id: 'ch1', name: 'Silk Chocolate Bar', price: 85, category: 'chocolates', unit: '60 g', offer: 'Best Seller', imageURL: 'https://images.pexels.com/photos/65882/chocolate-dark-coffee-confiserie-65882.jpeg?auto=compress&w=300' },
  { id: 'ch2', name: 'Caramel Chocolate', price: 20, category: 'chocolates', unit: '40 g', imageURL: 'https://images.pexels.com/photos/918327/pexels-photo-918327.jpeg?auto=compress&w=300' },
  { id: 'ch3', name: 'Wafer Chocolate Bar', price: 30, category: 'chocolates', unit: '37 g', imageURL: 'https://images.pexels.com/photos/3735146/pexels-photo-3735146.jpeg?auto=compress&w=300' },
  { id: 'ch4', name: 'Premium Chocolate Box', price: 499, mrp: 575, category: 'chocolates', unit: '16 pcs', offer: 'Gift Pack', imageURL: 'https://images.pexels.com/photos/4110008/pexels-photo-4110008.jpeg?auto=compress&w=300' },
  { id: 'ch5', name: 'Peanut Chocolate Bar', price: 40, category: 'chocolates', unit: '50 g', imageURL: 'https://images.pexels.com/photos/918327/pexels-photo-918327.jpeg?auto=compress&w=300' },
  { id: 'ch6', name: 'Celebration Gift Box', price: 250, mrp: 299, category: 'chocolates', unit: '1 box', offer: 'Gift Box', imageURL: 'https://images.pexels.com/photos/4110008/pexels-photo-4110008.jpeg?auto=compress&w=300' },
  { id: 'ch7', name: 'Rasgulla Tin', price: 120, mrp: 140, category: 'chocolates', unit: '1 kg', imageURL: 'https://images.pexels.com/photos/674574/pexels-photo-674574.jpeg?auto=compress&w=300' },
  { id: 'ch8', name: 'Chocolate Munch', price: 10, category: 'chocolates', unit: '23 g', offer: '₹10 Only', imageURL: 'https://images.pexels.com/photos/65882/chocolate-dark-coffee-confiserie-65882.jpeg?auto=compress&w=300' },

  // ═══ 🧻 KITCHEN ESSENTIALS ═══
  { id: 'k1', name: 'Sugar', price: 45, category: 'kitchen', unit: '1 kg', imageURL: 'https://images.pexels.com/photos/4198938/pexels-photo-4198938.jpeg?auto=compress&w=300' },
  { id: 'k2', name: 'Iodized Salt', price: 24, category: 'kitchen', unit: '1 kg', offer: 'Daily Need', imageURL: 'https://images.pexels.com/photos/6941025/pexels-photo-6941025.jpeg?auto=compress&w=300' },
  { id: 'k3', name: 'Tomato Ketchup', price: 105, mrp: 120, category: 'kitchen', unit: '500 g', imageURL: 'https://images.pexels.com/photos/5491025/pexels-photo-5491025.jpeg?auto=compress&w=300' },
  { id: 'k4', name: 'White Vinegar', price: 35, category: 'kitchen', unit: '500 ml', imageURL: 'https://images.pexels.com/photos/4198370/pexels-photo-4198370.jpeg?auto=compress&w=300' },
  { id: 'k5', name: 'Tamarind Paste', price: 40, mrp: 50, category: 'kitchen', unit: '200 g', imageURL: 'https://images.pexels.com/photos/4198383/pexels-photo-4198383.jpeg?auto=compress&w=300' },
  { id: 'k6', name: 'Aluminium Foil', price: 80, mrp: 95, category: 'kitchen', unit: '9 m', imageURL: 'https://images.pexels.com/photos/4239013/pexels-photo-4239013.jpeg?auto=compress&w=300' },
  { id: 'k7', name: 'Jaggery (Gur)', price: 65, mrp: 80, category: 'kitchen', unit: '500 g', offer: 'Natural', imageURL: 'https://images.pexels.com/photos/4198371/pexels-photo-4198371.jpeg?auto=compress&w=300' },
  { id: 'k8', name: 'Mango Pickle', price: 85, mrp: 99, category: 'kitchen', unit: '400 g', offer: 'Homestyle', imageURL: 'https://images.pexels.com/photos/5945755/pexels-photo-5945755.jpeg?auto=compress&w=300' },
  { id: 'k9', name: 'Papad', price: 50, mrp: 60, category: 'kitchen', unit: '200 g', imageURL: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&w=300' },
  { id: 'k10', name: 'Pure Honey', price: 175, mrp: 210, category: 'kitchen', unit: '250 g', offer: 'Pure & Natural', imageURL: 'https://images.pexels.com/photos/1872903/pexels-photo-1872903.jpeg?auto=compress&w=300' },
  { id: 'k11', name: 'Matchbox Pack', price: 15, category: 'kitchen', unit: '10 pcs', imageURL: 'https://images.pexels.com/photos/4239013/pexels-photo-4239013.jpeg?auto=compress&w=300' },
  { id: 'k12', name: 'Kitchen Tissue Roll', price: 30, category: 'kitchen', unit: '1 roll', imageURL: 'https://images.pexels.com/photos/4239040/pexels-photo-4239040.jpeg?auto=compress&w=300' },

  // ═══ 👶 BABY CARE ═══
  { id: 'bc1', name: 'Baby Diapers (S)', price: 399, mrp: 499, category: 'baby-care', unit: '22 pcs', offer: '20% OFF', imageURL: 'https://images.pexels.com/photos/3875090/pexels-photo-3875090.jpeg?auto=compress&w=300' },
  { id: 'bc2', name: 'Baby Soap (Gentle)', price: 55, category: 'baby-care', unit: '75 g', imageURL: 'https://images.pexels.com/photos/3735218/pexels-photo-3735218.jpeg?auto=compress&w=300' },
  { id: 'bc3', name: 'Baby Cereal Food', price: 260, mrp: 310, category: 'baby-care', unit: '300 g', imageURL: 'https://images.pexels.com/photos/3875090/pexels-photo-3875090.jpeg?auto=compress&w=300' },
  { id: 'bc4', name: 'Baby Oil', price: 120, mrp: 140, category: 'baby-care', unit: '200 ml', imageURL: 'https://images.pexels.com/photos/3018845/pexels-photo-3018845.jpeg?auto=compress&w=300' },
  { id: 'bc5', name: 'Baby Pants Diapers (L)', price: 649, mrp: 799, category: 'baby-care', unit: '32 pcs', offer: 'Super Saver', imageURL: 'https://images.pexels.com/photos/3875090/pexels-photo-3875090.jpeg?auto=compress&w=300' },
  { id: 'bc6', name: 'Baby Cream', price: 85, mrp: 99, category: 'baby-care', unit: '50 ml', imageURL: 'https://images.pexels.com/photos/3018845/pexels-photo-3018845.jpeg?auto=compress&w=300' },
];
