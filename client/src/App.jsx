import React from "react";
import MenuBar from "./components/MenuBar/MenuBar";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home/Home";
import ExploreFood from "./pages/ExploreFood/ExploreFood";
import ContactUs from "./pages/ContactUs/ContactUs";
import FoodDetails from "./pages/FoodDetails/FoodDetails";
import { ToastContainer } from "react-toastify";
import Cart from "./pages/Cart/Cart";
import PlaceOrder from "./pages/PlaceOrder/PlaceOrder";
import Login from "./components/Login/Login";
import Register from "./components/Register/Register";
import MyOrders from "./pages/MyOrders/MyOrders";
import { useAppContext } from "./context/StoreContext";

const App = () => {
  const { token } = useAppContext();
  return (
    <div>
      <ToastContainer />
      <MenuBar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<ExploreFood />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/food/:id" element={<FoodDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/order" element={token ? <PlaceOrder /> : <Login />} />
        <Route path="/login" element={token ? <Home /> : <Login />} />
        <Route path="/register" element={token ? <Home /> : <Register />} />
        <Route path="/my-orders" element={token ? <MyOrders /> : <Login />} />
      </Routes>
    </div>
  );
};

export default App;
