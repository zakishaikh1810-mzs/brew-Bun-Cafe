export default function MenuCard({ item, onAdd }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-md transition">
      <img src={item.image} alt={item.name} className="h-48 w-full object-cover bg-stone-200" />
      <div className="p-5">
        <div className="flex justify-between items-start">
          <h3 className="font-semibold text-lg text-stone-900">{item.name}</h3>
          <span className="font-bold text-amber-700">₹{item.price}</span>
        </div>
        <p className="text-sm text-stone-500 mt-2">{item.desc}</p>
        <button onClick={() => onAdd(item)} className="mt-4 w-full bg-stone-900 hover:bg-amber-700 text-white py-2 rounded-full text-sm transition">
          Add to cart
        </button>
      </div>
    </div>
  );
}
