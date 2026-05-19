import React from "react";

import { Card, Row, Col, Progress, Tag, Table } from "antd";

import {
  UserOutlined,
  ShoppingCartOutlined,
  DollarOutlined,
  ShopOutlined,
} from "@ant-design/icons";

import Sidebar from "../components/Sidebar";

import AdminNavbar from "../components/AdminNavbar";

import "../styles/dashboard.css";

function Dashboard() {
  const columns = [
    {
      title: "ORDER ID",
      dataIndex: "id",
      key: "id",
    },

    {
      title: "CUSTOMER",
      dataIndex: "customer",
      key: "customer",
    },

    {
      title: "RESTAURANT",
      dataIndex: "restaurant",
      key: "restaurant",
    },

    {
      title: "ITEMS",
      dataIndex: "items",
      key: "items",
    },

    {
      title: "AMOUNT",
      dataIndex: "amount",
      key: "amount",
    },

    {
      title: "STATUS",
      dataIndex: "status",
      key: "status",

      render: (status) => (
        <Tag
          color={
            status === "Delivered"
              ? "green"
              : status === "Preparing"
                ? "orange"
                : "blue"
          }
        >
          {status}
        </Tag>
      ),
    },
  ];

  const data = [
    {
      key: "1",
      id: "#HP-102",
      customer: "Arun Kumar",
      restaurant: "Pizza Hut",
      items: 3,
      amount: "₹540",
      status: "Delivered",
    },

    {
      key: "2",
      id: "#HP-103",
      customer: "Priya",
      restaurant: "KFC",
      items: 2,
      amount: "₹320",
      status: "Preparing",
    },

    {
      key: "3",
      id: "#HP-104",
      customer: "Raj",
      restaurant: "Dominos",
      items: 4,
      amount: "₹850",
      status: "On Delivery",
    },
  ];

  return (
    <div className="dashboard-container">
      <Sidebar />

      <div className="dashboard-main">
        <AdminNavbar />

        <div className="dashboard-content">
          <div className="dashboard-header">
            <div>
              <p className="overview-text">OVERVIEW</p>

              <h1 className="dashboard-title">ADMIN DASHBOARD</h1>

              <p className="dashboard-subtitle">Monitor platform performance</p>
            </div>
          </div>

          <Row gutter={20} className="stats-row">
            <Col span={6}>
              <Card className="dashboard-card blue-top">
                <UserOutlined className="dashboard-icon" />

                <h1>12,400</h1>

                <p>Total Users</p>

                <span>↑ 8.2% vs last week</span>
              </Card>
            </Col>

            <Col span={6}>
              <Card className="dashboard-card green-top">
                <ShoppingCartOutlined className="dashboard-icon" />

                <h1>4,921</h1>

                <p>Total Orders Today</p>

                <span>↑ 12.5% vs yesterday</span>
              </Card>
            </Col>

            <Col span={6}>
              <Card className="dashboard-card orange-top">
                <DollarOutlined className="dashboard-icon" />

                <h1>₹8.4L</h1>

                <p>Revenue This Week</p>

                <span>↑ 5.1% vs last week</span>
              </Card>
            </Col>

            <Col span={6}>
              <Card className="dashboard-card red-top">
                <ShopOutlined className="dashboard-icon" />

                <h1>512</h1>

                <p>Active Restaurants</p>

                <span>↑ 3 new this week</span>
              </Card>
            </Col>
          </Row>

          <Row gutter={20} className="chart-row">
            <Col span={12}>
              <Card title="Orders This Week">
                <div className="fake-chart">
                  <div style={{ height: "40%" }}></div>

                  <div style={{ height: "55%" }}></div>

                  <div style={{ height: "70%" }}></div>

                  <div style={{ height: "45%" }}></div>

                  <div style={{ height: "80%" }}></div>

                  <div style={{ height: "90%" }}></div>

                  <div style={{ height: "100%" }}></div>
                </div>
              </Card>
            </Col>

            <Col span={12}>
              <Card title="Revenue Breakdown">
                <div className="progress-section">
                  <p>Hot Pot</p>

                  <Progress percent={33} />

                  <p>Pizza</p>

                  <Progress percent={25} />

                  <p>Burgers</p>

                  <Progress percent={20} />

                  <p>Biryani</p>

                  <Progress percent={22} />
                </div>
              </Card>
            </Col>
          </Row>

          <div className="order-tags">
            <Tag color="orange">Preparing: 12</Tag>

            <Tag color="blue">On Delivery: 8</Tag>

            <Tag color="green">Delivered Today: 143</Tag>

            <Tag color="red">Cancelled: 4</Tag>

            <Tag color="purple">Active Restaurants: 86</Tag>
          </div>

          <Card className="dashboard-table-card">
            <div className="table-title">Recent Orders</div>

            <Table columns={columns} dataSource={data} pagination={false} />
          </Card>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
