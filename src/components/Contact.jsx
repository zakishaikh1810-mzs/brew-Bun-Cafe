import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  };

  const field = "w-full border border-stone-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-600";

  return (
    <section id="contact" className="py-20 px-5 bg-stone-100">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-3xl font-bold text-stone-900">Visit us</h2>
          <ul className="mt-6 space-y-3 text-stone-600">
            <li><b>Address:</b> 12 College Road, Nashik, Maharashtra</li>
            <li><b>Hours:</b> Mon–Sun, 8:00 AM – 10:00 PM</li>
            <li><b>Phone:</b> +91 98765 43210</li>
            <li><b>Email:</b> hello@brewandbean.com</li>
          </ul>
        </div>
        <form onSubmit={submit} className="bg-white rounded-2xl p-6 border border-stone-200 space-y-4">
          <input className={field} name="name" value={form.name} onChange={change} placeholder="Your name" required />
          <input className={field} type="email" name="email" value={form.email} onChange={change} placeholder="Email" required />
          <textarea className={field} rows="4" name="message" value={form.message} onChange={change} placeholder="Message" required />
          <button className="w-full bg-amber-700 hover:bg-amber-800 text-white py-2 rounded-full font-medium">Send message</button>
          {sent && <p className="text-green-700 text-sm">Thanks! We will get back to you soon.</p>}
        </form>
      </div>
    </section>
  );
}
