import "./App.css";
import Category from "./components/Category";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import News from "./pages/News";
function App() {
  return (
    <>
      <Navbar />
      <Category />
      <News />
      <Footer />
    </>
  );
}

export default App;
