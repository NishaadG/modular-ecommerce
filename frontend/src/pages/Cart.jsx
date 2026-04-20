import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cart, removeFromCart, getCartTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div className="glass-card" style={{ textAlign: 'center', marginTop: '40px' }}>
        <h2>Your Cart is Empty</h2>
        <p style={{ color: 'var(--text-muted)' }}>Looks like you haven't added any gear yet.</p>
        <Link to="/" className="btn-primary" style={{ display: 'inline-block', marginTop: '20px', textDecoration: 'none' }}>
          Back to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="glass-card" style={{ marginTop: '20px' }}>
      <h2 style={{ borderBottom: '1px solid #333', paddingBottom: '10px' }}>Review Your Cart</h2>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' }}>
        {cart.map((item, index) => (
          <div key={index} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#0f172a', padding: '15px', borderRadius: '8px' }}>
            <div>
              <h3 style={{ margin: '0 0 5px 0' }}>{item.name}</h3>
              <span style={{ color: 'var(--text-muted)' }}>{item.categoryTags.join(', ')}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <span style={{ fontWeight: 'bold', fontSize: '1.2rem', color: 'var(--brand-primary)' }}>₹{item.price}</span>
              <button 
                onClick={() => removeFromCart(index)}
                style={{ background: 'transparent', border: '1px solid var(--firewall-red)', color: 'var(--firewall-red)', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '30px', paddingTop: '20px', borderTop: '1px solid #333', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3>Total: <span style={{ color: 'var(--secure-green)' }}>₹{getCartTotal()}</span></h3>
        <Link to="/checkout" className="btn-primary" style={{ textDecoration: 'none' }}>
          Proceed to Secure Checkout
        </Link>
      </div>
    </div>
  );
};

export default Cart;