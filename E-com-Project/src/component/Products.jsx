import { useEffect, useState } from "react";
import axios from "axios";
// import Loader from "./Loader";
import { useNavigate } from "react-router-dom";
function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const fetchProducts = async () => {
    setLoading(true);
    const response = await axios("https://fakestoreapi.com/products");

    setProducts(response.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="min-h-[80vh] bg-slate-50 flex flex-col items-center justify-center gap-4">
        <div className="relative flex items-center justify-center">
          <div className="w-12 h-12 rounded-full border-4 border-slate-200"></div>
          <div className="w-12 h-12 rounded-full border-4 border-blue-600 border-t-transparent animate-spin absolute"></div>
        </div>
        <p className="text-sm font-medium text-slate-500 tracking-wide animate-pulse">
          Loading products...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((item) => {
          return (
            <div
              key={item.id}
              onClick={() => navigate(`/products/${item.id}`)}
              className="group bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl 
              hover:cursor-pointer
              hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden"
            >
              {/* Product Image Box */}
              <div className="relative h-56 w-full bg-white p-6 flex items-center justify-center border-b border-slate-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 bg-slate-100 text-slate-600 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full">
                  {item.category}
                </span>
              </div>

              {/* Product Details */}
              <div className="p-5 flex flex-col flex-1 justify-between">
                <div>
                  <h1 className="text-base font-semibold text-slate-800 line-clamp-2 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h1>
                  {item.rating && (
                    <div className="flex items-center gap-1.5 mt-2">
                      <span className="bg-emerald-50 text-emerald-700 text-xs font-bold px-2 py-0.5 rounded-md">
                        ★ {item.rating.rate}
                      </span>
                      <span className="text-xs text-slate-400">
                        ({item.rating.count})
                      </span>
                    </div>
                  )}
                </div>

                {/* Price & Action */}
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400 block">Price</span>
                    <h2 className="text-xl font-bold text-slate-900">
                      ${item.price}
                    </h2>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block">Rating</span>
                    <h2 className="text-xl font-bold text-slate-900">
                      ⭐{item.rating.count}
                    </h2>
                  </div>
                  <button className="bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-sm font-medium px-4 py-2 rounded-xl transition-all cursor-pointer shadow-sm">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Products;
