import React, { useState } from "react";
import axios from "axios";

function AddTimesheet() {

  const [formData, setFormData] = useState({
    consultant_name: "",
    week_start: "",
    total_hours: "",
    approval_status: ""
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
        "http://localhost:5000/api/timesheets/add-timesheet",
        formData
      );

      alert("Timesheet Added Successfully");

    } catch (err) {

      console.error(err);

      alert("Error Adding Timesheet");
    }
  };

  return (

    <div style={{ padding: "30px" }}>

      <h2>Add Timesheet</h2>

      <input
        type="text"
        name="consultant_name"
        placeholder="Consultant Name"
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="date"
        name="week_start"
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="number"
        name="total_hours"
        placeholder="Total Hours"
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="text"
        name="approval_status"
        placeholder="Approval Status"
        onChange={handleChange}
      />

      <br /><br />

      <button onClick={handleSubmit}>
        Add Timesheet
      </button>

    </div>
  );
}

export default AddTimesheet;