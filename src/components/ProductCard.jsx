import useStore from '../store/useStore'; // 📥 Accès au store pour ajouter au panier

// 🎨 Composant qui reçoit un "product" en paramètre
function ProductCard({ product }) {
  // 🪝 Récupère la fonction "addToCart" du store
  const addToCart = useStore((state) => state.addToCart);

  return (
    <div className="product-card">
      {/* 🖼️ Image du produit */}
      <img src={product.image} alt={product.name} />
      
      {/* 🏷️ Nom du produit */}
      <h3>{product.name}</h3>
      
      {/* 💰 Prix formaté avec 2 décimales */}
      <p>{product.price.toFixed(2)} €</p>

      {/* 🔘 Bouton qui appelle addToCart au clic */}
      <button onClick={() => addToCart(product)}>
        Ajouter au panier
      </button>
    </div>
  );
}

export default ProductCard; // 📤 Export pour utilisation dans HomePage