import "./App.css";
import Data from "./Data";

function App() {
  return (
    <>
      <div className="p-6 w-full flex flex-col gap-5 bg-gray-100">
        {Data.map(function (phoneDetails, index) {
          return (
            <div key={index} className="flex bg-white p-4 rounded-lg shadow-md">
              {/* image */}
              <div className="w-1/4 flex items-center justify-center">
                <img src={phoneDetails.image} alt={phoneDetails.title} />
              </div>
              {/* details */}
              <div className="flex-1 left-4 flex flex-col gap-2 p-4">
                <h1 className="text-xl font-bold">{phoneDetails.title}</h1>
                <p className="text-gray-500">
                  {phoneDetails.rating} | {phoneDetails.reviews}{" "}
                </p>
                <ul className="my-3 ">
                  {phoneDetails.details.map((item) => (
                    <li key={item} className="list-disc ml-6">
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="text-blue-500 font-bold ">
                  {phoneDetails.offers.exchangeOffer}
                </p>
                <p className="text-green-500 font-bold">
                  {phoneDetails.offers.bankOffer}
                </p>
              </div>

              {/* pricing  */}
              <div>
                <p className="text-green-500 font-bold ">
                  {phoneDetails.price}
                </p>
                <p className="text-gray-500 line-through">
                  {phoneDetails.originalPrice}
                </p>
                <p className="text-red-500 font-bold">
                  {phoneDetails.discount}
                </p>
                <button className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors duration-300 mt-50">
                  Add to Cart
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default App;
