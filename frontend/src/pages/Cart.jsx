// src/pages/Cart.jsx
// Shows user's cart with items, quantities, and total

import { useCart } from "../context/CartContext.jsx";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const Cart = () => {
  const { cart, cartTotal, cartLoading, removeFromCart, clearCart } = useCart();

  const handleRemove = async (bookId, bookTitle) => {
    try {
      await removeFromCart(bookId);
      toast.success(`"${bookTitle}" removed from cart`);
    } catch {
      toast.error("Failed to remove item");
    }
  };

  const handleClear = async () => {
    try {
      await clearCart();
      toast.success("Cart cleared!");
    } catch {
      toast.error("Failed to clear cart");
    }
  };

  if (cartLoading) {
    return <div className="text-center py-20 text-gray-400">Loading cart...</div>;
  }

  // Empty cart UI
  if (cart.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-4">🛒</div>
        <h2 className="text-2xl font-bold text-gray-700 mb-2">Your cart is empty</h2>
        <p className="text-gray-400 mb-6">Looks like you haven't added any books yet.</p>
        <Link to="/books" className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl font-semibold">
          Browse Books
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Your Cart 🛒</h1>
        <button
          onClick={handleClear}
          className="text-sm text-red-500 hover:text-red-600 font-medium"
        >
          Clear All
        </button>
      </div>

      <div className="space-y-4">
        {cart.map(({ book, quantity }) => (
          <div key={book._id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex gap-4 items-center">
            {/* Book image */}
            <img src={book.coverImage} alt={book.title} className="w-16 h-20 object-cover rounded-lg" />

            {/* Book details */}
            <div className="flex-1">
              <h3 className="font-bold text-gray-900">{book.title}</h3>
              <p className="text-sm text-gray-500">by {book.author}</p>
              <p className="text-sm text-gray-400">{book.category}</p>
            </div>

            {/* Quantity and price */}
            <div className="text-right">
              <p className="text-sm text-gray-500">Qty: {quantity}</p>
              <p className="font-bold text-gray-900">₹{(book.price * quantity).toLocaleString()}</p>
              <p className="text-xs text-gray-400">₹{book.price} each</p>
            </div>

            {/* Remove button */}
            <button
              onClick={() => handleRemove(book._id, book.title)}
              className="text-red-400 hover:text-red-600 text-xl ml-2"
              title="Remove"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      {/* Order Summary */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mt-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h3>
        <div className="flex justify-between text-gray-600 mb-2">
          <span>Subtotal ({cart.length} items)</span>
          <span>₹{cartTotal.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-gray-600 mb-4">
          <span>Shipping</span>
          <span className="text-green-600">Free</span>
        </div>
        <div className="border-t pt-4 flex justify-between font-bold text-lg">
          <span>Total</span>
          <span>₹{cartTotal.toLocaleString()}</span>
        </div>
        <button
          onClick={() => toast.success("Order placed! (Payment integration needed)")}
          className="w-full mt-4 bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-xl font-semibold"
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;
