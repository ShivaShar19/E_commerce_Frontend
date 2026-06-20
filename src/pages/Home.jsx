import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";

function Home() {
  const [products, setProducts] = useState([]);
  const [searchParams] = useSearchParams();

  const keyword = searchParams.get("search") || "";

  const fetchProducts = async () => {
    try {
      const url = keyword
        ? `/products/search?keyword=${keyword}`
        : "/products";

      const response = await api.get(url);
      setProducts(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [keyword]);

  return (
    
    <div className="card">

      {/* Hero Section */}
<div
  className="relative h-[550px] flex items-center"
  style={{
    backgroundImage:
      "url('https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=2000')",
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-black/50"></div>

  {/* Content */}
  <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
    <div className="max-w-2xl">

      <span className="inline-block px-4 py-2 rounded-full font-medium">
        🚀 New Collection 2026
      </span>

      <h1 className="text-5xl md:text-7xl font-bold text-white mt-6 leading-tight">
        Shop Smarter.
        <br />
        Live Better.
      </h1>

      <p className="text-lg md:text-xl text-gray-200 mt-6">
        Discover premium products, amazing deals, and
        a seamless shopping experience with ShopSphere.
      </p>

      <div className="flex gap-4 mt-8">

        <button className=" hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition">
          Shop Now
        </button>

        <button className="text-gray-900 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition">
          Explore
        </button>

      </div>

    </div>
  </div>
</div>

      {/* Search Result Heading */}
      {keyword ? (
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800">
            Search Results
          </h2>

          <p className="text-gray-500 mt-1">
            Showing results for "{keyword}"
          </p>
        </div>
      ) : (
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">

          <div>
            <h2 className="text-3xl font-bold text-gray-800 mt-8">
              Latest Products
            </h2>

            <p className="text-gray-500 mt-1">
              Explore our newest arrivals
            </p>
          </div>

          <span className="mt-3 md:mt-0 text-blue-700 px-4 py-2 rounded-full font-medium">
            {products.length} Products
          </span>

        </div>
      )}

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>

      {/* Empty Search Result */}
      {products.length === 0 && (
        <div className="text-center py-20">
          <h3 className="text-2xl font-semibold text-gray-700">
            No products found
          </h3>

          <p className="text-gray-500 mt-2">
            Try searching with a different keyword.
          </p>
        </div>
      )}

    </div>
  );
}

export default Home;