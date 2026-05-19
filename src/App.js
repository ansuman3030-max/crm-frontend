import React from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import AddClient from "./pages/AddClient";
import AddCandidate from "./pages/AddCandidate";
import AddInvoice from "./pages/AddInvoice";
import AddTimesheet from "./pages/AddTimesheet";
import Login from "./pages/Login";

function App() {

  return (

    <BrowserRouter>

      <div style={{ padding: "20px" }}>

        {/* Navigation Menu */}
        <nav style={{ marginBottom: "20px" }}>

          <Link to="/">Dashboard</Link> |{" "}

          <Link to="/login">Login</Link> |{" "}

          <Link to="/clients">Clients</Link> |{" "}

          <Link to="/candidates">Candidates</Link> |{" "}

          <Link to="/invoices">Invoices</Link> |{" "}

          <Link to="/timesheets">Timesheets</Link>

        </nav>

        {/* Routes */}
        <Routes>

          <Route path="/" element={<Dashboard />} />

          <Route path="/login" element={<Login />} />

          <Route path="/clients" element={<AddClient />} />

          <Route path="/candidates" element={<AddCandidate />} />

          <Route path="/invoices" element={<AddInvoice />} />

          <Route path="/timesheets" element={<AddTimesheet />} />

        </Routes>

      </div>

    </BrowserRouter>
  );
}

export default App;