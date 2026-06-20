import { useEffect, useState } from "react";
import api from "../api/axios";

function Orders() {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const response = await api.get("/orders/my-orders");
      setOrders(response.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case "PENDING":
        return "bg-yellow-100 text-yellow-700";

      case "CONFIRMED":
        return "bg-blue-100 text-blue-700";

      case "SHIPPED":
        return "bg-purple-100 text-purple-700";

      case "DELIVERED":
        return "bg-green-100 text-green-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-10 py-8">
      <h1 className="text-3xl font-bold mb-6">
        My Orders
      </h1>

      {orders.length === 0 ? (
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-700">
            No Orders Found
          </h2>

          <p className="text-gray-500 mt-2">
            Your orders will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="card"
            >
              <div className="flex justify-between items-start">

                <div>
                  <h2 className="text-lg font-semibold">
                    Order #{order.id}
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>

                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                    order.status
                  )}`}
                >
                  {order.status}
                </span>

              </div>

              <div className="border-t mt-4 pt-4 flex justify-between items-center">

                <span className="text-gray-600">
                  Total Amount
                </span>

                <span className="text-xl font-bold text-green-600">
                  ₹{order.totalAmount}
                </span>

              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Orders;