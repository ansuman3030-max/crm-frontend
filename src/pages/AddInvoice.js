import React, { useState } from "react";
import axios from "axios";

function AddInvoice() {

  const [formData, setFormData] = useState({
    invoice_no: "",
    amount: "",
    status: "",
    due_date: ""
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async () => {

    try {

      await axios.post(
        "http://localhost:5000/api/invoices/add-invoice",
        formData
      );

      alert("Invoice Added Successfully");

    } catch (err) {

      console.error(err);

      alert("Error Adding Invoice");
    }
  };

  return (

    <div style={{ padding: "30px" }}>

      <h2>Add Invoice</h2>

      <input
        type="text"
        name="invoice_no"
        placeholder="Invoice Number"
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="number"
        name="amount"
        placeholder="Amount"
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="text"
        name="status"
        placeholder="Status"
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="date"
        name="due_date"
        onChange={handleChange}
      />

      <br /><br />

      <button onClick={handleSubmit}>
        Add Invoice
      </button>

    </div>
  );
}

export default AddInvoice;