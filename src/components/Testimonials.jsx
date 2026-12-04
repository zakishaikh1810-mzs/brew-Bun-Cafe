import { reviews } from "../data";

export default function Testimonials() {
  return (
    <section id="reviews" className="py-20 px-5">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-stone-900">What guests say</h2>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <div key={r.name} className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm">
              <p className="text-amber-500">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</p>
              <p className="mt-3 text-stone-600">{r.text}</p>
              <p className="mt-4 font-semibold text-stone-900">{r.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
