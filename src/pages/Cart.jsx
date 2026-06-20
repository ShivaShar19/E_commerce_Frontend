import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { FiMinus, FiPlus } from "react-icons/fi";
import api from "../api/axios";

function Cart() {
  const [cart, setCart] = useState(null);

  const fetchCart = async () => {
    try {
      const response = await api.get("/cart");
      setCart(response.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const updateQuantity = async (cartItemId, quantity) => {
    if (quantity < 1) return;

    try {
      await api.put("/cart/update", {
        cartItemId,
        quantity,
      });

      fetchCart();
    } catch (err) {
      console.log(err);
    }
  };

  const removeItem = async (cartItemId) => {
    try {
      await api.delete(`/cart/remove/${cartItemId}`);

      fetchCart();
      toast.success("Item Removed");
    } catch (err) {
      console.log(err);
    }
  };

  const placeOrder = async () => {
    try {
      await api.post("/orders/place");

      toast.success("Order Placed Successfully");
      fetchCart();
    } catch (err) {
      console.log(err);
      toast.error("Failed to place order");
    }
  };

  if (!cart) {
    return (
      <div className="flex justify-center items-center h-[50vh]">
        Loading...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <h1 className="text-4xl font-bold mb-8">
        Shopping Cart
      </h1>

      {cart.items.length === 0 ? (
        <div className="card text-center">
          <h2 className="text-2xl font-semibold">
            Your cart is empty
          </h2>
        </div>
      ) : (
        <div className="grid lg:grid-cols-[2fr_1fr] gap-8">

          {/* Cart Items */}
          <div className="space-y-5">

            {cart.items.map((item) => (
              <div
                key={item.cartItemId}
                className="card"
              >
                <div className="flex justify-between items-start min-h-[120px]">

                  {/* Left */}
                  <div className="space-y-3">
                    <h2 className="text-2xl font-semibold">
                      {item.productName}
                    </h2>

                    <p className="text-green-600 font-bold text-xl">
                      ₹{item.price}
                    </p>

                    <p className="text-gray-500">
                      Subtotal: ₹{item.subtotal}
                    </p>
                  </div>

                  {/* Right */}
                  <div className="flex flex-col items-end justify-between h-full gap-6">

                    <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">

                      <button
                        onClick={() =>
                          updateQuantity(
                            item.cartItemId,
                            item.quantity - 1
                          )
                        }
                        className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 transition"
                      >
                        <FiMinus />
                      </button>

                      <div className="px-5 py-2 border-x border-gray-200 font-semibold">
                        {item.quantity}
                      </div>

                      <button
                        onClick={() =>
                          updateQuantity(
                            item.cartItemId,
                            item.quantity + 1
                          )
                        }
                        className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 transition"
                      >
                        <FiPlus />
                      </button>

                    </div>

                    <button
                      onClick={() =>
                        removeItem(item.cartItemId)
                      }
                      className="text-red-500 hover:text-red-700 font-medium"
                    >
                      Remove
                    </button>

                  </div>

                </div>
              </div>
            ))}

          </div>

          {/* Summary */}
          <div>
            <div className="card sticky top-24">

              <h2 className="text-3xl font-bold mb-8">
                Order Summary
              </h2>

              <div className="space-y-6">

                <div className="flex justify-between text-lg">
                  <span>Items</span>
                  <span>{cart.items.length}</span>
                </div>

                <div className="flex justify-between text-lg">
                  <span>Shipping</span>
                  <span className="text-green-600">
                    Free
                  </span>
                </div>

                <hr />

                <div className="flex justify-between text-2xl font-bold">
                  <span>Total</span>
                  <span>₹{cart.totalAmount}</span>
                </div>

              </div>

              <button
                onClick={placeOrder}
                className="w-full mt-8 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition"
              >
                Place Order
              </button>

            </div>
          </div>

        </div>
      )}
    </div>
  );
}

export default Cart;