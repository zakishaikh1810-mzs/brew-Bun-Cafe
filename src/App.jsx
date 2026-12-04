import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Menu from "./components/Menu";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Cart from "./components/Cart";

export default function App() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const addToCart = (item) =>
    setCart((c) => {
      const found = c.find((i) => i.id === item.id);
      return found
        ? c.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i))
        : [...c, { ...item, qty: 1 }];
    });

  const changeQty = (id, delta) =>
    setCart((c) =>
      c.map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0)
    );

  const count = cart.reduce((n, i) => n + i.qty, 0);

  return (
    <div className="bg-stone-50 text-stone-800 font-sans">
      <Navbar count={count} onCartClick={() => setCartOpen(true)} />
      <Hero />
      <About />
      <Menu onAdd={addToCart} />
      <Testimonials />
      <Contact />
      <Footer />
      <Cart open={cartOpen} items={cart} onClose={() => setCartOpen(false)} onQty={changeQty} onClear={() => setCart([])} />
    </div>
  );
}
