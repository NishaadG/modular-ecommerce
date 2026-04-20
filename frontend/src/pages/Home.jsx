import { useState, useEffect } from 'react';
import axios from 'axios';
import { useCart } from '../context/CartContext'; 

const Home = () => {
  // 1. THE FIX: We pull both addToCart AND userEmail from our global context
  const { addToCart, userEmail } = useCart(); 
  
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // 2. THE FEATURE: State to control our Product Details Modal
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Fetch the catalog
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/shop/products');
        setProducts(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Failed to load products", error);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // UNIT IV: The Silent Market Segmentation Tracker + Modal Trigger
  const handleProductClick = async (product) => {
    // A. Open the Product Details UI for the user
    setSelectedProduct(product);

    // B. Silently track the click in the background (Only if logged in!)
    if (!userEmail) {
      console.log("Silent Tracking Skipped: No buyer is logged in.");
      return; 
    }

    try {
      await axios.post('http://localhost:5000/api/shop/track', {
        email: userEmail,
        tags: product.categoryTags
      });
      console.log(`UNIT IV LOG: Market segment updated for [${product.categoryTags.join(', ')}]`);
    } catch (error) {
      console.error("Tracking failed", error);
    }
  };

  if (loading) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading Catalog...</div>;

  return (
    <div>
      <div className="glass-card" style={{ textAlign: 'center', marginBottom: '40px', background: 'linear-gradient(135deg, var(--bg-card) 0%, #0f172a 100%)' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>Minimalist Gear.</h1>
        <p style={{ color: 'var(--text-muted)' }}>Demonstrating Unit IV: Automated Market Research & Segmentation.</p>
      </div>

      <h2 style={{ marginBottom: '20px', borderBottom: '1px solid #333', paddingBottom: '10px' }}>Latest Drops</h2>

      {/* Product Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        {products.map((product) => (
          <div key={product._id} className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ height: '200px', background: '#000', borderRadius: '8px', marginBottom: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#333' }}>
              [ Product Image ]
            </div>
            <h3 style={{ margin: '0 0 10px 0' }}>{product.name}</h3>
            <p style={{ color: 'var(--text-muted)', flexGrow: 1, margin: '0 0 15px 0' }}>₹{product.price}</p>
            
            <button className="btn-primary" onClick={() => handleProductClick(product)}>
              View Details
            </button>
          </div>
        ))}
      </div>

      {/* NEW: Product Details Modal Overlay */}
      {selectedProduct && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', 
          background: 'rgba(0, 0, 0, 0.8)', backdropFilter: 'blur(5px)',
          display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000
        }}>
          <div className="glass-card" style={{ maxWidth: '500px', width: '90%', position: 'relative' }}>
            
            <button 
              onClick={() => setSelectedProduct(null)} 
              style={{ position: 'absolute', top: '15px', right: '15px', background: 'transparent', border: 'none', color: 'var(--firewall-red)', fontSize: '1.2rem', cursor: 'pointer' }}
            >
              ✖
            </button>

            <h2 style={{ color: 'var(--brand-primary)', marginTop: 0 }}>{selectedProduct.name}</h2>
            
            <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
              {selectedProduct.categoryTags.map((tag, idx) => (
                <span key={idx} style={{ background: '#334155', color: '#cbd5e1', padding: '3px 8px', borderRadius: '12px', fontSize: '0.8rem' }}>
                  {tag}
                </span>
              ))}
            </div>

            <p style={{ color: 'var(--text-light)', lineHeight: '1.6', marginBottom: '25px' }}>
              {selectedProduct.description}
            </p>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #333', paddingTop: '20px' }}>
              <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>₹{selectedProduct.price}</span>
              <button 
                className="btn-primary" 
                onClick={() => {
                  addToCart(selectedProduct);
                  setSelectedProduct(null); // Close modal after adding
                }}
              >
                Add to Cart
              </button>
            </div>
            
          </div>
        </div>
      )}

    </div>
  );
};

export default Home;