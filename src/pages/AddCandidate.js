import React, { useState } from "react";
import axios from "axios";

function AddCandidate() {

  const [formData, setFormData] = useState({
    name: "",
    technology: "",
    vendor: "",
    rate: ""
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
        "http://localhost:5000/api/candidates/add-candidate",
        formData
      );

      alert("Candidate Added Successfully");

    } catch (err) {

      console.error(err);

      alert("Error Adding Candidate");
    }
  };

  return (

    <div style={{ padding: "30px" }}>

      <h2>Add Candidate</h2>

      <input
        type="text"
        name="name"
        placeholder="Candidate Name"
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="text"
        name="technology"
        placeholder="Technology"
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="text"
        name="vendor"
        placeholder="Vendor"
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="number"
        name="rate"
        placeholder="Rate"
        onChange={handleChange}
      />

      <br /><br />

      <button onClick={handleSubmit}>
        Add Candidate
      </button>

    </div>
  );
}

export default AddCandidate;