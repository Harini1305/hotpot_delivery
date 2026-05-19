import React, { useState } from "react";

import Sidebar from "../components/Sidebar";

import AdminNavbar from "../components/AdminNavbar";

import {
  Card,
  Input,
  Button,
  Row,
  Col,
  Table,
  Tag,
  Switch,
  Space,
  Avatar,
  Select,
} from "antd";

import { ShopOutlined, DeleteOutlined } from "@ant-design/icons";

import "../styles/restaurants.css";

function Restaurants() {
  const [restaurants, setRestaurants] = useState([
    {
      key: "1",
      name: "Pizza Palace",
      cuisine: "Italian",
      location: "Anna Nagar",
      rating: "4.6",
      status: true,
    },

    {
      key: "2",
      name: "Spicy Hot Pot",
      cuisine: "Chinese",
      location: "T Nagar",
      rating: "4.8",
      status: true,
    },

    {
      key: "3",
      name: "Burger Town",
      cuisine: "American",
      location: "Velachery",
      rating: "4.3",
      status: false,
    },
  ]);

  const [name, setName] = useState("");

  const [cuisine, setCuisine] = useState("");

  const [location, setLocation] = useState("");

  const [rating, setRating] = useState("");

  const [status, setStatus] = useState(true);

  const addRestaurant = () => {
    const newRestaurant = {
      key: Date.now().toString(),

      name: name,

      cuisine: cuisine,

      location: location,

      rating: rating,

      status: status,
    };

    setRestaurants([...restaurants, newRestaurant]);

    setName("");

    setCuisine("");

    setLocation("");

    setRating("");

    setStatus(true);
  };

  const deleteRestaurant = (id) => {
    const filtered = restaurants.filter((item) => item.key !== id);

    setRestaurants(filtered);
  };

  const columns = [
    {
      title: "RESTAURANT",
      dataIndex: "name",

      render: (text) => (
        <Space>
          <Avatar
            style={{
              background: "#ff6b00",
            }}
          >
            {text[0]}
          </Avatar>

          {text}
        </Space>
      ),
    },

    {
      title: "CUISINE",
      dataIndex: "cuisine",
    },

    {
      title: "LOCATION",
      dataIndex: "location",
    },

    {
      title: "RATING",
      dataIndex: "rating",

      render: (rating) => <Tag color="gold">⭐ {rating}</Tag>,
    },

    {
      title: "STATUS",
      dataIndex: "status",

      render: (status) => (
        <Tag color={status ? "green" : "red"}>{status ? "Open" : "Closed"}</Tag>
      ),
    },

    {
      title: "ACTION",

      render: (_, record) => (
        <Button
          danger
          icon={<DeleteOutlined />}
          onClick={() => deleteRestaurant(record.key)}
        >
          Delete
        </Button>
      ),
    },
  ];

  return (
    <div className="restaurant-page">
      <Sidebar />

      <div className="restaurant-main">
        <AdminNavbar />

        <div className="restaurant-content">
          <div className="restaurant-header">
            <div>
              <p className="manage-text">MANAGE</p>

              <h1 className="dashboard-title">RESTAURANTS</h1>

              <p className="dashboard-subtitle">
                Add and manage restaurant listings
              </p>
            </div>

            <Button type="primary" className="add-btn">
              + Add Restaurant
            </Button>
          </div>

          <Card className="restaurant-form-card">
            <div className="form-title">
              <ShopOutlined />
              Restaurant Form
            </div>

            <Row gutter={[16, 16]}>
              <Col span={12}>
                <Input
                  placeholder="Restaurant Name"
                  size="large"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </Col>

              <Col span={12}>
                <Select
                  size="large"
                  placeholder="Select Cuisine"
                  style={{
                    width: "100%",
                  }}
                  value={cuisine || undefined}
                  onChange={(value) => setCuisine(value)}
                >
                  <Select.Option value="Italian">Italian</Select.Option>

                  <Select.Option value="Chinese">Chinese</Select.Option>

                  <Select.Option value="American">American</Select.Option>

                  <Select.Option value="Indian">Indian</Select.Option>
                </Select>
              </Col>

              <Col span={12}>
                <Input
                  placeholder="Location"
                  size="large"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </Col>

              <Col span={12}>
                <Input
                  placeholder="Rating"
                  size="large"
                  value={rating}
                  onChange={(e) => setRating(e.target.value)}
                />
              </Col>

              <Col span={24}>
                <div className="switch-section">
                  <span>Restaurant Status</span>

                  <Switch
                    checked={status}
                    onChange={(checked) => setStatus(checked)}
                  />
                </div>
              </Col>

              <Col span={24}>
                <Button
                  type="primary"
                  size="large"
                  className="submit-btn"
                  onClick={addRestaurant}
                >
                  Save Restaurant
                </Button>
              </Col>
            </Row>
          </Card>

          <Card className="restaurant-table-card">
            <Table
              columns={columns}
              dataSource={restaurants}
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

export default Restaurants;
