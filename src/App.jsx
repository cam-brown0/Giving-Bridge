import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Header from "./components/Header";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Wishlists from "./pages/Wishlists";
import Checkout from "./pages/Checkout";
import ThankYou from "./pages/ThankYou";
import Settings from "./pages/Settings";

function App() {
  return (
    <BrowserRouter>
    <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/wishlists" element={<Wishlists />} />
      <Route path="/settings" element={<Settings />} />

      <Route
        path="/checkout"
        element={<Checkout />}
      />

      <Route
        path="/thank-you"
        element={<ThankYou />}
      />
      </Routes>
    </BrowserRouter>
  );
}

export default App;