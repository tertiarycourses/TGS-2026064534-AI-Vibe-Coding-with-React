// The catalogue. In the reference course this comes from json-server over HTTP;
// here it is a plain array so the project has zero backend and zero network.
// The shape (id, name, price, image, category) is all any component needs.
export const products = [
  { id: 1, name: 'Filter Coffee Beans', price: 14.5, image: '☕', category: 'Kitchen' },
  { id: 2, name: 'Ceramic Mug', price: 9.0, image: '🍵', category: 'Kitchen' },
  { id: 3, name: 'Notebook, dotted', price: 6.75, image: '📓', category: 'Stationery' },
  { id: 4, name: 'Gel Pen, pack of 4', price: 4.25, image: '🖊️', category: 'Stationery' },
  { id: 5, name: 'Desk Plant', price: 18.0, image: '🪴', category: 'Home' },
  { id: 6, name: 'Scented Candle', price: 12.0, image: '🕯️', category: 'Home' },
  { id: 7, name: 'Wireless Earbuds', price: 59.9, image: '🎧', category: 'Tech' },
  { id: 8, name: 'USB-C Cable, 1m', price: 7.5, image: '🔌', category: 'Tech' },
]
