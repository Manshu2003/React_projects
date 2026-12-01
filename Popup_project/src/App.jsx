import "./App.css";
import { useState } from "react";
import Popup from "./Popup.jsx";
function App() {
  const [popup, setpopup] = useState(false);
  const [editpopup, seteditpopup] = useState(false);
  return (
    <>
      <button
        onClick={() => {
          setpopup(true);
        }}
        className="bg-blue-500 text-white px-4 py-2 rounded-lg flex items-center justify-center absolute top-0 left-0  mt-100 ml-110 hover:bg-blue-600 cursor-pointer hover:scale-110 transition-transform duration-300"
      >
        Delete {/* popup */}
      </button>
      <button
        onClick={() => {
          seteditpopup(true);
        }}
        className="bg-blue-500 text-white px-4 py-2 rounded-lg flex items-center justify-center absolute top-0 left-0  mt-100 ml-140  w-20 hover:bg-blue-600 cursor-pointer hover:scale-110 transition-transform duration-300"
      >
        Edit {/* popup */}
      </button>

      <Popup
        popup={popup}
        setpopup={setpopup}
        title={"Delete"}
        description={"Are you sure you want to delete this?"}
      />

      <Popup
        popup={editpopup}
        setpopup={seteditpopup}
        title={"Edit"}
        description={"Are you sure you want to edit this?"}
      />
    </>
  );
}

export default App;
