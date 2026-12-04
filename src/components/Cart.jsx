export default function Cart({ open, items, onClose, onQty, onClear }) {
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <>
      {open && <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />}
      <aside className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white z-50 shadow-xl flex flex-col transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex justify-between items-center p-5 border-b">
          <h3 className="text-xl font-bold">Your cart</h3>
          <button onClick={onClose} className="text-2xl" aria-label="Close cart">✕</button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {items.length === 0 && <p className="text-stone-500">Your cart is empty.</p>}
          {items.map((i) => (
            <div key={i.id} className="flex gap-3 items-center">
              <img src={i.image} alt={i.name} className="w-16 h-16 rounded-lg object-cover bg-stone-200" />
              <div className="flex-1">
                <p className="font-medium">{i.name}</p>
                <p className="text-sm text-stone-500">₹{i.price}</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => onQty(i.id, -1)} className="w-7 h-7 rounded-full border">−</button>
                <span>{i.qty}</span>
                <button onClick={() => onQty(i.id, 1)} className="w-7 h-7 rounded-full border">+</button>
              </div>
            </div>
          ))}
        </div>

        <div className="p-5 border-t">
          <div className="flex justify-between font-bold text-lg">
            <span>Total</span><span>₹{total}</span>
          </div>
          <button disabled={!items.length} onClick={() => { alert("Order placed! Thank you."); onClear(); onClose(); }}
            className="mt-4 w-full bg-amber-700 hover:bg-amber-800 disabled:bg-stone-300 text-white py-3 rounded-full font-medium">
            Place order
          </button>
        </div>
      </aside>
    </>
  );
}
