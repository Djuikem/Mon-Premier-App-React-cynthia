import useStore from '../store/useStore';
import { Link } from 'react-router-dom';

function CartPage() {
  // ✅ Sélecteurs séparés pour éviter la boucle infinie
  const cart = useStore((state) => state.cart);
  const clearCart = useStore((state) => state.clearCart);

  // 🧮 Calcul du total (dérivé, pas stocké dans le state)
  const total = cart.reduce((sum, item) => 
    sum + item.price * item.quantity, 0
  );

  if (cart.length === 0) {
    return (
      <main className="cart-page" style={{ padding: '2rem' }}>
        <h2>Votre panier est vide</h2>
        <Link to="/">← Retour à la boutique</Link>
      </main>
    );
  }

  return (
    <main className="cart-page" style={{ padding: '2rem' }}>
      <h2>Panier ({cart.length} article{cart.length > 1 ? 's' : ''})</h2>
      <ul style={{ margin: '1rem 0', listStyle: 'none', padding: 0 }}>
        {cart.map((item) => (
          <li key={item.id} style={{ padding: '0.5rem 0', borderBottom: '1px solid #eee' }}>
            {item.name} × {item.quantity} = {(item.price * item.quantity).toFixed(2)} €
          </li>
        ))}
      </ul>
      <h3>Total : {total.toFixed(2)} €</h3>
      <div style={{ marginTop: '1rem' }}>
        <button 
          onClick={clearCart}
          style={{ 
            background: '#ef4444', 
            color: 'white', 
            border: 'none', 
            padding: '0.6rem 1.2rem', 
            borderRadius: '6px', 
            cursor: 'pointer',
            marginRight: '1rem'
          }}
        >
          Vider le panier
        </button>
        <Link to="/">← Continuer les achats</Link>
      </div>
    </main>
  );
}

export default CartPage;