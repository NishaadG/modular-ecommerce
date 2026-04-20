import { useState } from 'react';
import axios from 'axios';
import { useCart } from '../context/CartContext'; // 1. Import our global memory

const Checkout = () => {
  // 2. Extract the actual cart data
  const { cart, getCartTotal, clearCart } = useCart(); 
  
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  
  const [status, setStatus] = useState('idle');
  const [secureToken, setSecureToken] = useState(null);
  const [bankRef, setBankRef] = useState(null);

  // 3. Calculate dynamic totals and item names
  const totalAmount = getCartTotal();
  const productNames = cart.map(item => item.name).join(', ');

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return alert("Your cart is empty!");
    
    setStatus('processing');

    try {
      const response = await axios.post('http://localhost:5000/api/payment/checkout', {
        email: "tester@blankthreads.com",
        productName: productNames, // Sends all items
        amount: totalAmount,       // Sends exact total
        cardNumber: cardNumber
      });

      setTimeout(() => {
        setSecureToken(response.data.paymentToken);
        setBankRef(response.data.bankReference); // Capture the bank routing ID
        setStatus('success');
        clearCart(); // Empty the cart on successful payment
      }, 1500); // 1.5s delay to show the "Bank Handshake" happening

    } catch (error) {
      console.error("Payment failed", error);
      setStatus('idle');
      alert("Transaction failed at the Bank Level. Check backend terminal logs.");
    }
  };

  if (cart.length === 0 && status !== 'success') {
    return <div className="glass-card" style={{ marginTop: '30px', textAlign: 'center' }}><h2>Cart is empty. Please add items to checkout.</h2></div>;
  }

  return (
    <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
      
      {/* LEFT SIDE: The Buyer's View */}
      <div className="glass-card" style={{ flex: '1', minWidth: '300px' }}>
        <h2 style={{ color: 'var(--brand-primary)', marginTop: 0 }}>Secure Checkout</h2>
        <p style={{ color: 'var(--text-muted)' }}>Complete your purchase of <strong>{cart.length} item(s)</strong>.</p>
        
        {status === 'success' ? (
          <div style={{ padding: '20px', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid var(--secure-green)', borderRadius: '8px', textAlign: 'center' }}>
            <h3 style={{ color: 'var(--secure-green)' }}>Payment Successful</h3>
            <p>Your order has been secured and funds are settling.</p>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Bank Reference: {bankRef}</p>
          </div>
        ) : (
          <form onSubmit={handleCheckout}>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', color: 'var(--text-muted)' }}>Card Number</label>
              <input 
                type="text" placeholder="Try starting with '9' to simulate fraud decline" required 
                value={cardNumber} onChange={(e) => setCardNumber(e.target.value)}
                style={{ width: '95%', padding: '10px', background: '#0f172a', color: 'white', border: '1px solid #333', borderRadius: '4px' }}
              />
            </div>
            
            <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', marginBottom: '5px', color: 'var(--text-muted)' }}>Expiry</label>
                <input type="text" placeholder="MM/YY" required value={expiry} onChange={(e) => setExpiry(e.target.value)} style={{ width: '90%', padding: '10px', background: '#0f172a', color: 'white', border: '1px solid #333', borderRadius: '4px' }} />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', marginBottom: '5px', color: 'var(--text-muted)' }}>CVV</label>
                <input type="text" placeholder="123" required value={cvv} onChange={(e) => setCvv(e.target.value)} style={{ width: '90%', padding: '10px', background: '#0f172a', color: 'white', border: '1px solid #333', borderRadius: '4px' }} />
              </div>
            </div>

            <button type="submit" className="btn-primary" style={{ width: '100%', background: status === 'processing' ? '#334155' : 'var(--brand-primary)' }} disabled={status === 'processing'}>
              {status === 'processing' ? 'Authorizing with Bank...' : `Pay ₹${totalAmount}`}
            </button>
          </form>
        )}
      </div>


    </div>
  );
};

export default Checkout;