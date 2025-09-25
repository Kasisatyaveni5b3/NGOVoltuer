import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => (
  <nav style={{ background: "#333", padding: "1rem", color: "#fff" }}>
    <Link to="/" style={{ margin: "0 1rem", color: "#fff" }}>Home</Link>
    <Link to="/goal" style={{ margin: "0 1rem", color: "#fff" }}>Set Goal</Link>
    <Link to="/dashboard" style={{ margin: "0 1rem", color: "#fff" }}>Dashboard</Link>
    <Link to="/log" style={{ margin: "0 1rem", color: "#fff" }}>Activity Log</Link>
  </nav>
);

export default Navbar;
