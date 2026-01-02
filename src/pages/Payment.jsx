import { useLocation, useNavigate } from "react-router-dom";

const Payment = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  const amount = state?.totalAmount || 0;

  return (
    <div style={{ padding: "40px" }}>
      <h1>Payment Page</h1>

      <h2>Amount to Pay: ₹{amount}</h2>

      <button onClick={() => navigate("/success")}>
        Pay Now
      </button>
    </div>
  );
};

export default Payment;
