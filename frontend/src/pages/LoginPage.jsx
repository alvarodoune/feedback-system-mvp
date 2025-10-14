import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../utils/api';

export default function LoginPage(){
  const [email, setEmail] = useState('admin@demo.com');
  const [password, setPassword] = useState('admin123');
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      navigate('/admin/dashboard');
    } catch (err) {
      console.error(err);
      alert('Login fallido');
    }
  };

  return (
    <form onSubmit={submit} style={{maxWidth:400, margin:'60px auto', display:'flex', flexDirection:'column', gap:8}}>
      <h2>Admin Login</h2>
      <input value={email} onChange={e => setEmail(e.target.value)} placeholder="email" />
      <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="password" />
      <button type="submit">Entrar</button>
    </form>
  );
}
