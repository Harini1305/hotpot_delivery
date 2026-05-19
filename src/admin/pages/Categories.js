import React, { useState } from "react";

import Sidebar from "../components/Sidebar";

import AdminNavbar from "../components/AdminNavbar";

import { Button, Input, Row, Col, Select, Table, Tag, Modal } from "antd";

import "../styles/categories.css";

function Categories() {
  const [category, setCategory] = useState("");

  const [restaurant, setRestaurant] = useState("");

  const [timing, setTiming] = useState("");

  const [description, setDescription] = useState("");

  const [open, setOpen] = useState(false);
  const hotpot = "https://images.unsplash.com/photo-1547592180-85f173990554";

  const pizza = "https://images.unsplash.com/photo-1513104890138-7c749659a591";

  const burger = "https://images.unsplash.com/photo-1568901346375-23c9450c58cd";

  const dessert = "https://images.unsplash.com/photo-1551024601-bec78aea704b";

  const biriyani =
    "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a";

  const noodle = "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841";

  const [data, setData] = useState([
    {
      key: "1",
      icon: "🍲",
      category: "Hot Pot",
      restaurant: "Spicy Villa",
      timing: "10 AM - 11 PM",
      status: "Active",
    },

    {
      key: "2",
      icon: "🍕",
      category: "Pizza",
      restaurant: "Italian Hub",
      timing: "11 AM - 1 AM",
      status: "Active",
    },

    {
      key: "3",
      icon: "🍔",
      category: "Burger",
      restaurant: "Burger Town",
      timing: "9 AM - 10 PM",
      status: "Inactive",
    },
  ]);

  const deleteCategory = (id) => {
    const filteredData = data.filter((item) => item.key !== id);

    setData(filteredData);
  };

  const addCategory = () => {
    const newCategory = {
      key: Date.now().toString(),

      icon: "🍽️",

      category: category,

      restaurant: restaurant,

      timing: timing,

      status: "Active",
    };

    setData([...data, newCategory]);

    setCategory("");

    setRestaurant("");

    setTiming("");

    setDescription("");

    setOpen(false);
  };

  const columns = [
    {
      title: "ICON",
      dataIndex: "icon",
      key: "icon",
    },

    {
      title: "CATEGORY",
      dataIndex: "category",
      key: "category",
    },

    {
      title: "RESTAURANT",
      dataIndex: "restaurant",
      key: "restaurant",
    },

    {
      title: "TIMING",
      dataIndex: "timing",
      key: "timing",
    },

    {
      title: "STATUS",

      dataIndex: "status",

      render: (status) => (
        <Tag color={status === "Active" ? "green" : "red"}>{status}</Tag>
      ),
    },

    {
      title: "ACTION",

      render: (_, record) => (
        <Button danger size="small" onClick={() => deleteCategory(record.key)}>
          Delete
        </Button>
      ),
    },
  ];

  return (
    <div className="categories-page">
      <Sidebar />

      <div className="categories-main">
        <AdminNavbar />

        <div className="categories-content">
          <div className="categories-header">
            <div>
              <p className="manage-text">MANAGE</p>

              <h1 className="categories-title">CATEGORIES</h1>

              <p className="categories-subtitle">
                Menu categories per restaurant with availability time
              </p>
            </div>

            <Button
              type="primary"
              className="submit-btn"
              onClick={() => setOpen(true)}
            >
              + Add Category
            </Button>
          </div>

          <Modal
            open={open}
            onCancel={() => setOpen(false)}
            footer={null}
            centered
            width={500}
          >
            <h2 className="modal-title">Add Category</h2>

            <Input
              className="category-input"
              placeholder="Enter category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />

            <Input
              className="category-input"
              placeholder="Enter restaurant"
              value={restaurant}
              onChange={(e) => setRestaurant(e.target.value)}
            />

            <Input
              className="category-input"
              placeholder="Enter timing"
              value={timing}
              onChange={(e) => setTiming(e.target.value)}
            />

            <Input.TextArea
              rows={4}
              className="category-input"
              placeholder="Enter description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <Button type="primary" className="save-btn" onClick={addCategory}>
              Save Category
            </Button>
          </Modal>

          <h2 className="preview-heading">Category Preview</h2>

          <Row gutter={[16, 16]}>
            <Col span={8}>
              <div className="food-image-card">
                <img
                  src={hotpot}
                  alt="Hot Pot"
                  className="food-preview-image"
                />

                <div className="food-overlay">
                  <h3>Hot Pot</h3>

                  <p>spicy soup specials</p>
                </div>
              </div>
            </Col>

            <Col span={8}>
              <div className="food-image-card">
                <img src={pizza} alt="Pizza" className="food-preview-image" />

                <div className="food-overlay">
                  <h3>Pizza</h3>

                  <p>cheesy Italian specials</p>
                </div>
              </div>
            </Col>

            <Col span={8}>
              <div className="food-image-card">
                <img
                  src={biriyani}
                  alt="Biriyani"
                  className="food-preview-image"
                />

                <div className="food-overlay">
                  <h3>Biriyani</h3>

                  <p>tradition meets emotion</p>
                </div>
              </div>
            </Col>
          </Row>

          <Row gutter={[16, 16]}>
            <Col span={8}>
              <div className="food-image-card">
                <img src={burger} alt="Burger" className="food-preview-image" />

                <div className="food-overlay">
                  <h3>Burger</h3>

                  <p>grilled crispy delights</p>
                </div>
              </div>
            </Col>

            <Col span={8}>
              <div className="food-image-card">
                <img
                  src={dessert}
                  alt="Dessert"
                  className="food-preview-image"
                />

                <div className="food-overlay">
                  <h3>Dessert</h3>

                  <p>sweet treats & ice creams</p>
                </div>
              </div>
            </Col>

            <Col span={8}>
              <div className="food-image-card">
                <img
                  src={noodle}
                  alt="Noodles"
                  className="food-preview-image"
                />

                <div className="food-overlay">
                  <h3>Noodles</h3>

                  <p>asian noodle varieties</p>
                </div>
              </div>
            </Col>
          </Row>

          <div className="table-section">
            <h1 className="table-title">CATEGORY MANAGEMENT TABLE</h1>

            <Row gutter={[16, 16]} className="filter-row">
              <Col span={10}>
                <Input placeholder="Search category..." size="large" />
              </Col>

              <Col span={6}>
                <Select
                  size="large"
                  placeholder="Restaurant"
                  style={{
                    width: "100%",
                  }}
                >
                  <Select.Option value="hotpot">Hot Pot</Select.Option>

                  <Select.Option value="pizza">Pizza</Select.Option>
                </Select>
              </Col>

              <Col span={6}>
                <Select
                  size="large"
                  placeholder="Status"
                  style={{
                    width: "100%",
                  }}
                >
                  <Select.Option value="active">Active</Select.Option>

                  <Select.Option value="inactive">Inactive</Select.Option>
                </Select>
              </Col>
            </Row>

            <Table columns={columns} dataSource={data} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Categories;
