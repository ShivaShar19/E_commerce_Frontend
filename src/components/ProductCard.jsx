import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";

function ProductCard({ product }) {
  return (
    <div className="card card-hover">

      {/* Product Image */}
      <div className="bg-gray-50 p-4">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-52 w-full object-contain group-hover:scale-105 transition duration-300"
        />
      </div>

      {/* Product Info */}
      <div className="p-5">

        {/* Product Name */}
        <h2 className="font-semibold text-lg text-gray-800 line-clamp-1">
          {product.name}
        </h2>

        {/* Rating */}
        <div className="flex items-center mt-2">
          <div className="flex text-yellow-400 text-sm">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
          </div>

          <span className="ml-2 text-xs text-gray-500">
            (4.8)
          </span>
        </div>

        {/* Description */}
        <p className="text-gray-500 text-sm mt-3 line-clamp-2">
          {product.description}
        </p>

        {/* Price + Stock */}
        <div className="flex justify-between items-center mt-4">

          <span className="text-2xl font-bold text-green-600">
            ₹{product.price}
          </span>

          <span
            className={`text-xs px-3 py-1 rounded-full font-medium ${
              product.stockQuantity > 0
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {product.stockQuantity > 0
              ? `${product.stockQuantity} Left`
              : "Out of Stock"}
          </span>

        </div>

        {/* Button */}
        <Link
          to={`/product/${product.id}`}
          className="block mt-5 text-center bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium transition"
        >
          View Details
        </Link>

      </div>
    </div>
  );
}

export default ProductCard;