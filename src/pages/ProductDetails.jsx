import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../api/axios";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await api.get(`/products/${id}`);
        setProduct(response.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchProduct();
  }, [id]);

  const addToCart = async () => {
    try {
      await api.post("/cart/add", {
        productId: product.id,
        quantity: 1,
      });

      toast.success("Added to cart");
    } catch (err) {
      console.log(err);
      toast.error("Please login first");
    }
  };

  if (!product) {
    return (
      <div className="flex justify-center items-center h-[60vh] text-xl">
        Loading Product...
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="card">
        <div className="grid md:grid-cols-2 gap-8 p-6">

          {/* Product Image */}
          <div className="bg-gray-50 rounded-2xl p-4 flex justify-center items-center">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="h-[350px] w-full object-contain hover:scale-105 transition duration-300"
            />
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-center">

            <span className="text-sm font-medium text-blue-600 mb-2">
              ShopSphere Choice
            </span>

            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              {product.name}
            </h1>

            <div className="flex items-center mt-3">
              <span className="text-yellow-500">
                ★★★★★
              </span>

              <span className="ml-2 text-sm text-gray-500">
                4.8 Ratings
              </span>
            </div>

            <div className="border-y py-5 mt-5">
              <p className="text-3xl font-bold text-green-600">
                ₹{product.price}
              </p>

              <p className="text-sm text-gray-500 mt-1">
                Inclusive of all taxes
              </p>
            </div>

            <div className="mt-5">
              {product.stockQuantity > 0 ? (
                <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
                  In Stock ({product.stockQuantity})
                </span>
              ) : (
                <span className="bg-red-100 text-red-700 px-4 py-2 rounded-full text-sm font-semibold">
                  Out Of Stock
                </span>
              )}
            </div>

            <div className="mt-6">
              <h3 className="font-semibold text-lg mb-2">
                Product Description
              </h3>

              <p className="text-gray-600 leading-7">
                {product.description}
              </p>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">

              <button
                onClick={addToCart}
                className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 py-3 rounded-lg transition"
              >
                Add To Cart
              </button>

              <button
                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-lg transition"
              >
                Buy Now
              </button>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default ProductDetails;