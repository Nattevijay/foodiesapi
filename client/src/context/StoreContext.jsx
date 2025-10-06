import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { fetchFoodList } from "../services/foodService";
import {
  addToCart,
  getCartData,
  removeQtyFromCart,
} from "../services/cartService";

export const StoreContext = createContext();

export const StoreContextProvider = ({ children }) => {
  const [token, setToken] = useState("");

  const currency = "₹";
  const [foodList, setFoodList] = useState([]);
  const [quantities, setQuantities] = useState({});

  const increaseQuantity = async (foodId) => {
    setQuantities((prev) => ({ ...prev, [foodId]: (prev[foodId] || 0) + 1 }));
    await addToCart(foodId, token);
  };
  const decreaseQuantity = async (foodId) => {
    setQuantities((prev) => ({
      ...prev,
      [foodId]: prev[foodId] > 0 ? prev[foodId] - 1 : 0,
    }));
    await removeQtyFromCart(foodId, token);
  };

  const removeFromCart = (foodId) => {
    setQuantities((previousQuantities) => {
      const updateQuantities = { ...previousQuantities };
      delete updateQuantities[foodId];
      return updateQuantities;
    });
  };

  const loadCartData = async (token) => {
    const items = await getCartData(token);
    setQuantities(items);
  };

  // const fetchFoodList = async () => {
  //   const response = await axios.get("http://localhost:8080/api/foods");
  //   setFoodList(response.data);
  //   console.log(response.data);
  // };

  const value = {
    foodList,
    currency,
    increaseQuantity,
    decreaseQuantity,
    quantities,
    setQuantities,
    removeFromCart,
    token,
    setToken,
    loadCartData,
  };

  useEffect(() => {
    async function loadData() {
      const data = await fetchFoodList();
      setFoodList(data);

      if (localStorage.getItem("token")) {
        setToken(localStorage.getItem("token"));
        await loadCartData(localStorage.getItem("token"));
      }
    }

    loadData();
  }, []);

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
};

// export default StoreContext;

export const useAppContext = () => {
  return useContext(StoreContext);
};
