import React from "react";
import { Link, useNavigate } from "react-router-dom";
import useGuestCart from "../../hooks/useGuestCart";

const money = (n) => `৳ ${Number(n || 0).toLocaleString()}`;

export default function GuestCart() {
  const navigate = useNavigate();
  const { cart, removeItem, updateQuantity, clearCart, totalPrice, totalQuantity } =
    useGuestCart();

  if (!cart?.length) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <h2 className="text-xl font-semibold mb-2">Your Cart is Empty</h2>
        <p className="text-gray-600 mb-4">Add some products to continue.</p>
        <Link
          to="/"
          className="inline-block bg-orange-500 text-white px-4 py-2 rounded"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-6 overflow-x-hidden">
      <div className="flex items-center justify-between mb-4 gap-3">
        <h2 className="text-xl md:text-2xl font-semibold">
          Guest Cart{" "}
          <span className="text-gray-500 text-sm">({totalQuantity} items)</span>
        </h2>
        <button onClick={clearCart} className="text-sm text-red-600 hover:underline">
          Clear Cart
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        {/* items */}
        <div className="md:col-span-2 space-y-3">
          {cart.map((item, idx) => (
            <div
              key={idx}
              className="flex gap-3 bg-white border rounded-lg p-3 min-w-0"
            >
              <img
                src={item.productImage || "/placeholder.png"}
                alt={item.productName || "Product"}
                className="w-20 h-20 rounded object-cover border shrink-0"
              />

              <div className="flex-1 min-w-0">
               <p className="font-medium text-gray-800 text-sm leading-snug pr-2 break-words line-clamp-2">
  {item.productName}
</p>


                <div className="text-xs text-gray-600 mt-1 flex flex-wrap gap-2">
                  {item.selectedSize ? <span>Size: {item.selectedSize}</span> : null}
                  {item.selectedWeight ? (
                    <span>Weight: {item.selectedWeight}</span>
                  ) : null}
                  {item.selectedColor ? (
                    <span>Color: {item.selectedColor}</span>
                  ) : null}
                </div>

                {/* ✅ Responsive row: mobile এ stacked, desktop এ side-by-side */}
           {/* ✅ Mobile: price এর পরে same row তে qty + remove */}
<div className="mt-3 flex items-center justify-between gap-2">
  {/* price */}
  <p className="font-semibold text-sm sm:text-base whitespace-nowrap">
    {money(item.price)}
  </p>

  {/* controls (same row) */}
  <div className="flex items-center gap-2 min-w-0">
    <div className="flex items-center">
      <button
        className="w-8 h-8 border rounded"
        onClick={() =>
          updateQuantity(idx, Math.max(1, (item.quantity || 1) - 1))
        }
      >
        -
      </button>

      <input
        className="w-10 h-8 border-y border-gray-300 text-center outline-none"
        value={item.quantity || 1}
        inputMode="numeric"
        onChange={(e) =>
          updateQuantity(idx, Math.max(1, parseInt(e.target.value) || 1))
        }
      />

      <button
        className="w-8 h-8 border rounded"
        onClick={() => updateQuantity(idx, (item.quantity || 1) + 1)}
      >
        +
      </button>
    </div>

    <button
      className="text-xs text-red-600 hover:underline whitespace-nowrap ml-1"
      onClick={() => removeItem(idx)}
    >
      Remove
    </button>
  </div>
</div>

              </div>
            </div>
          ))}
        </div>

        {/* summary */}
        <div className="bg-white border rounded-lg p-4 h-fit">
          <h3 className="font-semibold mb-3">Order Summary</h3>
          <div className="flex justify-between text-sm mb-2">
            <span>Subtotal</span>
            <span>{money(totalPrice)}</span>
          </div>

          <button
            onClick={() => navigate("/buy-checkout", { state: { guestCart: cart } })}
            className="w-full mt-4 bg-gradient-to-r from-orange-400 to-[#EC4237] text-white py-2 rounded font-semibold"
          >
            Checkout as Guest
          </button>

          <p className="text-xs text-gray-500 mt-3">
            You can login during checkout if you want.
          </p>
        </div>
      </div>
    </div>
  );
}
