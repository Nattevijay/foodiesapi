import React from "react";
import { useAppContext } from "../../context/StoreContext";
import FoodItem from "../FoodItem/FoodItem";
import { Link } from "react-router-dom";

const FoodDisplay = ({ category, searchText }) => {
  const { foodList, currency } = useAppContext();

  // const filteredFoodList = foodList.filter(
  //   (food) =>
  //     food.category === category ||
  //     (category === "All" &&
  //       food.name.toLowerCase().includes(searchText.toLowerCase()))
  // );
  const filteredFoodList = foodList.filter((food) => {
    const matchesCategory = category === "All" || food.category === category;
    const matchesSearch = food.name
      .toLowerCase()
      .includes(searchText.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      <div className="container">
        <div className="row">
          {filteredFoodList.length > 0 ? (
            filteredFoodList.map((food, index) => (
              <FoodItem food={food} key={index} currency={currency} />
            ))
          ) : (
            <div className="text-center mt-4">
              <h4>No Food Found.</h4>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FoodDisplay;
