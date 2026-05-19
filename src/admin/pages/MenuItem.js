import React, { useState, useEffect } from "react";

import Sidebar from "../components/Sidebar";
import Adminnavbar from "../components/Adminnavbar";

import {
  Card,
  Row,
  Col,
  Input,
  Select,
  Button,
  Table,
  Tag,
  Switch,
  Radio,
  Space,
  message,
} from "antd";

import { SearchOutlined, PlusOutlined } from "@ant-design/icons";

import "../styles/MenuItem.css";

const { Option } = Select;
const { TextArea } = Input;

function MenuItem() {
  const [available, setAvailable] = useState(true);

  const [menuItems, setMenuItems] = useState([]);

  const [restaurants, setRestaurants] = useState([]);

  const [categories, setCategories] = useState([]);

  const [itemName, setItemName] = useState("");

  const [description, setDescription] = useState("");

  const [price, setPrice] = useState("");

  const [veg, setVeg] = useState(true);

  const [selectedRestaurant, setSelectedRestaurant] = useState();

  const [selectedCategory, setSelectedCategory] = useState();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    await fetchRestaurants();

    await fetchCategories();

    await fetchMenuItems();
  };

  const fetchMenuItems = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      message.error("Token Missing");

      return;
    }

    try {
      console.log("Fetching Menu Items...");

      const response = await fetch("http://localhost:8080/menu/all", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      const data = await response.json();

      console.log("MENU ITEMS:", data);

      const menuData = Array.isArray(data) ? data : data.data || [];

      const formattedItems = menuData.map((item) => ({
        key: item.itemId,

        item: item.name,

        restaurant: item.restaurant?.name || "No Restaurant",

        category: item.category?.name || "No Category",

        price: `₹${item.price}`,

        dietary: item.veg ? "Veg" : "Non-Veg",

        availability: item.isAvailable ? "Available" : "Out Of Stock",

        status: item.isAvailable ? "Available" : "Out Of Stock",
      }));

      setMenuItems(formattedItems);
    } catch (error) {
      console.log(error);

      message.error("Failed To Fetch Menu Items");
    }
  };

  const fetchRestaurants = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:8080/restaurant/all", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      const data = await response.json();

      console.log("RESTAURANTS:", data);

      const restaurantData = Array.isArray(data) ? data : data.data || [];

      setRestaurants(restaurantData);
    } catch (error) {
      console.log(error);

      message.error("Failed To Fetch Restaurants");
    }
  };

  const fetchCategories = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:8080/category/all", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      const data = await response.json();

      console.log("CATEGORIES:", data);

      const categoryData = Array.isArray(data) ? data : data.data || [];

      setCategories(categoryData);
    } catch (error) {
      console.log(error);

      message.error("Failed To Fetch Categories");
    }
  };

  const deleteMenuItem = async (id) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(`http://localhost:8080/menu/${id}`, {
        method: "DELETE",

        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      console.log(data);

      message.success("Menu Item Deleted Successfully");

      loadData();
    } catch (error) {
      console.log(error);

      message.error("Delete Failed");
    }
  };

  const saveMenuItem = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:8080/menu/save", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",

          Authorization: `Bearer ${token}`,
        },

        body: JSON.stringify({
          name: itemName,

          description: description,

          price: parseFloat(price),

          veg: veg,

          isAvailable: available,

          restaurant: {
            restaurantId: selectedRestaurant,
          },

          category: {
            categoryId: selectedCategory,
          },
        }),
      });

      const data = await response.json();

      console.log(data);

      message.success("Menu Item Added Successfully");

      loadData();

      setItemName("");

      setDescription("");

      setPrice("");

      setVeg(true);

      setAvailable(true);

      setSelectedRestaurant(undefined);

      setSelectedCategory(undefined);
    } catch (error) {
      console.log(error);

      message.error("Server Error");
    }
  };

  const columns = [
    {
      title: "ITEM",
      dataIndex: "item",
    },

    {
      title: "RESTAURANT",
      dataIndex: "restaurant",
    },

    {
      title: "CATEGORY",
      dataIndex: "category",

      render: (text) => <Tag color="blue">{text}</Tag>,
    },

    {
      title: "PRICE",
      dataIndex: "price",
    },

    {
      title: "DIETARY",
      dataIndex: "dietary",

      render: (text) => (
        <Tag color={text === "Veg" ? "green" : "red"}>{text}</Tag>
      ),
    },

    {
      title: "AVAILABILITY",
      dataIndex: "availability",

      render: (text) => <Tag color="orange">{text}</Tag>,
    },

    {
      title: "ACTION",

      render: (_, record) => (
        <Space>
          <Button
            danger
            size="small"
            onClick={() => deleteMenuItem(record.key)}
          >
            Delete
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div className="menu-page">
      <Sidebar />

      <div className="menu-main">
        <Adminnavbar />

        <div className="menu-content">
          <div className="menu-header">
            <div>
              <p className="manage-text">MANAGE</p>

              <h1 className="menu-title">MENU ITEMS</h1>

              <p className="menu-subtitle">
                Add, edit or remove menu items across restaurants
              </p>
            </div>

            <Button
              type="primary"
              icon={<PlusOutlined />}
              className="add-menu-btn"
            >
              Add Menu Item
            </Button>
          </div>

          <Card className="menu-form-card">
            <div className="form-title">🍜 Add Menu Item</div>

            <Row gutter={[20, 20]}>
              <Col xs={24} md={12}>
                <label>Item Name</label>

                <Input
                  placeholder="Ex: Pizza"
                  className="menu-input"
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                />
              </Col>

              <Col xs={24} md={12}>
                <label>Restaurant</label>

                <Select
                  placeholder="Select Restaurant"
                  className="menu-select"
                  value={selectedRestaurant}
                  onChange={(value) => setSelectedRestaurant(value)}
                >
                  {restaurants.map((restaurant) => (
                    <Option
                      key={restaurant.restaurantId}
                      value={restaurant.restaurantId}
                    >
                      {restaurant.name}
                    </Option>
                  ))}
                </Select>
              </Col>

              <Col span={24}>
                <label>Description</label>

                <TextArea
                  rows={4}
                  placeholder="Enter description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </Col>

              <Col xs={24} md={12}>
                <label>Category</label>

                <Select
                  placeholder="Select Category"
                  className="menu-select"
                  value={selectedCategory}
                  onChange={(value) => setSelectedCategory(value)}
                >
                  {categories.map((category) => (
                    <Option
                      key={category.categoryId}
                      value={category.categoryId}
                    >
                      {category.name}
                    </Option>
                  ))}
                </Select>
              </Col>

              <Col xs={24} md={12}>
                <label>Price</label>

                <Input
                  placeholder="₹300"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </Col>

              <Col xs={24} md={12}>
                <label>Dietary Type</label>

                <br />

                <Radio.Group
                  value={veg ? "veg" : "nonveg"}
                  onChange={(e) => setVeg(e.target.value === "veg")}
                >
                  <Radio value="veg">Veg</Radio>

                  <Radio value="nonveg">Non-Veg</Radio>
                </Radio.Group>
              </Col>

              <Col xs={24} md={12}>
                <div className="availability-section">
                  <span>Is Available?</span>

                  <Switch checked={available} onChange={setAvailable} />
                </div>
              </Col>

              <Col span={24}>
                <Space>
                  <Button
                    type="primary"
                    className="save-btn"
                    onClick={saveMenuItem}
                  >
                    Save Item
                  </Button>

                  <Button>Cancel</Button>
                </Space>
              </Col>
            </Row>
          </Card>

          <Card className="menu-table-card">
            <div className="table-filter">
              <Input
                prefix={<SearchOutlined />}
                placeholder="Search menu items"
                className="table-search"
              />
            </div>

            <Table
              columns={columns}
              dataSource={menuItems}
              pagination={{
                pageSize: 5,
                showSizeChanger: true,
                pageSizeOptions: ["5", "10", "15", "20"],
              }}
            />
          </Card>
        </div>
      </div>
    </div>
  );
}

export default MenuItem;
