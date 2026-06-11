import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { useCart } from "../context/CartContext";

export const CheckoutPage = () => {
  const { cart, totalPrice, clearCart } = useCart();
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [card, setCard] = useState("");
  const [errors, setErrors] = useState({ name: "", address: "", card: "" });
  const navigate = useNavigate();

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // fetch("http://localhost:5000/api/orders", {
    //   method: "POST",
    //   headers: {
    //     "Content-Type": "application/json",
    //   },
    //   body: JSON.stringify({
    //     name,
    //     address,
    //     card,
    //     cart,
    //     totalPrice,
    //   }),
    // })
    //   .then((res) => {
    //     if (!res.ok) {
    //       throw new Error("Failed to place order");
    //     }
    //     return res.json();
    //   })
    //   .then((data) => {
    //     clearCart();
    //     alert(data.message || "Place order sucessfully!");
    //     setIsSubmitting(false);
    //     navigate("/");
    //   })
    //   .catch((err) => {
    //     alert(err.message || "Something went wrong!");
    //     setIsSubmitting(false);
    //   });

    setTimeout(() => {
      clearCart();
      alert("Place order successfully!");
      setIsSubmitting(false);
      navigate("/");
    }, 3000);
  };

  const validateForm = () => {
    let newErrors = { name: "", address: "", card: "" };
    let isValid = true;

    if (!name.trim()) {
      newErrors.name = "Name is required";
      isValid = false;
    }

    if (!address.trim()) {
      newErrors.address = "Address is required";
      isValid = false;
    }

    if (!card.trim()) {
      newErrors.card = "Card is required";
      isValid = false;
    }
    setErrors(newErrors);
    return isValid;
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-medium text-neutral-900 mb-2">Checkout</h1>
      <p className="text-neutral-500 mb-6">Complete your order</p>

      {/* Order summary */}
      <div className="border border-neutral-200 bg-white p-6 mb-6">
        <h2 className="text-lg font-medium text-neutral-900 mb-4">
          Order summary
        </h2>
        {cart.map((item) => (
          <>
            <div
              key={item.id}
              className="flex justify-between text-sm py-2 border-b border-neutral-100"
            >
              <span>{item.name}</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          </>
        ))}
        <div className="flex justify-between font-medium text-neutral-900 pt-3">
          <span>Total</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>
      </div>

      {/* Checkout form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Name field */}
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-neutral-700 mb-1"
          >
            Full name
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-neutral-300 px-3 py-2 bg-white focus:border-neutral-500"
          />
          {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
        </div>

        {/* Address field */}
        <div>
          <label
            htmlFor="address"
            className="block text-sm font-medium text-neutral-700 mb-1"
          >
            Shipping address
          </label>
          <input
            type="text"
            id="address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full border border-neutral-300 px-3 py-2 bg-white focus:border-neutral-500"
          />
          {errors.address && (
            <p className="text-red-500 text-xs">{errors.address}</p>
          )}
        </div>

        {/* Card field */}
        <div>
          <label
            htmlFor="card"
            className="block text-sm font-medium text-neutral-700 mb-1"
          >
            Card number (demo)
          </label>
          <input
            type="text"
            id="card"
            value={card}
            onChange={(e) => setCard(e.target.value)}
            placeholder="1234 5678 9012 3456"
            className="w-full border border-neutral-300 px-3 py-2 bg-white focus:border-neutral-500"
          />
          {errors.card && <p className="text-red-500 text-xs">{errors.card}</p>}
        </div>

        {/* Submit button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-rose-600 text-white py-3 hover:bg-rose-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Place order
        </button>
      </form>
    </div>
  );
};
