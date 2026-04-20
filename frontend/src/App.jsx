import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import axios from 'axios';
import './index.css';
import Auth from './pages/Auth';
// --- IMPORT PAGES & CONTEXT ---
import Home from './pages/Home';
import Checkout from './pages/Checkout';
import Cart from './pages/Cart';
import { CartProvider, useCart } from './context/CartContext';

// --- ADMIN DASHBOARD PLACEHOLDER ---
// --- UNIT IV: ADMIN DASHBOARD (E-Advertising Control Center) ---
import { useEffect } from 'react'; // Make sure to add useEffect to your react imports at the very top of App.jsx if it isn't there!

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [emailStatus, setEmailStatus] = useState('');

  // Fetch the segmented user data
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/admin/users');
        setUsers(response.data);
      } catch (error) {
        console.error("Failed to load users", error);
      }
    };
    fetchUsers();
  }, []);

  const handleSendEmail = async (email) => {
    setEmailStatus(`Dispatching campaign to ${email}...`);
    try {
      await axios.post('http://localhost:5000/api/admin/retarget', { targetEmail: email });
      setEmailStatus(`Success! Campaign sent to ${email}`);
      setTimeout(() => setEmailStatus(''), 4000);
    } catch (error) {
      setEmailStatus(`Failed to send to ${email}`);
    }
  };

  return (
    <div className="glass-card" style={{ marginTop: '30px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #333', paddingBottom: '15px', marginBottom: '20px' }}>
        <h2 style={{ color: 'var(--secure-green)', margin: 0 }}>E-Business Admin Console</h2>
        <span style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--secure-green)', padding: '5px 10px', borderRadius: '4px', fontSize: '0.85rem' }}>
          Unit IV: Active
        </span>
      </div>

      <p style={{ color: 'var(--text-muted)' }}>Monitor automated market segmentation and trigger targeted E-Advertising campaigns.</p>
      
      {emailStatus && (
        <div style={{ background: 'var(--brand-primary)', color: 'white', padding: '10px', borderRadius: '4px', marginBottom: '20px', textAlign: 'center', fontWeight: 'bold' }}>
          {emailStatus}
        </div>
      )}

      {/* Segmented Users Table */}
      <div style={{ background: '#0f172a', borderRadius: '8px', overflow: 'hidden', border: '1px solid #333' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: '#1e293b', borderBottom: '1px solid #333' }}>
              <th style={{ padding: '15px' }}>Buyer Email</th>
              <th style={{ padding: '15px' }}>Market Segmentation (Interests)</th>
              <th style={{ padding: '15px', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user._id} style={{ borderBottom: '1px solid #333' }}>
                <td style={{ padding: '15px', fontWeight: 'bold' }}>{user.email}</td>
                <td style={{ padding: '15px' }}>
                  {user.interests.length > 0 ? (
                    <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                      {user.interests.map((tag, idx) => (
                        <span key={idx} style={{ background: '#334155', color: '#cbd5e1', padding: '3px 8px', borderRadius: '12px', fontSize: '0.8rem' }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span style={{ color: '#64748b', fontStyle: 'italic' }}>No data collected yet</span>
                  )}
                </td>
                <td style={{ padding: '15px', textAlign: 'right' }}>
                  <button 
                    onClick={() => handleSendEmail(user.email)}
                    style={{ background: 'transparent', border: '1px solid var(--secure-green)', color: 'var(--secure-green)', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', transition: 'all 0.2s' }}
                    onMouseOver={(e) => { e.target.style.background = 'var(--secure-green)'; e.target.style.color = 'black'; }}
                    onMouseOut={(e) => { e.target.style.background = 'transparent'; e.target.style.color = 'var(--secure-green)'; }}
                  >
                    Trigger Email Ad
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// --- EXTRACTED NAVBAR (Allows us to use the Cart Context for the badge) ---
// --- EXTRACTED NAVBAR ---
const NavBar = ({ adminToken, handleLogout }) => {
  // Pull in the cart array AND the new user authentication data
  const { cart, userEmail, logoutContext } = useCart(); 

  return (
    <nav style={{ padding: '20px 40px', background: 'rgba(15, 23, 42, 0.9)', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 100, backdropFilter: 'blur(10px)' }}>
      <div style={{ fontSize: '1.5rem', fontWeight: '800' }}>Blank <span style={{ color: 'var(--brand-primary)' }}>Threads.</span></div>
      
      <div style={{ display: 'flex', gap: '30px', alignItems: 'center', fontWeight: '600' }}>
        <Link to="/" style={{ color: 'var(--text-light)', textDecoration: 'none' }}>Shop</Link>
        
        {/* Dynamic Cart Link with Item Count Badge */}
        <Link to="/cart" style={{ color: 'var(--text-light)', textDecoration: 'none', position: 'relative' }}>
          Cart
          {cart.length > 0 && (
            <span style={{ position: 'absolute', top: '-10px', right: '-20px', background: 'var(--brand-primary)', color: '#fff', fontSize: '0.7rem', padding: '2px 6px', borderRadius: '10px' }}>
              {cart.length}
            </span>
          )}
        </Link>

        {/* --- NEW: BUYER AUTHENTICATION UI --- */}
        {userEmail ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', borderLeft: '1px solid #333', paddingLeft: '15px' }}>
            <span style={{ color: 'var(--brand-primary)', fontSize: '0.9rem' }}>
              Hi, {userEmail.split('@')[0]}!
            </span>
            <button onClick={logoutContext} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontWeight: 'bold' }}>
              Logout
            </button>
          </div>
        ) : (
          <div style={{ borderLeft: '1px solid #333', paddingLeft: '15px' }}>
            <Link to="/auth" style={{ color: 'var(--text-light)', textDecoration: 'none' }}>Buyer Login</Link>
          </div>
        )}
        
        {/* --- EXISTING: ADMIN AUTHENTICATION UI --- */}
        {adminToken ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', borderLeft: '1px solid var(--secure-green)', paddingLeft: '15px' }}>
            <Link to="/admin" style={{ color: 'var(--secure-green)', textDecoration: 'none' }}>[ Console ]</Link>
            <button onClick={handleLogout} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontWeight: 'bold' }}>
              Exit Console
            </button>
          </div>
        ) : (
          <div style={{ borderLeft: '1px solid #333', paddingLeft: '15px' }}>
             <Link to="/admin-login" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.8rem' }}>Admin Access</Link>
          </div>
        )}
      </div>
    </nav>
  );
};

// --- MAIN APP COMPONENT ---
function App() {
  // Authentication State
  const [adminToken, setAdminToken] = useState(localStorage.getItem('adminToken') || null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/auth/admin-login', { email, password });
      const token = response.data.token;
      localStorage.setItem('adminToken', token);
      setAdminToken(token);
      setError('');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setAdminToken(null);
  };

  // Admin Login Screen Component
  const AdminLogin = () => (
    <div className="glass-card" style={{ maxWidth: '400px', margin: '50px auto' }}>
      <h2 style={{ color: 'var(--firewall-red)' }}>Restricted Area</h2>
      {error && <p style={{ color: 'red', fontSize: '0.9rem' }}>{error}</p>}
      <form onSubmit={handleLogin}>
        <input 
          type="email" placeholder="Admin Email" required
          value={email} onChange={(e) => setEmail(e.target.value)}
          style={{ width: '100%', padding: '10px', marginBottom: '10px', background: '#333', color: 'white', border: 'none', borderRadius: '4px' }}
        />
        <input 
          type="password" placeholder="Password" required
          value={password} onChange={(e) => setPassword(e.target.value)}
          style={{ width: '100%', padding: '10px', marginBottom: '10px', background: '#333', color: 'white', border: 'none', borderRadius: '4px' }}
        />
        <button type="submit" className="btn-primary" style={{ width: '100%', background: 'var(--firewall-red)' }}>Verify Credentials</button>
      </form>
    </div>
  );

  return (
    <CartProvider> {/* Unit IV: Wraps app to track cart data globally */}
      <Router>
        <NavBar adminToken={adminToken} handleLogout={handleLogout} />
        
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/admin-login" element={adminToken ? <Navigate to="/admin" /> : <AdminLogin />} />
            <Route path="/admin" element={adminToken ? <AdminDashboard /> : <Navigate to="/admin-login" />} />
            <Route path="/auth" element={<Auth />} />
          </Routes>
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;