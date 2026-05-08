import { useState, useEffect, useMemo } from 'react';
import useStore from '../store/useStore';
import ProductCard from '../components/ProductCard';

function HomePage() {
  //  État global (produits + chargement)
  const products = useStore((state) => state.products);
  const loadProducts = useStore((state) => state.loadProducts);

  // 🎛️ États locaux (filtres UI uniquement)
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // 📡 Chargement des produits au montage du composant
  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  // 🏷️ Extraction dynamique des catégories depuis l'API
  const categories = useMemo(() => {
    if (products.length === 0) return ['all'];
    const uniqueCats = new Set(products.map(p => p.category));
    return ['all', ...uniqueCats];
  }, [products]);

  // 🔍 Filtrage optimisé (se recalcul seulement si les dépendances changent)
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchCategory = selectedCategory === 'all' || product.category === selectedCategory;
      return matchSearch && matchCategory;
    });
  }, [products, searchTerm, selectedCategory]);

  // ⏳ Affichage pendant le chargement
  if (products.length === 0) {
    return <p style={{ padding: '2rem', textAlign: 'center' }}>Chargement des produits...</p>;
  }

  return (
    <main className="home-page" style={{ padding: '0 2rem' }}>
      <h1 style={{ marginBottom: '1.5rem' }}>Nos Produits</h1>

      {/* 🔍 Barre de recherche & Filtre catégorie */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="🔍 Rechercher un produit..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ flex: 1, padding: '0.75rem', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1rem' }}
        />
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1rem', minWidth: '180px' }}
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>
              {cat === 'all' ? '📦 Toutes catégories' : `🏷️ ${cat.charAt(0).toUpperCase() + cat.slice(1)}`}
            </option>
          ))}
        </select>
      </div>

      {/* 📦 Résultats filtrés */}
      {filteredProducts.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#666', padding: '2rem' }}>
          Aucun produit ne correspond à votre recherche.
        </p>
      ) : (
        <div className="product-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem' }}>
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}

export default HomePage;