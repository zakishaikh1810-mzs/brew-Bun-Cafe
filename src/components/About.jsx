import { aboutImage } from "../data";

const stats = [["10+", "Years brewing"], ["25", "Menu items"], ["5k+", "Happy guests"]];

export default function About() {
  return (
    <section id="about" className="py-20 px-5">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <img src={aboutImage} alt="Inside the cafe" className="rounded-2xl shadow-lg w-full h-80 object-cover bg-stone-200" />
        <div>
          <h2 className="text-3xl font-bold text-stone-900">Our story</h2>
          <p className="mt-4 text-stone-600 leading-relaxed">
            We started as a tiny counter with one espresso machine. Today we source beans directly from farms,
            roast them in-house and bake every morning, so each cup and plate tastes fresh.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-4">
            {stats.map(([num, label]) => (
              <div key={label} className="bg-white border border-stone-200 rounded-xl p-4 text-center">
                <p className="text-2xl font-bold text-amber-700">{num}</p>
                <p className="text-xs text-stone-500 mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
