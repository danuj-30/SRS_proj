import { useState } from "react";

export default function ReturnForm() {
  const [orderId, setOrderId] = useState("");
  const [reason, setReason] = useState("");

  const handleSubmit = e => {
    e.preventDefault();
    alert("Return Request Submitted");
    setOrderId("");
    setReason("");
  };

  return (
    <div className="page">
      <h2>Return / Exchange</h2>
      <form onSubmit={handleSubmit} className="card return-form">
        <input
          placeholder="Order ID"
          value={orderId}
          onChange={e => setOrderId(e.target.value)}
          required
        />
        <textarea
          placeholder="Reason"
          value={reason}
          onChange={e => setReason(e.target.value)}
          required
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
