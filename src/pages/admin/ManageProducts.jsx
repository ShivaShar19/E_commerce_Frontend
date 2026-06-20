import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import { toast } from "react-toastify";
import api from "../../api/axios";

function ManageProducts() {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const response = await api.get("/products");
      setProducts(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const deleteProduct = async (id) => {
    try {
      await api.delete(`/products/${id}`);

      toast.success("Product Deleted");
      fetchProducts();
    } catch (err) {
      console.log(err);
      toast.error("Delete Failed");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">

      {/* Header */}
      <div className="flex justify-between items-center mb-8">

        <div>
          <h1 className="text-4xl font-bold">
            Manage Products
          </h1>

          <p className="text-gray-500 mt-2">
            View, edit and manage all products
          </p>
        </div>

        <Link
          to="/admin/add-product"
          className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-xl font-semibold transition"
        >
          + Add Product
        </Link>

      </div>

      {/* Table Container */}
      <div className="bg-white rounded shadow-lg border border-gray-100 overflow-hidden">

        <table className="w-full">

          <thead>
            <tr className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">

              <th className="px-6 py-4 text-left">
                Product
              </th>

              <th className="px-6 py-4 text-left">
                Price
              </th>

              <th className="px-6 py-4 text-left">
                Stock
              </th>

              <th className="px-6 py-4 text-center">
                Actions
              </th>

            </tr>
          </thead>

          <tbody>

            {products.map((product) => (
              <tr
                key={product.id}
                className="border-b border-gray-100 hover:bg-blue-50 transition duration-200"
              >

                {/* Product */}
                <td className="px-6 py-5">

                  <div className="flex items-center gap-4">

                    <div>
                      <p className="font-semibold text-gray-800">
                        {product.name}
                      </p>

                      <p className="text-sm text-gray-500">
                        Product ID #{product.id}
                      </p>
                    </div>

                  </div>

                </td>

                {/* Price */}
                <td className="px-6 py-5">
                  <span className="font-bold text-green-600 text-lg">
                    ₹{product.price}
                  </span>
                </td>

                {/* Stock */}
                <td className="px-6 py-5">

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      product.stockQuantity > 10
                        ? "bg-green-100 text-green-700"
                        : product.stockQuantity > 0
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {product.stockQuantity === 0 ? "Out of Stock" : `${product.stockQuantity}  Available`}
                  </span>

                </td>

                {/* Actions */}
                <td className="px-6 py-5">

                  <div className="flex justify-center gap-3">

                    <Link
                      to={`/admin/edit-product/${product.id}`}
                      className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl transition"
                    >
                      <FiEdit />
                      Edit
                    </Link>

                    <button
                      onClick={() => deleteProduct(product.id)}
                      className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl transition"
                    >
                      <FiTrash2 />
                      Delete
                    </button>

                  </div>

                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default ManageProducts;