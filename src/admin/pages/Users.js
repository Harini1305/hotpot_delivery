import React, { useState } from "react";

import Sidebar from "../components/Sidebar";

import AdminNavbar from "../components/AdminNavbar";

import AdminTable from "../components/AdminTable";

import { Card, Row, Col, Avatar, Input, Select, Button, Statistic } from "antd";

import {
  UserOutlined,
  TeamOutlined,
  CheckCircleOutlined,
  StopOutlined,
} from "@ant-design/icons";

import "../styles/users.css";

function Users() {
  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [contact, setContact] = useState("");

  const [gender, setGender] = useState("");

  const [address, setAddress] = useState("");

  return (
    <div className="users-page-container">
      <Sidebar />

      <div className="users-main-content">
        <AdminNavbar />

        <div className="users-content-wrapper">
          <div className="users-header-section">
            <div>
              <h1 className="users-main-title">USERS MANAGEMENT</h1>

              <p className="users-subtitle">
                Manage platform users, status and activity
              </p>
            </div>

            <Button className="add-user-btn" type="primary" size="large">
              + Add User
            </Button>
          </div>

          <Row gutter={[20, 20]} className="users-stats-row">
            <Col span={6}>
              <Card className="users-stat-card">
                <Avatar
                  size={58}
                  icon={<TeamOutlined />}
                  className="stat-avatar"
                />

                <Statistic title="Total Users" value={1240} />
              </Card>
            </Col>

            <Col span={6}>
              <Card className="users-stat-card">
                <Avatar
                  size={58}
                  icon={<CheckCircleOutlined />}
                  className="stat-avatar"
                />

                <Statistic title="Active Users" value={1120} />
              </Card>
            </Col>

            <Col span={6}>
              <Card className="users-stat-card">
                <Avatar
                  size={58}
                  icon={<StopOutlined />}
                  className="stat-avatar"
                />

                <Statistic title="Blocked Users" value={120} />
              </Card>
            </Col>

            <Col span={6}>
              <Card className="users-stat-card">
                <Avatar
                  size={58}
                  icon={<UserOutlined />}
                  className="stat-avatar"
                />

                <Statistic title="New Users" value={84} />
              </Card>
            </Col>
          </Row>

          <Card className="users-form-card">
            <h2 className="form-title">ADD USER</h2>

            <Row gutter={[16, 16]}>
              <Col span={12}>
                <Input
                  size="large"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </Col>

              <Col span={12}>
                <Input
                  size="large"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </Col>

              <Col span={12}>
                <Input
                  size="large"
                  placeholder="Contact"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                />
              </Col>

              <Col span={12}>
                <Select
                  size="large"
                  placeholder="Gender"
                  style={{
                    width: "100%",
                  }}
                  value={gender || undefined}
                  onChange={(value) => setGender(value)}
                >
                  <Select.Option value="Male">Male</Select.Option>

                  <Select.Option value="Female">Female</Select.Option>
                </Select>
              </Col>

              <Col span={24}>
                <Input.TextArea
                  rows={4}
                  placeholder="Address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </Col>

              <Col span={24}>
                <Button type="primary" size="large" className="save-user-btn">
                  Save User
                </Button>
              </Col>
            </Row>
          </Card>

          <Card className="users-table-card">
            <div className="table-header">
              <h2>USERS TABLE</h2>
            </div>

            <AdminTable />
          </Card>
        </div>
      </div>
    </div>
  );
}

export default Users;
