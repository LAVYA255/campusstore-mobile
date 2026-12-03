export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

const tile = (color: string, label: string) =>
  `https://placehold.co/300x300/${color}/FFFFFF/png?text=${encodeURIComponent(label)}`;

export const products: Product[] = [
  { id: 'p1', categoryId: 'stationery', name: 'Ruled Notebook A4, 200 pages', price: 89, quantity: 'Pack of 1', image: tile('2D6A4F', 'Notebook') },
  { id: 'p2', categoryId: 'stationery', name: 'Gel Pens, blue ink', price: 60, quantity: 'Pack of 5', image: tile('2D6A4F', 'Gel Pens') },
  { id: 'p3', categoryId: 'stationery', name: 'Highlighter Set, pastel colours', price: 120, quantity: 'Pack of 4', image: tile('2D6A4F', 'Highlighters') },
  { id: 'p4', categoryId: 'snacks', name: 'Roasted Peanut Chikki', price: 45, quantity: '200 g', image: tile('E76F51', 'Chikki') },
  { id: 'p5', categoryId: 'snacks', name: 'Instant Noodles, masala flavour', price: 70, quantity: 'Pack of 4', image: tile('E76F51', 'Noodles') },
  { id: 'p6', categoryId: 'snacks', name: 'Jaggery Oat Cookies', price: 55, quantity: '150 g', image: tile('E76F51', 'Cookies') },
  { id: 'p7', categoryId: 'study-gear', name: 'Foldable Laptop Stand', price: 649, quantity: '1 piece', image: tile('264653', 'Laptop Stand') },
  { id: 'p8', categoryId: 'study-gear', name: 'Wired Earphones with Mic', price: 299, quantity: '1 piece', image: tile('264653', 'Earphones') },
  { id: 'p9', categoryId: 'bottles', name: 'Steel Water Bottle', price: 349, quantity: '750 ml', image: tile('2A9D8F', 'Steel Bottle') },
  { id: 'p10', categoryId: 'bottles', name: 'Flip-top Sipper', price: 199, quantity: '600 ml', image: tile('2A9D8F', 'Sipper') },
  { id: 'p11', categoryId: 'room', name: 'Clip-on Desk Lamp', price: 449, quantity: '1 piece', image: tile('B5838D', 'Desk Lamp') },
  { id: 'p12', categoryId: 'room', name: 'Cotton Hanger Set', price: 99, quantity: 'Pack of 12', image: tile('B5838D', 'Hangers') },
];
