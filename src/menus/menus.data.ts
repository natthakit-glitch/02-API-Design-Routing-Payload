export const MENU_CATEGORIES = ['rice', 'noodle', 'drink', 'dessert'] as const;
export type MenuCategory = (typeof MENU_CATEGORIES)[number];

export type Menu = {
  id: number;
  name: string;
  shop: string;
  category: MenuCategory;
  price: number;
  spicyLevel: number;
};

export const menus: Menu[] = [
  { id: 1, name: 'Chicken Basil Rice', shop: 'ครัวลุงชัย', category: 'rice', price: 55, spicyLevel: 3 },
  { id: 2, name: 'Fried Rice', shop: 'ครัวลุงชัย', category: 'rice', price: 50, spicyLevel: 1 },
  { id: 3, name: 'Pad Thai', shop: 'เส้นสุข', category: 'noodle', price: 60, spicyLevel: 2 },
  { id: 4, name: 'Boat Noodles', shop: 'เส้นสุข', category: 'noodle', price: 65, spicyLevel: 3 },
  { id: 5, name: 'Iced Thai Tea', shop: 'หวานเย็น', category: 'drink', price: 35, spicyLevel: 0 },
  { id: 6, name: 'Lime Soda', shop: 'หวานเย็น', category: 'drink', price: 30, spicyLevel: 0 },
  { id: 7, name: 'Mango Sticky Rice', shop: 'บ้านขนม', category: 'dessert', price: 70, spicyLevel: 0 },
  { id: 8, name: 'Coconut Ice Cream', shop: 'บ้านขนม', category: 'dessert', price: 45, spicyLevel: 0 },
  { id: 9, name: 'Green Curry Rice', shop: 'ครัวลุงชัย', category: 'rice', price: 65, spicyLevel: 4 },
  { id: 10, name: 'Tom Yum Noodles', shop: 'เส้นสุข', category: 'noodle', price: 75, spicyLevel: 5 },
];