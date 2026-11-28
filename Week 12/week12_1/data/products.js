// Product catalogue for the shopping cart. Plain data, no UI.
// Each product has a stable id (used as the React key), a name,
// a price in KRW and an image URL.
const PRODUCTS = [
  { id: 1, name: "Wireless Earbuds",       price: 89000,  image: "images/earbuds.svg" },
  { id: 2, name: "Mechanical Keyboard",    price: 129000, image: "images/keyboard.svg" },
  { id: 3, name: "USB-C Hub (7-in-1)",     price: 45000,  image: "images/hub.svg" },
  { id: 4, name: "Aluminium Laptop Stand", price: 39000,  image: "images/stand.svg" },
  { id: 5, name: "LED Desk Lamp",          price: 32000,  image: "images/lamp.svg" },
  { id: 6, name: "1080p Webcam",           price: 59000,  image: "images/webcam.svg" },
];

// Shop rules shared by the components
const MAX_QTY = 10;                  // per product
const FREE_SHIPPING_FROM = 100000;   // orders at or above this ship free
const SHIPPING_FEE = 3000;

// 89000 -> "89,000원"
function formatWon(amount) {
  return amount.toLocaleString("ko-KR") + "원";
}
