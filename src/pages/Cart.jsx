import { useNavigate } from "react-router-dom";
import "../styles/Cart.css";
const Cart = ({ cartItems }) => {
  const navigate = useNavigate();

  const pricePerItem = 500;
  const totalAmount = cartItems.length * pricePerItem;

  return (
    <div style={{ padding: "40px" }}>
      <h1>Your Cart</h1>

      <div style={{ display: "flex", gap: "20px" }}>
        {cartItems.map((id) => (
          <div key={id}>
            <img
              src={`/images/${id}.jpg`}
              alt={`Product ${id}`}
              style={{ width: "150px", height: "150px", objectFit: "cover" }}
            />
          </div>
        ))}
      </div>

      <h3>Total: ₹{totalAmount}</h3>

      <button
        onClick={() => navigate("/payment", { state: { totalAmount } })}
      >
        Proceed to Payment
      </button>
    </div>
  );
};

export default Cart;
