import React from "react";

function Dashboard() {

  return (

    <div style={{ padding: "30px" }}>

      <h1>CRM Dashboard</h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: "20px",
        marginTop: "20px"
      }}>

        {/* Total Clients */}
        <div style={{
          background: "#4CAF50",
          color: "white",
          padding: "20px",
          borderRadius: "10px"
        }}>
          <h2>Total Clients</h2>
          <h3>25</h3>
        </div>

        {/* Pending Invoices */}
        <div style={{
          background: "#FF9800",
          color: "white",
          padding: "20px",
          borderRadius: "10px"
        }}>
          <h2>Pending Invoices</h2>
          <h3>12</h3>
        </div>

        {/* Active Consultants */}
        <div style={{
          background: "#2196F3",
          color: "white",
          padding: "20px",
          borderRadius: "10px"
        }}>
          <h2>Active Consultants</h2>
          <h3>18</h3>
        </div>

        {/* Payments Received */}
        <div style={{
          background: "#9C27B0",
          color: "white",
          padding: "20px",
          borderRadius: "10px"
        }}>
          <h2>Payments Received</h2>
          <h3>$50,000</h3>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;