import React from "react";
import { Link } from "react-router-dom";
import { assets } from "../../assets/assets";

const SideBar = ({ sidebarVisible }) => {
  return (
    <div
      className={`border-end bg-white ${sidebarVisible ? "" : "d-none"}`}
      id="sidebar-wrapper"
    >
      <div className="sidebar-heading border-bottom bg-light">
        <img src={assets.box} width={32} height={32} alt="" />
      </div>
      <div className="list-group list-group-flush">
        <Link
          to={"/add"}
          className="list-group-item list-group-item-action list-group-item-light p-3"
        >
          <i className="bi bi-plus-circle me-2"></i> Add Food
        </Link>
        <Link
          to={"/list"}
          className="list-group-item list-group-item-action list-group-item-light p-3"
        >
          <i className="bi bi-list-ul me-2"></i> List Food
        </Link>
        <Link
          to={"/orders"}
          className="list-group-item list-group-item-action list-group-item-light p-3"
        >
          <i className="bi bi-cart me-2"></i> Orders
        </Link>
      </div>
    </div>
  );
};

export default SideBar;
