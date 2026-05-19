import React from "react";

import { Menu } from "antd";

import {
  DashboardOutlined,
  AppstoreOutlined,
  ShoppingCartOutlined,
  ShopOutlined,
  UserOutlined,
} from "@ant-design/icons";

import { useNavigate } from "react-router-dom";

import "../styles/sidebar.css";

function Sidebar() {
  const navigate = useNavigate();

  return (
    <div className="sidebar-container">
      <div className="sidebar-logo-section">
        <div className="sidebar-logo-icon">🍲</div>

        <h2>HotPot</h2>
      </div>

      <div className="admin-badge">ADMIN PANEL</div>

      <Menu
        mode="inline"
        defaultSelectedKeys={["dashboard"]}
        className="sidebar-menu"
        items={[
          {
            key: "dashboard",

            icon: <DashboardOutlined />,

            label: "Dashboard",

            onClick: () => navigate("/admin"),
          },

          {
            key: "categories",

            icon: <AppstoreOutlined />,

            label: "Categories",

            onClick: () => navigate("/admin/categories"),
          },

          {
            key: "restaurants",

            icon: <ShopOutlined />,

            label: "Restaurants",

            onClick: () => navigate("/admin/restaurants"),
          },

          {
            key: "orders",

            icon: <ShoppingCartOutlined />,

            label: "Orders",

            onClick: () => navigate("/admin/orders"),
          },

          {
            key: "users",

            icon: <UserOutlined />,

            label: "Users",

            onClick: () => navigate("/admin/users"),
          },
        ]}
      />
    </div>
  );
}

export default Sidebar;
