import React from "react";
import imageFood from "../../assets/food.jpg";
const Navbar = () => {
  return (
    <nav className="navbar-container">
      <div className="nav-left">
        <img src={imageFood} alt="Food" />
        <p>Meal Hub</p>
      </div>
      <div className="nav-right">
        <p>Home</p>
        <p>About</p>
        <p>Contact</p>
        <p>Other's</p>
        <p>Blogs</p>
      </div>
    </nav>
  );
};

export default Navbar;
