import { Link } from "react-router-dom";
import {
  FiPackage,
  FiPlusCircle,
  FiShoppingBag,
  FiHome,
} from "react-icons/fi";

function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-8">

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-gray-800">
          Admin Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Manage products, orders and your store.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-10">

        <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100">
          <p className="text-gray-500 text-sm">
            Products
          </p>

          <h2 className="text-3xl font-bold mt-2">
            —
          </h2>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100">
          <p className="text-gray-500 text-sm">
            Orders
          </p>

          <h2 className="text-3xl font-bold mt-2">
            —
          </h2>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100">
          <p className="text-gray-500 text-sm">
            Revenue
          </p>

          <h2 className="text-3xl font-bold mt-2">
            —
          </h2>
        </div>

      </div>

      {/* Quick Actions */}
      <h2 className="text-2xl font-bold mb-6">
        Quick Actions
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

        <Link
          to="/admin/manage-products"
          className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-xl transition"
        >
          <FiPackage size={32} className="mb-4 text-blue-600" />

          <h3 className="font-semibold text-lg">
            Manage Products
          </h3>

          <p className="text-sm text-gray-500 mt-2">
            View, edit and delete products.
          </p>
        </Link>

        <Link
          to="/admin/add-product"
          className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-xl transition"
        >
          <FiPlusCircle size={32} className="mb-4 text-green-600" />

          <h3 className="font-semibold text-lg">
            Add Product
          </h3>

          <p className="text-sm text-gray-500 mt-2">
            Add a new product to the store.
          </p>
        </Link>

        <Link
          to="/admin/orders"
          className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-xl transition"
        >
          <FiShoppingBag size={32} className="mb-4 text-purple-600" />

          <h3 className="font-semibold text-lg">
            Manage Orders
          </h3>

          <p className="text-sm text-gray-500 mt-2">
            Update order status and view details.
          </p>
        </Link>

        <Link
          to="/"
          className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-xl transition"
        >
          <FiHome size={32} className="mb-4 text-gray-700" />

          <h3 className="font-semibold text-lg">
            Store Front
          </h3>

          <p className="text-sm text-gray-500 mt-2">
            Visit the customer website.
          </p>
        </Link>

      </div>

    </div>
  );
}

export default Dashboard;