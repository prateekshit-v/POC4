import React from "react";
import NavBar from "./components/NavBar";
import "./App.css";
import "./styles/media.css";
import HomePage from "./pages/HomePage";
import Footer from "./components/Footer";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProductPage from "./pages/ProductPage";
import ProductDetail from "./components/ProductDetail";
import { CartProvider } from "../../backend/context/cart.context";
import CheckOutPage from "./pages/CheckOutPage";
import CartPage from "./pages/CartPage";
import Favourites from "./components/Favourites";

function App() {
  return (
    <CartProvider>
      <Router>
        <Main />
      </Router>
    </CartProvider>
  );
}
const Main = () => {
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <>
              {" "}
              <NavBar /> <HomePage />{" "}
            </>
          }
        />
        <Route
          path="/products"
          element={
            <>
              <NavBar />
              <ProductPage />
            </>
          }
        />
        <Route
          path="/products/:id"
          element={
            <>
              <NavBar />
              <ProductDetail />
            </>
          }
        />
        <Route path="/checkout" element={<CheckOutPage />} />
        <Route
          path="/cart"
          element={
            <>
              <NavBar />
              <CartPage />
            </>
          }
        />
        <Route
          path="/favourites"
          element={
            <>
              <NavBar />
              <Favourites />
            </>
          }
        />
      </Routes>
      <Footer />
    </>
  );
};
export default App;
