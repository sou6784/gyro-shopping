export default function ShoppingApp() {
  const products = [
    {
      name: "Wireless Headphones",
      price: "$99",
      image:
        "https://images.unsplash.com/photo-1518444065439-e933c06ce9d?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Smart Watch",
      price: "$149",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Gaming Keyboard",
      price: "$79",
      image:
        "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-black text-white p-5 flex items-center justify-between shadow-lg">
        <h1 className="text-3xl font-bold">ShopZone</h1>

        <button className="bg-yellow-400 text-black px-4 py-2 rounded-xl font-semibold">
          Cart 🛒
        </button>
      </header>

      <section className="bg-gradient-to-r from-black to-gray-800 text-white text-center py-16">
        <h2 className="text-5xl font-bold mb-4">
          50% OFF SALE
        </h2>

        <p className="text-lg text-gray-300">
          Premium shopping app experience for mobile users.
        </p>
      </section>

      <main className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6 max-w-7xl mx-auto">
        {products.map((product, index) => (
          <div
            key={index}
            className="bg-white rounded-3xl overflow-hidden shadow-xl hover:scale-105 transition duration-300"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-64 object-cover"
            />

            <div className="p-5">
              <h3 className="text-2xl font-bold mb-2">
                {product.name}
              </h3>

              <p className="text-gray-500 mb-4">
                Best quality product.
              </p>

              <div className="flex items-center justify-between">
                <span className="text-xl font-semibold text-black">
                  {product.price}
                </span>

                <button className="bg-black text-white px-4 py-2 rounded-xl hover:bg-gray-800 transition">
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}
