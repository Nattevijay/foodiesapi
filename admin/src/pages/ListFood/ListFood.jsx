import axios from "axios";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import "./ListFood.css";
import { deleteFood, getFoodList } from "../../services/foodService";

const ListFood = () => {
  const [list, setList] = useState([]);

  const fetchFoods = async () => {
    try {
      const data = await getFoodList();
      setList(data);
    } catch (error) {
      toast.error("error while fetching the food");
    }
  };

  const removeItem = async (foodId) => {
    try {
      const success = await deleteFood(foodId);
      if (success) {
        toast.success("Food Removed..");
        fetchFoods();
      }
    } catch (error) {
      toast.error("Error while removing");
    }
  };

  useEffect(() => {
    fetchFoods();
  }, []);
  return (
    <div className="py-5 row justify-content-center">
      <div className="col-11 card"></div>
      <table className="table">
        <thead>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {list.map((item, index) => (
            <tr key={index}>
              <td>
                <img src={item.imageUrl} height={48} width={48} alt="" />
              </td>
              <td>{item.name}</td>
              <td>{item.category}</td>
              <td>&#8377;{item.price}</td>
              <td className="text-danger">
                <i
                  className="bi bi-x-circle-fill"
                  onClick={() => removeItem(item.id)}
                ></i>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ListFood;
