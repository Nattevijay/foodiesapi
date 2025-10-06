import React, { useState } from "react";
import { Route, Routes } from "react-router-dom";
import AddFood from "./pages/AddFood/AddFood";
import ListFood from "./pages/ListFood/ListFood";
import Orders from "./pages/Orders/Orders";
import SideBar from "./components/SideBar/SideBar";
import MenuBar from "./components/MenuBar/MenuBar";
import { ToastContainer } from "react-toastify";

const App = () => {
  const [sidebarVisible, setSidebarVisible] = useState(true);

  const handleSidebar = () => {
    setSidebarVisible(!sidebarVisible);
  };

  return (
    <div className="d-flex" id="wrapper">
      {/* <!-- Sidebar--> */}
      <SideBar sidebarVisible={sidebarVisible} />
      {/* <!-- Page content wrapper--> */}
      <div id="page-content-wrapper">
        {/* <!-- Top navigation--> */}
        <MenuBar handleSidebar={handleSidebar} />
        <ToastContainer />
        {/* <!-- Page content--> */}
        <div className="container-fluid">
          <Routes>
            <Route path="/add" element={<AddFood />} />
            <Route path="/list" element={<ListFood />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/" element={<ListFood />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default App;
