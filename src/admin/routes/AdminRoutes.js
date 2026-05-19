import React from "react";

import { Routes, Route } from "react-router-dom";

import Dashboard from "../pages/Dashboard";

import Orders from "../pages/Orders";

import Categories from "../pages/Categories";

import Restaurants from "../pages/Restaurants";

import Users from "../pages/Users";

function AdminRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />

      <Route path="/orders" element={<Orders />} />

      <Route path="/categories" element={<Categories />} />

      <Route path="/restaurants" element={<Restaurants />} />

      <Route path="/users" element={<Users />} />
    </Routes>
  );
}

export default AdminRoutes;
