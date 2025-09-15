import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const response = await axios.post('http://localhost:8081/api/auth/login', { username, password });
      onLogin(response.data); // Token veya mesajı üst componente iletecek
      navigate('/select-ports'); // Başarılı girişte yönlendirme
    } catch (err) {
      setError('Kullanıcı adı veya şifre hatalı!');
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fff' }}>
      <div style={{ width: 360, padding: 32, borderRadius: 12, boxShadow: 'none', background: '#fff', border: '1px solid #ccc' }}>
        <img src="/hitit-logo.webp" alt="Hitit Logo" style={{ display: 'block', margin: '0 auto 28px auto', maxWidth: 220, maxHeight: 80 }} />
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 18 }}>
            <label style={{ display: 'block', marginBottom: 6, fontWeight: 500 }}>Kullanıcı Adı</label>
            <input type="text" value={username} onChange={e => setUsername(e.target.value)} required style={{ width: '100%', padding: 10, borderRadius: 6, border: '1px solid #ccc', fontSize: 16 }} />
          </div>
          <div style={{ marginBottom: 18 }}>
            <label style={{ display: 'block', marginBottom: 6, fontWeight: 500 }}>Şifre</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required style={{ width: '100%', padding: 10, borderRadius: 6, border: '1px solid #ccc', fontSize: 16 }} />
          </div>
          {error && <div style={{ color: 'red', marginBottom: 16, textAlign: 'center' }}>{error}</div>}
          <button type="submit" style={{ width: '100%', padding: 12, fontWeight: 'bold', background: '#e0e0e0', color: '#222', border: '1px solid #bbb', borderRadius: 6, fontSize: 16, letterSpacing: 1, marginTop: 8, transition: 'background 0.2s' }}
            onMouseOver={e => e.currentTarget.style.background = '#bdbdbd'}
            onMouseOut={e => e.currentTarget.style.background = '#e0e0e0'}
          >Giriş Yap</button>
        </form>
      </div>
    </div>
  );
};

export default Login; 