import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const { loginContext } = useCart();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
    
    try {
      const response = await axios.post(`http://localhost:5000${endpoint}`, { email, password });
      loginContext(response.data.email, response.data.token);
      navigate('/'); // Send them back to the shop
    } catch (err) {
      setError(err.response?.data?.error || "Authentication failed");
    }
  };

  return (
    <div className="glass-card" style={{ maxWidth: '400px', margin: '50px auto', textAlign: 'center' }}>
      <h2 style={{ color: 'var(--brand-primary)' }}>{isLogin ? 'Buyer Login' : 'Create Account'}</h2>
      {error && <p style={{ color: 'var(--firewall-red)', fontSize: '0.9rem' }}>{error}</p>}
      
      <form onSubmit={handleSubmit}>
        <input 
          type="email" placeholder="Email Address" required value={email} onChange={(e) => setEmail(e.target.value)}
          style={{ width: '90%', padding: '10px', marginBottom: '15px', background: '#0f172a', color: 'white', border: '1px solid #333', borderRadius: '4px' }}
        />
        <input 
          type="password" placeholder="Password" required value={password} onChange={(e) => setPassword(e.target.value)}
          style={{ width: '90%', padding: '10px', marginBottom: '20px', background: '#0f172a', color: 'white', border: '1px solid #333', borderRadius: '4px' }}
        />
        <button type="submit" className="btn-primary" style={{ width: '95%' }}>
          {isLogin ? 'Sign In' : 'Register'}
        </button>
      </form>

      <p style={{ marginTop: '20px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
        {isLogin ? "Don't have an account? " : "Already have an account? "}
        <span style={{ color: 'var(--brand-primary)', cursor: 'pointer' }} onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? 'Sign Up' : 'Log In'}
        </span>
      </p>
    </div>
  );
};

export default Auth;