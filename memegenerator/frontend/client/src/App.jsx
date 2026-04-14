import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./assets/login";
import Register from "./assets/register";
import Dashboard from "./assets/dashboard";
import ProtectedRoute from "./assets/ProtectedRoute";
import Navbar from "./components/Navbar";
import CreateMeme from "./assets/CreateMeme";
import EditMeme from "./assets/EditMeme";
import MemeDetails from "./assets/MemeDetails";

const App = () => {
  return (
    <Router>
      <div className="app-layout">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/meme/:id"
              element={
                <ProtectedRoute>
                  <MemeDetails />
                </ProtectedRoute>
              }
            />
            <Route
              path="/create-meme"
              element={
                <ProtectedRoute>
                  <CreateMeme />
                </ProtectedRoute>
              }
            />
            <Route
              path="/edit-meme/:id"
              element={
                <ProtectedRoute>
                  <EditMeme />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
