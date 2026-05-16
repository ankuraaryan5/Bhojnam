import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Order from "./pages/Order";
import About from "./pages/About";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function FloatingOrderButton() {
  const navigate = useNavigate();

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        delay: 0.5,
        type: "spring",
        stiffness: 120
      }}
      whileHover={{
        scale: 1.08
      }}
      whileTap={{
        scale: 0.95
      }}
      onClick={() => navigate("/order")}
      className="fixed bottom-6 left-6 z-50 group"
    >
      <div className="relative overflow-hidden bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 sm:px-8 py-4 rounded-full shadow-2xl flex items-center gap-4 transition-all duration-300">

        {/* Glow Effect */}
        <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition duration-300"></div>

        {/* Text */}
        <span className="relative z-10 font-semibold text-sm sm:text-base">
          Order Now
        </span>

        {/* Arrow */}
        <FaArrowRight className="relative z-10 text-sm group-hover:translate-x-1 transition-transform duration-300" />
      </div>
    </motion.button>
  );
}

function App() {
  return (
    <Router>

      <Navbar />

      {/* Floating Button */}
      <FloatingOrderButton />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/order" element={<Order />} />
        <Route path="/about" element={<About />} />
      </Routes>

      <Footer />

    </Router>
  );
}

export default App;