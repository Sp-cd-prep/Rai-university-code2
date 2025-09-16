import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";

const UserRoute = () => {
  return (
    <div>
      <Router>
        <Link to="/">Home</Link>
        <Link to="/register">Sign-Up</Link>
        <Link to="/login">Sign-In</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </Router>
    </div>
  );
};

export default UserRoute;
