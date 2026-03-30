import { use } from "react";
import SingleFood from "../SingleFood/SingleFood";
import Cart from "../Cart/Cart";
import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
const FoodSection = ({ foodDataRes }) => {
  const data = use(foodDataRes);
  console.log(data);
  const foods = data.meals;
  console.log(foods);
  const [cart, setCart] = useState([]);
  const addToCart = (foodData) => {
    setCart([...cart, foodData]);
  };
  const handleOrder = () => {
    setCart([]);
    toast("Order placed successfully!");
  };
  return (
    <div className="foods-container-parent">
      <div style={{ width: "75%" }} className="food-container">
        {foods.map((food) => (
          <SingleFood addToCart={addToCart} food={food} />
        ))}
      </div>
      <div
        style={{ backgroundColor: "red", width: "25%" }}
        className="card-container"
      >
        <h1>Cart</h1>
        <Cart cart={cart} />
        <button onClick={handleOrder}>Order</button>
      </div>
      <ToastContainer />
    </div>
  );
};

export default FoodSection;
