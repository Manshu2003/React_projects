function Popup({ popup, setpopup, title, description }) {
  return (
    <div>
      {popup && (
        <div className=" absolute top-0 left-0 w-screen h-screen flex items-center justify-center  bg-red-500">
          <button
            onClick={() => {
              setpopup(false);
            }}
            className="absolute top-4 right-4 flex justify-center items-center bg-gray-200 w-10 h-10 rounded-full text-black font-bold text-lg hover:bg-gray-300 cursor-pointer hover:scale-110 transition-transform duration-300"
          >
            X
          </button>
          <div className="w-full h-full bg-gray-200 flex justify-center items-center flex-col max-w-100 max-h-60 rounded-2xl p-5">
            <h1 className="text-2xl font-bold mt-2 py-2">{title}</h1>
            <p className="text-lg">{description}</p>
            <div className="flex gap-10 mt-5  ">
              <button className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 cursor-pointer hover:scale-110 transition-transform duration-300">
                Yes
              </button>
              <button className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 cursor-pointer hover:scale-110 transition-transform duration-300">
                No
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Popup;
