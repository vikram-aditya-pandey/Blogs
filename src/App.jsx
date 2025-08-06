import React from 'react';
import { Routes, Route } from 'react-router-dom';
import BlogView from "./pages/BlogView";
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CreateBlog from './pages/CreateBlog'; 
import Navbar from './components/Navbar';
import { AuthProvider } from './context/AuthContext'; 

function App() {
  return (
    <AuthProvider> 
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/create" element={<CreateBlog />} />
        <Route path="/blog/:id" element={<BlogView />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;





