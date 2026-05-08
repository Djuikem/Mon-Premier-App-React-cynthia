import { BrowserRouter, Routes, Route } from 'react-router-dom'; // 🗺️ Système de navigation
import HomePage from './pages/HomePage';                         // 🏠 Page d'accueil
import CartPage from './pages/CartPage';                         // 🛒 Page panier
import Navbar from './components/Navbar';                        // 🔝 Menu de navigation

function App() {
  return (
    // 🌐 Active le routing (gestion des URLs)
    <BrowserRouter>
      
      {/* 🔝 Menu toujours visible, peu importe la page */}
      <Navbar />

      {/* 🛣️ Définit toutes les routes possibles */}
      <Routes>
        {/* Quand URL = "/" → affiche HomePage */}
        <Route path="/" element={<HomePage />} />

        {/* Quand URL = "/cart" → affiche CartPage */}
        <Route path="/cart" element={<CartPage />} />

        {/* ⚠️ Page 404 pour toute URL inconnue */}
        <Route path="*" element={<h2>Page non trouvée</h2>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App; // 📤 Rend le composant utilisable ailleurs