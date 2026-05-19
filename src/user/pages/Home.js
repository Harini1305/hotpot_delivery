import React, { useEffect, useState } from "react";

import Navbar from "../components/Navbar";

import { useNavigate } from "react-router-dom";

import { Carousel } from "antd";

import "../styles/home.css";

import axiosInstance from "../utils/axiosInstance";

function Home() {
  const categoryImages = {
    Pizza: "https://images.unsplash.com/photo-1513104890138-7c749659a591",

    Burger: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",

    Biryani: "https://images.unsplash.com/photo-1701579231305-d84d8af9a3fd",

    Desserts: "https://images.unsplash.com/photo-1563805042-7684c019e1cb",

    Pasta: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb",

    Sushi: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c",

    Noodles: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841",

    Fries: "https://images.unsplash.com/photo-1576107232684-1279f390859f",

    Coffee: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",

    Cake: "https://images.unsplash.com/photo-1578985545062-69928b1d9587",
  };
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const isLoggedIn = !!localStorage.getItem("token");

  const [restaurants, setRestaurants] = useState([]);

  const [favorites, setFavorites] = useState([]);
  const [categories, setCategories] = useState([]);
  useEffect(() => {
    const savedFavorites = JSON.parse(localStorage.getItem("favorites")) || [];

    setFavorites(savedFavorites);
  }, []);
  const [searchText, setSearchText] = useState("");
  useEffect(() => {
    axiosInstance

      .get("/restaurant/all")

      .then((res) => {
        console.log(res.data);

        setRestaurants(res.data.data || []);
      })

      .catch((err) => {
        console.log(err);

        setRestaurants([]);
      });
  }, []);
  useEffect(() => {
    axiosInstance
      .get("/category/all")

      .then((res) => {
        console.log(res.data);

        setCategories(res.data.data || []);
      })

      .catch((err) => {
        console.log(err);

        setCategories([]);
      });
  }, []);

  return (
    <div className="home-page">
      <Navbar />

      <div className="search-section">
        <input
          type="text"
          placeholder="Search restaurants or dishes..."
          className="search-input"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              navigate(`/restaurant?search=${searchText}`);
            }
          }}
        />

        <button
          className="search-btn"
          onClick={() => navigate(`/restaurant?search=${searchText}`)}
        >
          Search
        </button>
      </div>

      <section className="hero-section">
        <div className="hero-left">
          <p className="hero-tag">FAST DELIVERY • BEST RESTAURANTS</p>

          <h1 className="hero-title">
            Order Your
            <span> Favorite Food </span>
            Anytime.
          </h1>

          <p className="hero-subtitle">
            Discover trending restaurants, delicious meals and quick delivery
            right at your doorstep with HotPot.
          </p>

          <div className="hero-buttons">
            <button
              className="order-btn"
              onClick={() => {
                if (isLoggedIn) {
                  navigate("/restaurant");
                } else {
                  navigate("/login");
                }
              }}
            >
              Order Now
            </button>

            <button
              className="menu-btn"
              onClick={() => navigate("/restaurant")}
            >
              Explore Menu
            </button>
          </div>
        </div>

        <div className="hero-right">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
            alt="Food"
            className="hero-image"
          />
        </div>
      </section>

      <div className="offers-wrapper">
        <Carousel autoplay dots={false} className="offers-carousel">
          <div>
            <div className="offer-slide orange-slide">
              <h2>🔥 Flat 50% OFF</h2>

              <p>On your first order above ₹499</p>
            </div>
          </div>

          <div>
            <div className="offer-slide red-slide">
              <h2>🚚 Free Delivery</h2>

              <p>On all restaurants this weekend</p>
            </div>
          </div>

          <div>
            <div className="offer-slide dark-slide">
              <h2>🍕 Buy 1 Get 1 Free</h2>

              <p>Available on selected pizza stores</p>
            </div>
          </div>
        </Carousel>
      </div>

      <section className="section">
        <div className="section-top">
          <div>
            <p className="section-tag">CATEGORIES</p>

            <h2 className="section-title">Popular Foods</h2>
          </div>
        </div>

        <div className="category-grid">
          {categories.slice(0, 4).map((item) => (
            <div
              className="category-card"
              key={item.categoryId}
              onClick={() => navigate(`/restaurant?category=${item.name}`)}
            >
              <img
                src={
                  categoryImages[item.name] ||
                  "https://images.unsplash.com/photo-1504674900247-0877df9cc836"
                }
                alt={item.name}
                className="category-image"
              />

              <div className="category-content">
                <h3 className="category-name">{item.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {user && (
        <section className="section">
          <div className="section-top">
            <div>
              <p className="section-tag">FAVORITES</p>

              <h2 className="section-title">Your Favorites ❤️</h2>
            </div>
          </div>

          <div className="restaurant-grid">
            {restaurants
              .filter((item) => favorites.includes(item.restaurantId))
              .map((item) => (
                <div
                  className="restaurant-card"
                  key={item.restaurantId}
                  onClick={() => navigate(`/restaurant/${item.restaurantId}`)}
                >
                  {" "}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="restaurant-image"
                  />
                  <div className="restaurant-content">
                    <h3 className="restaurant-name">{item.name}</h3>

                    <p className="restaurant-cuisine">{item.cuisine}</p>

                    <div className="restaurant-rating">⭐ {item.rating}</div>
                  </div>
                </div>
              ))}
          </div>
        </section>
      )}

      <section className="section">
        <div className="section-top">
          <div>
            <p className="section-tag">RESTAURANTS</p>

            <h2 className="section-title">Top Rated Places</h2>
          </div>
        </div>

        <div className="restaurant-grid">
          {restaurants.slice(0, 4).map((item) => (
            <div className="restaurant-card" key={item.restaurantId}>
              <img
                src={item.image}
                alt={item.name}
                className="restaurant-image"
              />

              <div className="restaurant-content">
                <h3 className="restaurant-name">{item.name}</h3>

                <p className="restaurant-cuisine">{item.cuisine}</p>

                <div className="restaurant-rating">
                  ⭐ {item.rating.toFixed(1)}
                </div>

                <button
                  className="view-btn"
                  onClick={() => {
                    if (isLoggedIn) {
                      navigate(`/restaurant/${item.restaurantId}`);
                    } else {
                      navigate("/login");
                    }
                  }}
                >
                  View Menu
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="about-section">
        <p className="section-tag">ABOUT US</p>

        <h2 className="about-title">Delivering Happiness Through Food.</h2>

        <p className="about-text">
          HotPot connects food lovers with the best restaurants in the city.
          From spicy hot pots to delicious desserts, we bring quality meals
          directly to your doorstep with fast and reliable delivery.
        </p>

        <div className="mini-footer">
          <span>HotPot 🍲</span>

          <span>© 2026</span>
        </div>
      </section>
    </div>
  );
}

export default Home;
