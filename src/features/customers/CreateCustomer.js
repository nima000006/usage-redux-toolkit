import { useState } from "react";
import { useDispatch } from "react-redux";
import { createCustomer } from "./customerSlice";
import "./Customer.css"; // Import CSS file

function Customer() {
  const [fullName, setFullName] = useState("");
  const [nationalId, setNationalId] = useState("");

  const dispatch = useDispatch();

  function handleClick() {
    if (!fullName || !nationalId) return;
    dispatch(createCustomer(fullName, nationalId));
    setFullName("");
    setNationalId("");
  }

  return (
    <div className="customer-container">
      <div className="customer-form">
        <h2>Create New Customer</h2>
        <div className="form-group">
          <label>Customer Full Name</label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Enter full name"
          />
        </div>
        <div className="form-group">
          <label>National ID</label>
          <input
            type="text"
            value={nationalId}
            onChange={(e) => setNationalId(e.target.value)}
            placeholder="Enter national ID"
          />
        </div>
        <button onClick={handleClick} className="submit-button">
          Create New Customer
        </button>
      </div>
    </div>
  );
}

export default Customer;
