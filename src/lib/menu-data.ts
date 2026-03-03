export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  type: 'veg' | 'nonveg';
}

export const menuItems: MenuItem[] = [
  // VEG ROLLS
  { id: 'v1', name: 'Aloo Cheese', price: 80, category: 'Veg Rolls', type: 'veg' },
  { id: 'v2', name: 'Aloo Tikki Roll', price: 70, category: 'Veg Rolls', type: 'veg' },
  { id: 'v3', name: 'Veggie Roll', price: 70, category: 'Veg Rolls', type: 'veg' },
  { id: 'v4', name: 'Paneer Roll', price: 100, category: 'Veg Rolls', type: 'veg' },
  { id: 'v5', name: 'Paneer Bhurji', price: 110, category: 'Veg Rolls', type: 'veg' },
  { id: 'v6', name: 'Paneer Butter', price: 120, category: 'Veg Rolls', type: 'veg' },
  { id: 'v7', name: 'Paneer Malai', price: 130, category: 'Veg Rolls', type: 'veg' },
  { id: 'v8', name: 'Chilli Paneer', price: 120, category: 'Veg Rolls', type: 'veg' },
  { id: 'v9', name: 'Peri-peri Paneer', price: 120, category: 'Veg Rolls', type: 'veg' },
  { id: 'v10', name: 'Kashmiri Paneer', price: 110, category: 'Veg Rolls', type: 'veg' },
  { id: 'v11', name: 'Lemon Paneer', price: 120, category: 'Veg Rolls', type: 'veg' },
  { id: 'v12', name: 'Cheese Paneer', price: 130, category: 'Veg Rolls', type: 'veg' },
  { id: 'v13', name: 'Tandoori Paneer', price: 130, category: 'Veg Rolls', type: 'veg' },
  { id: 'v14', name: 'Soya Chap', price: 100, category: 'Veg Rolls', type: 'veg' },
  { id: 'v15', name: 'Malai Chap Roll', price: 120, category: 'Veg Rolls', type: 'veg' },
  { id: 'v16', name: 'Lemon Chap Roll', price: 110, category: 'Veg Rolls', type: 'veg' },
  { id: 'v17', name: 'Afgani Chap Roll', price: 120, category: 'Veg Rolls', type: 'veg' },
  { id: 'v18', name: 'Cheese Corn Roll', price: 100, category: 'Veg Rolls', type: 'veg' },
  { id: 'v19', name: 'Pizza Roll', price: 120, category: 'Veg Rolls', type: 'veg' },
  { id: 'v20', name: 'Makhni Paneer Roll', price: 130, category: 'Veg Rolls', type: 'veg' },
  { id: 'v21', name: 'Achari Paneer Roll', price: 130, category: 'Veg Rolls', type: 'veg' },
  { id: 'v22', name: 'Garlic Paneer Roll', price: 120, category: 'Veg Rolls', type: 'veg' },
  { id: 'v23', name: 'Makhni Chap Roll', price: 120, category: 'Veg Rolls', type: 'veg' },

  // EGG ROLLS (Non-Veg)
  { id: 'nv1', name: 'Egg Roll', price: 70, category: 'Egg Rolls', type: 'nonveg' },
  { id: 'nv2', name: 'Triple Egg', price: 80, category: 'Egg Rolls', type: 'nonveg' },
  { id: 'nv3', name: 'Egg Aloo', price: 80, category: 'Egg Rolls', type: 'nonveg' },
  { id: 'nv4', name: 'Egg Veggie', price: 90, category: 'Egg Rolls', type: 'nonveg' },

  // EGG SPECIAL ROLLS (Non-Veg)
  { id: 'nv5', name: 'Egg Paneer', price: 120, category: 'Egg Special Rolls', type: 'nonveg' },
  { id: 'nv6', name: 'Egg Paneer Bhurji', price: 130, category: 'Egg Special Rolls', type: 'nonveg' },
  { id: 'nv7', name: 'Egg Paneer Butter', price: 140, category: 'Egg Special Rolls', type: 'nonveg' },
  { id: 'nv8', name: 'Egg Paneer Malai', price: 150, category: 'Egg Special Rolls', type: 'nonveg' },
  { id: 'nv9', name: 'Egg Chilli Paneer', price: 140, category: 'Egg Special Rolls', type: 'nonveg' },
  { id: 'nv10', name: 'Egg Peri-peri Paneer', price: 140, category: 'Egg Special Rolls', type: 'nonveg' },
  { id: 'nv11', name: 'Egg Kashmiri Paneer', price: 140, category: 'Egg Special Rolls', type: 'nonveg' },
  { id: 'nv12', name: 'Egg Lemon Paneer', price: 140, category: 'Egg Special Rolls', type: 'nonveg' },
  { id: 'nv13', name: 'Egg Cheese Paneer', price: 150, category: 'Egg Special Rolls', type: 'nonveg' },
  { id: 'nv14', name: 'Egg Tandoori Paneer', price: 150, category: 'Egg Special Rolls', type: 'nonveg' },
  { id: 'nv15', name: 'Egg Soya Chap', price: 120, category: 'Egg Special Rolls', type: 'nonveg' },
  { id: 'nv16', name: 'Egg Masala Chap', price: 130, category: 'Egg Special Rolls', type: 'nonveg' },
  { id: 'nv17', name: 'Egg Malai Chap', price: 140, category: 'Egg Special Rolls', type: 'nonveg' },
  { id: 'nv18', name: 'Egg Lemon Chap', price: 140, category: 'Egg Special Rolls', type: 'nonveg' },
  { id: 'nv19', name: 'Egg Garlic Chap', price: 140, category: 'Egg Special Rolls', type: 'nonveg' },
  { id: 'nv20', name: 'Egg Makhni Chap', price: 140, category: 'Egg Special Rolls', type: 'nonveg' },
  { id: 'nv21', name: 'Egg Achari Chap', price: 140, category: 'Egg Special Rolls', type: 'nonveg' },
  { id: 'nv22', name: 'Egg Makhni Paneer', price: 150, category: 'Egg Special Rolls', type: 'nonveg' },
  { id: 'nv23', name: 'Egg Achari Paneer', price: 150, category: 'Egg Special Rolls', type: 'nonveg' },
  { id: 'nv24', name: 'Egg Garlic Paneer', price: 150, category: 'Egg Special Rolls', type: 'nonveg' },

  // BURGERS (Veg)
  { id: 'b1', name: 'Aloo Tikki Burger', price: 50, category: 'Burgers', type: 'veg' },
  { id: 'b2', name: 'Veg Burger', price: 60, category: 'Burgers', type: 'veg' },
  { id: 'b3', name: 'Paneer Burger', price: 80, category: 'Burgers', type: 'veg' },
  { id: 'b4', name: 'Cheese Burger', price: 80, category: 'Burgers', type: 'veg' },
  { id: 'b5', name: 'Supreme Burger', price: 80, category: 'Burgers', type: 'veg' },

  // COLD COFFEE & MORE (Veg)
  { id: 'cc1', name: 'Creamy Cold Coffee', price: 100, category: 'Cold Coffee', type: 'veg' },
  { id: 'cc2', name: 'Hazelnut Cold Coffee', price: 110, category: 'Cold Coffee', type: 'veg' },
  { id: 'cc3', name: 'Caramel Coffee', price: 110, category: 'Cold Coffee', type: 'veg' },
  { id: 'cc4', name: 'Irish Cold Coffee', price: 110, category: 'Cold Coffee', type: 'veg' },
  { id: 'cc5', name: 'Butterscotch Coffee', price: 110, category: 'Cold Coffee', type: 'veg' },
  { id: 'cc6', name: 'Vanilla Cold Coffee', price: 110, category: 'Cold Coffee', type: 'veg' },
  { id: 'cc7', name: 'Blueberry Cold Coffee', price: 110, category: 'Cold Coffee', type: 'veg' },
  { id: 'cc8', name: 'Choco Chips Add-on', price: 10, category: 'Cold Coffee', type: 'veg' },

  // MOJITOS (Veg)
  { id: 'm1', name: 'Virgin Mojito', price: 80, category: 'Mojitos', type: 'veg' },
  { id: 'm2', name: 'Watermelon Mojito', price: 90, category: 'Mojitos', type: 'veg' },
  { id: 'm3', name: 'Green Apple Mojito', price: 90, category: 'Mojitos', type: 'veg' },
  { id: 'm4', name: 'Blueberry Mojito', price: 90, category: 'Mojitos', type: 'veg' },
  { id: 'm5', name: 'Pineapple Mojito', price: 90, category: 'Mojitos', type: 'veg' },
];

export const getCategories = (type: 'veg' | 'nonveg' | 'all'): string[] => {
  const items = type === 'all' ? menuItems : menuItems.filter(i => i.type === type);
  return [...new Set(items.map(i => i.category))];
};

export const getItemsByCategory = (category: string): MenuItem[] => {
  return menuItems.filter(i => i.category === category);
};
