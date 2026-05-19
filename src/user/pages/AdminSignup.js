import React, { useState } from "react";

import { Input, Button, message } from "antd";

import { useNavigate } from "react-router-dom";

import axiosInstance from "../utils/axiosInstance";

import "../styles/signup.css";

function AdminSignup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",

    email: "",

    password: "",

    contactNumber: "",

    address: "",

    role: "ADMIN",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,

      [e.target.name]: e.target.value,
    });
  };

  const handleSignup = async () => {
    try {
      await axiosInstance.post(
        "/users/register",

        formData,
      );

      message.success("Admin Registered Successfully");

      navigate("/login/admin");
    } catch (err) {
      console.log(err);

      message.error("Signup Failed");
    }
  };

  return (
    <div className="signup-page">
      <div className="signup-box">
        <h1>Admin Signup</h1>

        <Input placeholder="Name" name="name" onChange={handleChange} />

        <Input placeholder="Email" name="email" onChange={handleChange} />

        <Input.Password
          placeholder="Password"
          name="password"
          onChange={handleChange}
        />

        <Input
          placeholder="Phone"
          name="contactNumber"
          onChange={handleChange}
        />

        <Input.TextArea
          placeholder="Address"
          name="address"
          rows={4}
          onChange={handleChange}
        />

        <Button className="signup-btn" onClick={handleSignup}>
          Create Admin Account
        </Button>
      </div>
    </div>
  );
}

export default AdminSignup;
