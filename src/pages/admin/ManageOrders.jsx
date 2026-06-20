import { useEffect, useState } from "react";
import api from "../../api/axios";
import { toast } from "react-toastify";

const ManageOrders = () => {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const response = await api.get("/orders");
      setOrders(response.data);
    } catch (err) {
      console.log(err);
      toast.error("Failed to load orders");
    }
  };

    useEffect(() => {
    fetchOrders();
  }, []);


  const updateStatus = async (orderId, status) => {
    try {
      await api.put(`/orders/${orderId}/status`, {
        status,
      });

      toast.success("Order status updated");
      fetchOrders();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Invalid status transition"
      );
    }
  };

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
    <div className="max-w-7xl mx-auto px-6 py-8">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold">
          Manage Orders
        </h1>

        <p className="text-gray-500 mt-2">
          Track and update customer orders
        </p>
      </div>

      {/* Table */}
      <div className="bg-white rounded shadow-lg border border-gray-100 overflow-hidden">

        <table className="w-full">

          <thead>
            <tr className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white">

              <th className="px-6 py-4 text-left">
                Order ID
              </th>

              <th className="px-6 py-4 text-left">
                Customer
              </th>

              <th className="px-6 py-4 text-left">
                Amount
              </th>

              <th className="px-6 py-4 text-left">
                Status
              </th>

              <th className="px-6 py-4 text-left">
                Created
              </th>

              <th className="px-6 py-4 text-center">
                Update Status
              </th>

            </tr>
          </thead>

          <tbody>

            {orders.map((order) => (
              <tr
                key={order.id}
                className="border-b border-gray-100 hover:bg-purple-50 transition"
              >

                <td className="px-6 py-5 font-semibold">
                  #{order.id}
                </td>

                <td className="px-6 py-5">
                  {order.user?.name}
                </td>

                <td className="px-6 py-5 font-bold text-green-600">
                  ₹{order.totalAmount}
                </td>

                <td className="px-6 py-5">

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>

                </td>

                <td className="px-6 py-5 text-gray-500 text-sm">
                  {new Date(
                    order.createdAt
                  ).toLocaleString()}
                </td>

                <td className="px-6 py-5">

                  <div className="flex justify-center">

                    <select
                      value={order.status}
                      onChange={(e) =>
                        updateStatus(
                          order.id,
                          e.target.value
                        )
                      }
                      className="border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    >
                      <option value="PENDING">
                        PENDING
                      </option>

                      <option value="CONFIRMED">
                        CONFIRMED
                      </option>

                      <option value="SHIPPED">
                        SHIPPED
                      </option>

                      <option value="DELIVERED">
                        DELIVERED
                      </option>

                    </select>

                  </div>

                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default ManageOrders;