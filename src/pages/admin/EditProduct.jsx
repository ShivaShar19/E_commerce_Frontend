import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { toast } from "react-toastify";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    stockQuantity: "",
    imageUrl: "",
  });

  const fetchProduct = async () => {
    try {
      const response = await api.get(`/products/${id}`);
      setProduct(response.data);
    } catch (err) {
      console.log(err);
      toast.error("Failed to load product");
    }
  };
    useEffect(() => {
    fetchProduct();
  }, []);

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.put(`/products/${id}`, product);

      toast.success("Product Updated Successfully");

      navigate("/admin/manage-products");
    } catch (err) {
      console.log(err);
      toast.error("Failed To Update Product");
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">

      <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8">

        <div className="mb-8">
          <h1 className="text-4xl font-bold">
            Edit Product
          </h1>

          <p className="text-gray-500 mt-2">
            Update product information
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          {/* Product Name */}
          <div>
            <label className="block mb-2 font-medium">
              Product Name
            </label>

            <input
              type="text"
              name="name"
              value={product.name}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block mb-2 font-medium">
              Description
            </label>

            <textarea
              rows="4"
              name="description"
              value={product.description}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Price + Stock */}
          <div className="grid md:grid-cols-2 gap-6">

            <div>
              <label className="block mb-2 font-medium">
                Price
              </label>

              <input
                type="number"
                name="price"
                value={product.price}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">
                Stock Quantity
              </label>

              <input
                type="number"
                name="stockQuantity"
                value={product.stockQuantity}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

          </div>

          {/* Image URL */}
          <div>
            <label className="block mb-2 font-medium">
              Product Image URL
            </label>

            <input
              type="text"
              name="imageUrl"
              value={product.imageUrl}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Image Preview */}
          {product.imageUrl && (
            <div className="bg-gray-50 border rounded-2xl p-4">

              <p className="font-medium mb-3">
                Image Preview
              </p>

              <img
                src={product.imageUrl}
                alt={product.name}
                className="h-56 object-contain mx-auto"
              />

            </div>
          )}

          {/* Buttons */}
          <div className="flex gap-4">

            <button
              type="submit"
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-semibold transition"
            >
              Update Product
            </button>

            <button
              type="button"
              onClick={() => navigate("/admin/manage-products")}
              className="flex-1 border border-gray-300 hover:bg-gray-100 py-4 rounded-xl font-semibold transition"
            >
              Cancel
            </button>

          </div>

        </form>

      </div>

    </div>
  );
};

export default EditProduct;