import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Auth from './Components/Auth';
import Dashboard from './Components/Dashboard';
import AjouterProduit from './Components/AddProducts';
import ListeProduits from './Components/ProductList';
import { ToastContainer } from 'react-toastify';

function App() {
  return (
    <Router>
      <nav>
        <Link to="/auth">Connexion</Link> | 
        <Link to="/ajouter">Ajouter</Link> | 
        <Link to="/produits">Produits</Link> | 
        <Link to="/dashboard">Dashboard</Link>
      </nav>

      <Routes>
        <Route path="/auth" element={<Auth />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/ajouter" element={<AjouterProduit />} />
        <Route path="/produits" element={<ListeProduits />} />
      </Routes>

      <ToastContainer />
    </Router>
  );
}

export default App;
