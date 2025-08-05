import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './components/Login'
import {ProtectedRoute} from './components/ProtectedRoute';
import Dashboard from './components/Dashboard';
import AdminPage from './components/adminPage';
import LandingPage from './components/LandingPage';
import './App.css'

function App() {
  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute role="admin"><AdminPage /></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>  
    </>
  )
}

export default App
