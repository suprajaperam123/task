import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import SignupForm from "./components/SignupForm";
import LoginForm from "./components/LoginForm";
import ProductList from "./components/ProductList";
import ProtectedRoute from "./components/ProtectedRoute";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


const App = () => {
  return (
    <div>
     <Routes>
  <Route path="/" element={<Navigate to="/signup" replace />} />
  <Route path="/signup" element={<SignupForm />} />
  <Route path="/login" element={<LoginForm />} />
  <Route
    path="/products"
    element={
      <ProtectedRoute>
        <ProductList />
      </ProtectedRoute>
    }
  />
</Routes>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default App;
