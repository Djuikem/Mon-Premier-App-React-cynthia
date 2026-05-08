import { create } from 'zustand'; // 🧠 Bibliothèque d'état global

// 📦 Crée un "store" (mémoire partagée)
const useStore = create((set, get) => ({
  // 📊 DONNÉES INITIALES
  products: [],   // Liste des produits (vide au début)
  cart: [],       // Panier (vide au début)

  // ➕ ACTION: Ajouter un produit au panier
  addToCart: (product) => set((state) => {
    // 🔍 Vérifie si le produit existe déjà dans le panier
    const exists = state.cart.find((item) => item.id === product.id);
    
    if (exists) {
      // 🔄 Si oui → augmente la quantité
      return {
        cart: state.cart.map((item) =>
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        ),
      };
    }
    // 📥 Si non → ajoute le produit avec quantité = 1
    return { cart: [...state.cart, { ...product, quantity: 1 }] };
  }),

  // 🗑️ ACTION: Vider le panier
  clearCart: () => set({ cart: [] }),

  // 📡 ACTION: Charger les produits (simulation d'API)


//   loadProducts: async () => {
//     const fakeData = [
//         { 
//         id: 1, 
//         name: 'Casque Audio Premium', 
//         price: 59.99, 
//         image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
//         description: 'Casque haute qualité avec réduction de bruit'
//         },
//         { 
//         id: 2, 
//         name: 'Clavier Mécanique RGB', 
//         price: 89.99, 
//         image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=300&fit=crop',
//         description: 'Clavier gaming avec switches Cherry MX'
//         },
//         { 
//         id: 3, 
//         name: 'Souris Gaming Pro', 
//         price: 49.99, 
//         image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop',
//         description: 'Souris ergonomique 16000 DPI'
//         },
//         { 
//         id: 4, 
//         name: 'Écran 27" 4K', 
//         price: 299.99, 
//         image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=300&fit=crop',
//         description: 'Écran UHD avec technologie IPS'
//         },
//     ];
//     set({ products: fakeData });
//  },

  // 📡 ACTION: Charger les produits depuis une API réelle
  loadProducts: async () => {
    try {
      // 1️ Appel à l'API publique FakeStoreAPI
      const response = await fetch('https://fakestoreapi.com/products');
      
      // 2️ Vérifie que la réponse est OK (status 200-299)
      if (!response.ok) throw new Error(`Erreur HTTP: ${response.status}`);
      
      // 3️⃣ Convertit la réponse en JSON
      const data = await response.json();

      // 4️⃣ Adapte la structure de l'API à notre application
      // FakeStoreAPI utilise "title", nous utilisons "name"
      const mappedProducts = data.map(item => ({
        id: item.id,
        name: item.title,          // 🔄 Mapping: title → name
        price: item.price,
        description: item.description,
        image: item.image,
        category: item.category // ️ INDISPENSABLE pour les filtres
      }));

      // 5️⃣ Met à jour le store avec les produits réels
      set({ products: mappedProducts });
      
    } catch (error) {
      // ⚠️ Gestion d'erreur basique (affiche dans la console)
      console.error('❌ Échec du chargement des produits:', error);
      set({ products: [] }); // Fallback pour éviter un crash
    }
  },
}));

export default useStore; // 🪝 Exporte le hook pour l'utiliser partout