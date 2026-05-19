import React, { useState } from "react";

import Sidebar from "../components/Sidebar";

import AdminNavbar from "../components/AdminNavbar";

import {
  Card,
  Input,
  Row,
  Col,
  Select,
  Table,
  Tag,
  Space,
  Avatar,
  Progress,
  Button,
} from "antd";

import {
  SearchOutlined,
  ShoppingCartOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  CarOutlined,
  DeleteOutlined,
} from "@ant-design/icons";

import "../styles/orders.css";

const { Option } = Select;

function Orders() {
  const [searchText, setSearchText] = useState("");

  const [statusFilter, setStatusFilter] = useState("all");

  const [paymentFilter, setPaymentFilter] = useState("all");

  const [orders, setOrders] = useState([
    {
      key: "1",
      orderId: "#HP-9421",
      customer: "Arun Kumar",
      restaurant: "Spicy Hot Pot",
      items: 3,
      amount: "₹1,267",
      payment: "UPI",
      address: "Gandhi Nagar, Chennai",
      status: "Preparing",
    },

    {
      key: "2",
      orderId: "#HP-9420",
      customer: "Priya Sharma",
      restaurant: "Bella Pizza",
      items: 2,
      amount: "₹849",
      payment: "Card",
      address: "Anna Nagar, Chennai",
      status: "On Delivery",
    },

    {
      key: "3",
      orderId: "#HP-9419",
      customer: "Raj Patel",
      restaurant: "Green Bowl",
      items: 1,
      amount: "₹349",
      payment: "COD",
      address: "T Nagar, Chennai",
      status: "Delivered",
    },

    {
      key: "4",
      orderId: "#HP-9418",
      customer: "Meena Raj",
      restaurant: "Burger Town",
      items: 4,
      amount: "₹2,140",
      payment: "UPI",
      address: "Velachery, Chennai",
      status: "Cancelled",
    },
  ]);

  const handleDelete = (id) => {
    const filteredOrders = orders.filter((order) => order.key !== id);

    setOrders(filteredOrders);
  };

  const handleStatusChange = (id, value) => {
    const updatedOrders = orders.map((order) => {
      if (order.key === id) {
        return {
          ...order,
          status: value,
        };
      }

      return order;
    });

    setOrders(updatedOrders);
  };

  const filteredOrders = orders.filter((order) => {
    const searchMatch =
      order.customer.toLowerCase().includes(searchText.toLowerCase()) ||
      order.orderId.toLowerCase().includes(searchText.toLowerCase());

    const statusMatch = statusFilter === "all" || order.status === statusFilter;

    const paymentMatch =
      paymentFilter === "all" || order.payment === paymentFilter;

    return searchMatch && statusMatch && paymentMatch;
  });

  const preparingCount = orders.filter(
    (order) => order.status === "Preparing",
  ).length;

  const deliveryCount = orders.filter(
    (order) => order.status === "On Delivery",
  ).length;

  const deliveredCount = orders.filter(
    (order) => order.status === "Delivered",
  ).length;

  const cancelledCount = orders.filter(
    (order) => order.status === "Cancelled",
  ).length;

  const columns = [
    {
      title: "ORDER ID",
      dataIndex: "orderId",
      key: "orderId",

      render: (text) => <a href="/">{text}</a>,
    },

    {
      title: "CUSTOMER",
      dataIndex: "customer",
      key: "customer",

      render: (text) => (
        <Space>
          <Avatar
            style={{
              backgroundColor: "#ff5a1f",
            }}
          >
            {text[0]}
          </Avatar>

          {text}
        </Space>
      ),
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

      render: (amount) => (
        <span
          style={{
            color: "#1db954",
            fontWeight: "600",
          }}
        >
          {amount}
        </span>
      ),
    },

    {
      title: "PAYMENT",
      dataIndex: "payment",
      key: "payment",

      render: (payment) => (
        <Tag
          color={
            payment === "UPI"
              ? "blue"
              : payment === "Card"
                ? "purple"
                : "orange"
          }
        >
          {payment}
        </Tag>
      ),
    },

    {
      title: "ADDRESS",
      dataIndex: "address",
      key: "address",
    },

    {
      title: "STATUS",
      dataIndex: "status",
      key: "status",

      render: (status) => {
        let color = "";

        if (status === "Preparing") {
          color = "orange";
        } else if (status === "On Delivery") {
          color = "blue";
        } else if (status === "Delivered") {
          color = "green";
        } else {
          color = "red";
        }

        return <Tag color={color}>{status}</Tag>;
      },
    },

    {
      title: "UPDATE STATUS",
      key: "update",

      render: (_, record) => (
        <Select
          value={record.status}
          style={{
            width: "150px",
          }}
          onChange={(value) => handleStatusChange(record.key, value)}
        >
          <Option value="Preparing">Preparing</Option>

          <Option value="On Delivery">On Delivery</Option>

          <Option value="Delivered">Delivered</Option>

          <Option value="Cancelled">Cancelled</Option>
        </Select>
      ),
    },

    {
      title: "ACTION",

      render: (_, record) => (
        <Button
          danger
          icon={<DeleteOutlined />}
          onClick={() => handleDelete(record.key)}
        >
          Delete
        </Button>
      ),
    },
  ];

  return (
    <div className="orders-page">
      <Sidebar />

      <div className="orders-main">
        <AdminNavbar />

        <div className="orders-content">
          <div className="orders-header">
            <div>
              <p className="manage-text">MANAGE</p>

              <h1 className="orders-title">ALL ORDERS</h1>

              <p className="orders-subtitle">
                View, filter and update order statuses
              </p>
            </div>
          </div>

          <Row gutter={[20, 20]}>
            <Col span={6}>
              <Card className="status-card preparing-card">
                <Space>
                  <ShoppingCartOutlined />

                  <span>
                    Preparing:
                    {preparingCount}
                  </span>
                </Space>

                <Progress percent={60} showInfo={false} strokeColor="#fa8c16" />
              </Card>
            </Col>

            <Col span={6}>
              <Card className="status-card delivery-card">
                <Space>
                  <CarOutlined />

                  <span>
                    On Delivery:
                    {deliveryCount}
                  </span>
                </Space>

                <Progress percent={45} showInfo={false} strokeColor="#1677ff" />
              </Card>
            </Col>

            <Col span={6}>
              <Card className="status-card success-card">
                <Space>
                  <CheckCircleOutlined />

                  <span>
                    Delivered:
                    {deliveredCount}
                  </span>
                </Space>

                <Progress percent={90} showInfo={false} strokeColor="#52c41a" />
              </Card>
            </Col>

            <Col span={6}>
              <Card className="status-card cancel-card">
                <Space>
                  <CloseCircleOutlined />

                  <span>
                    Cancelled:
                    {cancelledCount}
                  </span>
                </Space>

                <Progress percent={15} showInfo={false} strokeColor="#ff4d4f" />
              </Card>
            </Col>
          </Row>

          <Card className="filter-card">
            <Row gutter={[16, 16]}>
              <Col span={10}>
                <Input
                  size="large"
                  placeholder="Search order ID, customer..."
                  prefix={<SearchOutlined />}
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                />
              </Col>

              <Col span={4}>
                <Select
                  size="large"
                  value={statusFilter}
                  style={{
                    width: "100%",
                  }}
                  onChange={(value) => setStatusFilter(value)}
                >
                  <Option value="all">All Status</Option>

                  <Option value="Preparing">Preparing</Option>

                  <Option value="On Delivery">On Delivery</Option>

                  <Option value="Delivered">Delivered</Option>

                  <Option value="Cancelled">Cancelled</Option>
                </Select>
              </Col>

              <Col span={4}>
                <Select
                  size="large"
                  value={paymentFilter}
                  style={{
                    width: "100%",
                  }}
                  onChange={(value) => setPaymentFilter(value)}
                >
                  <Option value="all">All Payment</Option>

                  <Option value="UPI">UPI</Option>

                  <Option value="Card">Card</Option>

                  <Option value="COD">COD</Option>
                </Select>
              </Col>
            </Row>
          </Card>

          <Card className="orders-table-card">
            <Table
              columns={columns}
              dataSource={filteredOrders}
              pagination={{
                pageSize: 5,
              }}
            />
          </Card>
        </div>
      </div>
    </div>
  );
}

export default Orders;
