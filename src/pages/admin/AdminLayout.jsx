import { Outlet, Link, useLocation } from "react-router-dom";

function AdminLayout() {
  const location = useLocation();

  const tabs = [
    {
      name: "Dashboard",
      path: "/admin",
    },
    {
      name: "Add Product",
      path: "/admin/add-product",
    },
    {
      name: "Products",
      path: "/admin/manage-products",
    },
    {
      name: "Orders",
      path: "/admin/orders",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-6">

      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl p-6 shadow-lg mb-6">
        <h1 className="text-3xl font-bold">
          Admin Dashboard
        </h1>

        <p className="text-blue-100 mt-2">
          Manage products, orders and store settings.
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-md border p-2 mb-6 flex flex-wrap gap-2">

        {tabs.map((tab) => (
          <Link
            key={tab.path}
            to={tab.path}
            className={`px-5 py-2 rounded-lg font-medium transition ${
              location.pathname === tab.path
                ? "bg-blue-600 text-white"
                : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            {tab.name}
          </Link>
        ))}

      </div>

      <Outlet />

    </div>
  );
}

export default AdminLayout;