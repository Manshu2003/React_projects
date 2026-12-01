import { Link } from "react-router-dom";

function Home() {
  const featuredItems = [
    {
      id: 1,
      title: "Fjallraven Foldsack Backpack",
      price: "109.95",
      category: "Men's Clothing",
      image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
    },
    {
      id: 3,
      title: "Mens Cotton Jacket",
      price: "55.99",
      category: "Outerwear",
      image: "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_t.png",
    },
    {
      id: 5,
      title: "Dragon Station Chain Bracelet",
      price: "695.00",
      category: "Jewelery",
      image:
        "https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_t.png",
    },
    {
      id: 14,
      title: "Samsung 49-Inch Curved Gaming Monitor",
      price: "999.99",
      category: "Electronics",
      image: "https://fakestoreapi.com/img/81Zt42ioCgL._AC_SX679_t.png",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Dark Premium Hero Banner */}
      <section className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-400/20 text-blue-400 text-xs font-semibold uppercase tracking-widest px-3.5 py-1.5 rounded-full">
              New Season Drops
            </span>
            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Shop Smart. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                Live Better.
              </span>
            </h1>
            <p className="mt-5 text-slate-300 text-base sm:text-lg max-w-lg leading-relaxed">
              Discover top-rated electronics, everyday fashion, and premium
              accessories delivered straight to your doorstep.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/products"
                className="bg-blue-600 hover:bg-blue-500 active:scale-95 text-white font-semibold px-8 py-3.5 rounded-xl transition-all shadow-lg shadow-blue-600/30"
              >
                Explore Store →
              </Link>
              <Link
                to="/products/14"
                className="bg-white/10 hover:bg-white/15 border border-white/10 text-white font-semibold px-7 py-3.5 rounded-xl transition-all"
              >
                Featured Tech
              </Link>
            </div>
          </div>

          {/* Right Showcase Floating Card */}
          <div className="relative flex justify-center">
            <div className="w-full max-w-md bg-gradient-to-b from-slate-800 to-slate-800/60 border border-slate-700/80 rounded-3xl p-8 shadow-2xl">
              <div className="bg-white rounded-2xl p-6 flex items-center justify-center h-64">
                <img
                  src="https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png"
                  alt="Featured Backpack"
                  className="max-h-52 object-contain hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="mt-5 flex items-center justify-between">
                <div>
                  <span className="text-xs text-blue-400 font-semibold uppercase">
                    Bestseller
                  </span>
                  <h3 className="text-lg font-bold text-white">
                    Fjallraven Foldsack No. 1
                  </h3>
                </div>
                <Link
                  to="/products/1"
                  className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold px-4 py-2 rounded-xl transition-colors"
                >
                  $109.95
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust / Service Strip */}
      <section className="border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center sm:text-left">
          <div>
            <p className="font-bold text-slate-900 text-sm">Free Delivery</p>
            <p className="text-xs text-slate-500 mt-0.5">On orders over $50</p>
          </div>
          <div>
            <p className="font-bold text-slate-900 text-sm">30-Day Returns</p>
            <p className="text-xs text-slate-500 mt-0.5">
              Hassle-free exchange
            </p>
          </div>
          <div>
            <p className="font-bold text-slate-900 text-sm">Secure Payment</p>
            <p className="text-xs text-slate-500 mt-0.5">
              100% protected checkout
            </p>
          </div>
          <div>
            <p className="font-bold text-slate-900 text-sm">24/7 Support</p>
            <p className="text-xs text-slate-500 mt-0.5">Dedicated help desk</p>
          </div>
        </div>
      </section>

      {/* Trending Products Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Handpicked For You
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Trending Right Now
            </h2>
          </div>
          <Link
            to="/products"
            className="text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            View All Products →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredItems.map((item) => (
            <Link
              key={item.id}
              to={`/products/${item.id}`}
              className="group bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
            >
              <div className="h-52 p-6 bg-white flex items-center justify-center border-b border-slate-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    {item.category}
                  </span>
                  <h3 className="mt-1 font-bold text-slate-800 line-clamp-1 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-lg font-extrabold text-slate-900">
                    ${item.price}
                  </span>
                  <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-lg">
                    View Details
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
