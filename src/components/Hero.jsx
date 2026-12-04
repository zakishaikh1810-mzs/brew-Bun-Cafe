import { heroImage } from "../data";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center bg-cover bg-center" style={{ backgroundImage: `url(${heroImage})` }}>
      <div className="absolute inset-0 bg-stone-900/65" />
      <div className="relative max-w-6xl mx-auto px-5 text-white pt-16">
        <h1 className="text-4xl sm:text-6xl font-bold max-w-2xl leading-tight">Freshly roasted coffee, made with care.</h1>
        <p className="mt-5 max-w-lg text-stone-200">Small-batch beans, fresh bakes and a quiet corner to enjoy them.</p>
        <div className="mt-8 flex gap-3">
          <a href="#menu" className="bg-amber-600 hover:bg-amber-700 px-6 py-3 rounded-full font-medium">View menu</a>
          <a href="#contact" className="border border-white/70 hover:bg-white hover:text-stone-900 px-6 py-3 rounded-full font-medium">Visit us</a>
        </div>
      </div>
    </section>
  );
}
