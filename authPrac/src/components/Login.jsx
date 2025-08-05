import { useState } from "react";
import {useNavigate} from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
// import axios from 'axios';
import api from '../api/axiosInstance'

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const {login} = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try{
        const res = await api.post('http://localhost:5000/login', {email,password});
        login(res.data); // res.data should include user info + token
        navigate('/dashboard');
        }
        catch(error){
         alert('Login failed: ' + (error.response?.data?.msg || error.message));
        }
    }

  return (
     <form onSubmit={handleSubmit}>
        <input value={email} onChange={(e)=> setEmail(e.target.value)} placeholder="Email"/>
        <input value={password} onChange={(e)=> setPassword(e.target.value)} placeholder="Password"/>
        <button type="submit">Login</button>
     </form>
  );
}

