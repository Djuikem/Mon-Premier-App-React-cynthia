import { Link } from 'react-router-dom';
import useStore from '../store/useStore';

function Navbar() {
  // ✅ Sélecteur simple pour le compteur
  const cartCount = useStore((state) => 
    state.cart.reduce((total, item) => total + item.quantity, 0)
  );

  return (
    <nav className="navbar" style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      padding: '1rem 2rem', 
      background: '#fff',
      borderRadius: '8px',
      marginBottom: '2rem',
      boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
    }}>
      <Link to="/" style={{ textDecoration: 'none', color: '#1f2937', fontWeight: 'bold' }}>
        🏪 Ma Boutique
      </Link>
      <div>
        <Link to="/" style={{ marginRight: '1.5rem', textDecoration: 'none', color: '#1f2937' }}>
          Accueil
        </Link>
        <Link to="/cart" style={{ textDecoration: 'none', color: '#1f2937' }}>
          🛒 Panier
          {cartCount > 0 && (
            <span style={{ 
              background: '#2563eb', 
              color: 'white', 
              padding: '0.15rem 0.45rem', 
              borderRadius: '99px', 
              fontSize: '0.75rem',
              marginLeft: '0.3rem'
            }}>
              {cartCount}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;