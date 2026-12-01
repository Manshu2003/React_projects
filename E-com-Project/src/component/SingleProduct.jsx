import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
// import { useNavigate } from "react-router-dom";

function SingleProduct() {
  const { id } = useParams();
  console.log(id);
  const [product, setProduct] = useState({});
  const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();

  const fetchProducts = async () => {
    setLoading(true);
    const response = await axios(`https://fakestoreapi.com/products/${id}`);

    setProduct(response.data);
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
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left: Product Image Box */}
          <div className="relative bg-white p-8 sm:p-12 flex items-center justify-center border-b md:border-b-0 md:border-r border-slate-100">
            <img
              src={product?.image}
              alt={product?.title}
              className="max-h-96 w-auto object-contain hover:scale-105 transition-transform duration-300"
            />
          </div>

          {/* Right: Product Details */}
          <div className="p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <span className="inline-block bg-blue-50 text-blue-600 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full">
                {product?.category}
              </span>

              <h1 className="mt-4 text-2xl sm:text-3xl font-bold text-slate-900 leading-snug">
                {product?.title}
              </h1>

              {product?.rating && (
                <div className="flex items-center gap-2 mt-3">
                  <span className="bg-emerald-50 text-emerald-700 text-sm font-bold px-2.5 py-0.5 rounded-lg">
                    ★ {product.rating.rate}
                  </span>
                  <span className="text-sm text-slate-400">
                    ({product.rating.count} customer reviews)
                  </span>
                </div>
              )}

              <div className="mt-6">
                <span className="text-xs text-slate-400 uppercase font-medium">
                  Price
                </span>
                <p className="text-3xl font-extrabold text-slate-900 mt-0.5">
                  ${product?.price}
                </p>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-100">
                <h3 className="text-sm font-semibold text-slate-800 uppercase tracking-wide">
                  Description
                </h3>
                <p className="mt-2 text-slate-600 text-sm sm:text-base leading-relaxed">
                  {product?.description}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
              <button className="flex-1 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-semibold py-3.5 px-6 rounded-xl transition-all cursor-pointer shadow-sm">
                Add to Cart
              </button>
              <button className="flex-1 bg-slate-900 hover:bg-slate-800 active:scale-95 text-white font-semibold py-3.5 px-6 rounded-xl transition-all cursor-pointer">
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SingleProduct;
