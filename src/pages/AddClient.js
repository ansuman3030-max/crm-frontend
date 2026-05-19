import React, { useState } from "react";
import axios from "axios";

function AddClient() {

  const [formData, setFormData] = useState({
    company_name: "",
    contact_person: "",
    email: "",
    phone: ""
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
        "http://localhost:5000/api/clients/add-client",
        formData
      );

      alert("Client Added Successfully");

    } catch (err) {

      console.error(err);

      alert("Error Adding Client");
    }
  };

  return (

    <div style={{ padding: "30px" }}>

      <h2>Add Client</h2>

      <input
        type="text"
        name="company_name"
        placeholder="Company Name"
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="text"
        name="contact_person"
        placeholder="Contact Person"
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="email"
        name="email"
        placeholder="Email"
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="text"
        name="phone"
        placeholder="Phone"
        onChange={handleChange}
      />

      <br /><br />

      <button onClick={handleSubmit}>
        Add Client
      </button>

    </div>
  );
}

export default AddClient;