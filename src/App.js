import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UserList from "./pages/ListUsers";
import UserDetails from "./pages/UserDetail";

const App = () => {
  return (
      <Router>
        <div className="min-h-screen bg-gray-100 p-6">
          <Routes>
            <Route path="/" element={<UserList />} />
            <Route path="/user/:id" element={<UserDetails />} />
          </Routes>
        </div>
      </Router>
  );
};

export default App;
