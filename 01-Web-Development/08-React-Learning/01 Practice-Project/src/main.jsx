import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App.jsx';

const root = createRoot(document.getElementById("root"));


const products = [
  { id: 1, name: "Mechanical Gaming Keyboard", price: 3500, inStock: true, discount: 10, image: "/images/keyboard.jpg" },
  { id: 2, name: "Wireless Ergonomic Mouse", price: 2200, inStock: true, image: "/images/mouse.jpg"},
  { id: 3, name: "Wireless ANC Headphones", price: 1500, inStock: false, image: "/images/headphone.jpg" },
  { id: 4, name: "6-in-1 USB-C Hub Adapter", price: 1800, inStock: true, image: "/images/usb port.jpg" },
  { id: 5, name: "1080p Full HD Webcam", price: 4200, inStock: true, discount: 20, image: "/images/webcam.jpg" }
]

root.render(
  <StrictMode>
    <App products={products} />
  </StrictMode>
);