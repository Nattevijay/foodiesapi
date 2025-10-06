import React from "react";
import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";
import { assets } from "../../../../client/src/assets/assets";

const Orders = () => {
  const [data, setData] = useState([]);

  const fetchOrders = async () => {
    const response = await axios.get("http://localhost:8080/api/orders/all");

    setData(response.data);
  };
  const updateStatus = async (event, orderId) => {
    const response = await axios.patch(
      `http://localhost:8080/api/orders/status/${orderId}?status=${event.target.value}`
    );

    if (response.status === 200) {
      await fetchOrders();
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="container">
      <div className="py-5 row justify-content-center">
        <div className="col-11 card">
          <table className="table table-responsive">
            <tbody>
              {data.map((order, index) => (
                <tr key={index}>
                  <td>
                    <img src={assets.deliver} height={48} width={48} alt="" />
                  </td>

                  <td>
                    <div>
                      {order.orderedItems.map((item, index) => {
                        if (index == order.orderedItems.length - 1) {
                          return item.name + " x " + item.quantity;
                        } else {
                          return item.name + " x " + item.quantity + ", ";
                        }
                      })}
                    </div>

                    <div>{order.userAddress}</div>
                  </td>

                  <td>&#8377;{order.amount.toFixed(2)}</td>

                  <td>Items: {order.orderedItems.length}</td>

                  <td>
                    <select
                      className="form-control"
                      value={order.orderStatus}
                      onChange={(event) => updateStatus(event, order.id)}
                    >
                      <option value="Food Preparing">Food Preparing</option>
                      <option value="Out for Delivery">Out for Delivery</option>
                      <option value="Delivered">Delivered</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Orders;
