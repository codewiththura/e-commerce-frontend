import { Link } from "react-router";
import { useCart } from "../context/CartContext";

export const CartPage = () => {
  const { cart, totalPrice, removeFromCart, updateQuantity } = useCart();

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-xl font-medium text-neutral-900">
          Your cart is empty
        </h2>
        <p className="mt-2 text-neutral-500">Add some items to get started.</p>
        <a
          className="inline-block mt-6 bg-rose-600 text-white px-6 py-2 hover:bg-rose-700"
          href="/"
        >
          Continue shopping
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-medium text-neutral-900 mb-8">
        Shopping cart
      </h1>
      <div className="border-t border-neutral-200">
        {cart.map((item) => (
          <div
            key={item.id}
            className="border-b border-neutral-200 py-6 flex flex-wrap gap-4"
          >
            {/* Image */}
            <img
              src={item.image}
              alt={item.name}
              className="w-20 h-20 object-cover bg-neutral-100"
            />
            {/* Product info */}
            <div className="flex-1 min-w-[160px]">
              <h3 className="font-medium text-neutral-900">{item.name}</h3>
              <p className="text-sm text-neutral-500 mt-1">
                ${item.price.toFixed(2)}
              </p>
            </div>
            {/* Quantity controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                className="w-8 h-8 border border-neutral-300 text-neutral-600 hover:bg-neutral-100"
              >
                -
              </button>
              <span className="w-8 text-center text-neutral-900">
                {item.quantity}
              </span>
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="w-8 h-8 border border-neutral-300 text-neutral-600 hover:bg-neutral-100"
              >
                +
              </button>
            </div>
            {/* Subtotal */}
            <div className="w-24 text-right font-medium text-neutral-900">
              ${(item.price * item.quantity).toFixed(2)}
            </div>
            {/* Remove button */}
            <button
              onClick={() => removeFromCart(item.id)}
              className="text-neutral-400 hover:text-rose-600 text-sm underline"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
      {/* Total and checkout */}
      <div className="mt-8 flex flex-col items-end border-t border-neutral-200 pt-6">
        <div className="text-xl font-medium text-neutral-900">
          Total: ${totalPrice.toFixed(2)}
        </div>
        <Link
          to="/checkout"
          className="mt-4 bg-rose-600 text-white px-8 py-2 hover:bg-rose-700"
        >
          Proceed to checkout
        </Link>
      </div>
    </div>
  );
};
