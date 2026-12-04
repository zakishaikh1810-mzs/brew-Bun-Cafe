const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`;

export const menuItems = [
  { id: 1, name: "Cappuccino", category: "Coffee", price: 180, desc: "Espresso with steamed milk and thick foam.", image: img("photo-1495474472287-4d71bcdd2085") },
  { id: 2, name: "Caffe Latte", category: "Coffee", price: 200, desc: "Smooth espresso with silky milk and latte art.", image: img("photo-1541167760496-1628856ab772") },
  { id: 3, name: "Americano", category: "Coffee", price: 150, desc: "Bold espresso topped with hot water.", image: img("photo-1509042239860-f550ce710b93") },
  { id: 4, name: "Butter Croissant", category: "Bakery", price: 120, desc: "Flaky, golden and baked fresh every morning.", image: img("photo-1555507036-ab1f4038808a") },
  { id: 5, name: "Chocolate Cake", category: "Dessert", price: 220, desc: "Rich dark chocolate layered with ganache.", image: img("photo-1578985545062-69928b1d9587") },
  { id: 6, name: "Blueberry Muffin", category: "Bakery", price: 110, desc: "Soft muffin packed with juicy blueberries.", image: img("photo-1607958996333-41aef7caefaa") },
];

export const categories = ["All", "Coffee", "Bakery", "Dessert"];

export const reviews = [
  { name: "Aarti S.", text: "The best cappuccino in town. Cozy place to work for a few hours.", rating: 5 },
  { name: "Rohan P.", text: "Fresh croissants and friendly staff. My weekend morning spot.", rating: 5 },
  { name: "Neha K.", text: "Loved the chocolate cake. Calm, clean and beautifully designed.", rating: 4 },
];

export const heroImage = img("photo-1501339847302-ac426a4a7cbb");
export const aboutImage = img("photo-1554118811-1e0d58224f24");
