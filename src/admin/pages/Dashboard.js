import React, { useEffect, useState } from "react";

import { Card, Row, Col, Tag, Table, message } from "antd";

import {
  UserOutlined,
  ShoppingCartOutlined,
  DollarOutlined,
  ShopOutlined,
} from "@ant-design/icons";

import Sidebar from "../components/Sidebar";
import AdminNavbar from "../components/Adminnavbar";

import "../styles/Dashboard.css";

function Dashboard() {
  const [usersCount, setUsersCount] = useState(0);

  const [orders, setOrders] = useState([]);

  const [restaurantsCount, setRestaurantsCount] = useState(0);

  const [revenue, setRevenue] = useState(0);

  const [preparingCount, setPreparingCount] = useState(0);

  const [deliveryCount, setDeliveryCount] = useState(0);

  const [deliveredCount, setDeliveredCount] = useState(0);

  const [cancelledCount, setCancelledCount] = useState(0);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem("token");

      const usersResponse = await fetch(
        "http://localhost:8080/users/getallusers",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const usersData = await usersResponse.json();

      const usersArray = Array.isArray(usersData.data) ? usersData.data : [];

      setUsersCount(usersArray.length);

      const ordersResponse = await fetch("http://localhost:8080/order/all", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const ordersData = await ordersResponse.json();

      const ordersArray = Array.isArray(ordersData.data) ? ordersData.data : [];

      const formattedOrders = ordersArray.map((order) => ({
        key: order.orderId,

        id: `#HP-${order.orderId}`,

        customer: order.user?.name || "Unknown",

        restaurant: order.restaurant?.name || "Restaurant",

        items: order.orderItems?.length || 0,

        amount: `₹${order.totalAmount || 0}`,

        status: order.status || "Preparing",
      }));

      setOrders(formattedOrders);

      let totalRevenue = 0;

      ordersArray.forEach((order) => {
        totalRevenue += Number(order.totalAmount || 0);
      });

      setRevenue(totalRevenue);

      setPreparingCount(
        ordersArray.filter(
          (o) => o.status === "Preparing" || o.status === "PREPARING",
        ).length,
      );

      setDeliveryCount(
        ordersArray.filter(
          (o) => o.status === "On Delivery" || o.status === "ON DELIVERY",
        ).length,
      );

      setDeliveredCount(
        ordersArray.filter(
          (o) => o.status === "Delivered" || o.status === "DELIVERED",
        ).length,
      );

      setCancelledCount(
        ordersArray.filter(
          (o) => o.status === "Cancelled" || o.status === "CANCELLED",
        ).length,
      );

      const restaurantResponse = await fetch(
        "http://localhost:8080/restaurant/all",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const restaurantData = await restaurantResponse.json();

      const restaurantArray = Array.isArray(restaurantData.data)
        ? restaurantData.data
        : [];

      setRestaurantsCount(restaurantArray.length);
    } catch (error) {
      console.log(error);

      message.error("Failed To Load Dashboard");
    }
  };

  const columns = [
    {
      title: "ORDER ID",
      dataIndex: "id",
    },

    {
      title: "CUSTOMER",
      dataIndex: "customer",
    },

    {
      title: "RESTAURANT",
      dataIndex: "restaurant",
    },

    {
      title: "ITEMS",
      dataIndex: "items",
    },

    {
      title: "AMOUNT",
      dataIndex: "amount",
    },

    {
      title: "STATUS",
      dataIndex: "status",

      render: (status) => (
        <Tag
          color={
            status === "Delivered"
              ? "green"
              : status === "Preparing"
                ? "orange"
                : status === "On Delivery"
                  ? "blue"
                  : "red"
          }
        >
          {status}
        </Tag>
      ),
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
            </div>
          </div>

          <Row gutter={20} className="stats-row">
            <Col span={6}>
              <Card className="dashboard-card blue-top">
                <UserOutlined className="dashboard-icon" />

                <h1>{usersCount}</h1>

                <p>Total Users</p>
              </Card>
            </Col>

            <Col span={6}>
              <Card className="dashboard-card green-top">
                <ShoppingCartOutlined className="dashboard-icon" />

                <h1>{orders.length}</h1>

                <p>Total Orders</p>
              </Card>
            </Col>

            <Col span={6}>
              <Card className="dashboard-card orange-top">
                <DollarOutlined className="dashboard-icon" />

                <h1>₹{revenue.toFixed(2)}</h1>

                <p>Total Revenue</p>
              </Card>
            </Col>

            <Col span={6}>
              <Card className="dashboard-card red-top">
                <ShopOutlined className="dashboard-icon" />

                <h1>{restaurantsCount}</h1>

                <p>Restaurants</p>
              </Card>
            </Col>
          </Row>

          <div className="order-tags">
            <Tag color="orange">Preparing: {preparingCount}</Tag>

            <Tag color="blue">On Delivery: {deliveryCount}</Tag>

            <Tag color="green">Delivered: {deliveredCount}</Tag>

            <Tag color="red">Cancelled: {cancelledCount}</Tag>
          </div>

          <Row gutter={20} style={{ marginBottom: "25px" }}>
            <Col span={8}>
              <Card
                style={{
                  borderRadius: "20px",
                  border: "none",
                  overflow: "hidden",
                  boxShadow: "0 4px 14px rgba(0,0,0,0.08)",
                }}
                bodyStyle={{
                  padding: 0,
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1513104890138-7c749659a591"
                  alt="Pizza"
                  style={{
                    width: "100%",
                    height: "180px",
                    objectFit: "cover",
                  }}
                />

                <div style={{ padding: "20px" }}>
                  <h2 style={{ marginBottom: "8px" }}>Pizza Hut</h2>

                  <p style={{ color: "#777" }}>9 Orders This Week</p>

                  <Tag color="orange">₹4500 Revenue</Tag>
                </div>
              </Card>
            </Col>

            <Col span={8}>
              <Card
                style={{
                  borderRadius: "20px",
                  border: "none",
                  overflow: "hidden",
                  boxShadow: "0 4px 14px rgba(0,0,0,0.08)",
                }}
                bodyStyle={{
                  padding: 0,
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
                  alt="Burger"
                  style={{
                    width: "100%",
                    height: "180px",
                    objectFit: "cover",
                  }}
                />

                <div style={{ padding: "20px" }}>
                  <h2 style={{ marginBottom: "8px" }}>Burger King</h2>

                  <p style={{ color: "#777" }}>5 Orders This Week</p>

                  <Tag color="orange">₹1000 Revenue</Tag>
                </div>
              </Card>
            </Col>

            <Col span={8}>
              <Card
                style={{
                  borderRadius: "20px",
                  border: "none",
                  overflow: "hidden",
                  boxShadow: "0 4px 14px rgba(0,0,0,0.08)",
                }}
                bodyStyle={{
                  padding: 0,
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5"
                  alt="Restaurant"
                  style={{
                    width: "100%",
                    height: "180px",
                    objectFit: "cover",
                  }}
                />

                <div style={{ padding: "20px" }}>
                  <h2 style={{ marginBottom: "8px" }}>Spice Garden</h2>

                  <p style={{ color: "#777" }}>6 Orders This Week</p>

                  <Tag color="orange">₹2800 Revenue</Tag>
                </div>
              </Card>
            </Col>
          </Row>

          <Card className="dashboard-table-card">
            <div className="table-title">Recent Orders</div>

            <Table columns={columns} dataSource={orders} pagination={false} />
          </Card>
        </div>
      </div>
    </div>
  );
}
export default Dashboard;
