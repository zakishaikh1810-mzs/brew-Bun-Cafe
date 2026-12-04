import { useState } from "react";
import { menuItems, categories } from "../data";
import MenuCard from "./MenuCard";

export default function Menu({ onAdd }) {
  const [active, setActive] = useState("All");
  const shown = active === "All" ? menuItems : menuItems.filter((i) => i.category === active);

  return (
    <section id="menu" className="py-20 px-5 bg-stone-100">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-stone-900">Our menu</h2>
        <div className="flex justify-center flex-wrap gap-2 mt-6">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`px-5 py-2 rounded-full text-sm border ${active === c ? "bg-amber-700 text-white border-amber-700" : "bg-white text-stone-700 border-stone-300 hover:border-amber-700"}`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {shown.map((item) => <MenuCard key={item.id} item={item} onAdd={onAdd} />)}
        </div>
      </div>
    </section>
  );
}
