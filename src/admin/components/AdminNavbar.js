import React from "react";

import { Input, Badge, Avatar } from "antd";

import { SearchOutlined, BellOutlined } from "@ant-design/icons";

import "../styles/adminNavbar.css";

function AdminNavbar() {
  return (
    <div className="admin-navbar-container">
      <div className="admin-left-section">
        <h1 className="admin-title">HotPot</h1>
      </div>

      <div className="admin-middle-section">
        <Input
          size="large"
          className="admin-search"
          prefix={<SearchOutlined />}
          placeholder="Search dashboard..."
        />
      </div>

      <div className="admin-right-section">
        <Badge count={5}>
          <div className="admin-notification-icon">
            <BellOutlined />
          </div>
        </Badge>

        <Avatar className="admin-avatar">A</Avatar>
      </div>
    </div>
  );
}

export default AdminNavbar;
