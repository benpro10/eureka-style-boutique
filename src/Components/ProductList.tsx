import { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { toast } from 'react-toastify';

type Product = {
  id: string;
  nom: string;
  description: string;
  prix_vente: number;
  devise: string;
  quantite_en_stock: number;
};

export default function ListeProduits() {
  const [products, setProducts] = useState<Product[]>([]);
  const [produitEnEdition, setProduitEnEdition] = useState<Product | null>(null);
  const [nom, setNom] = useState('');
  const [description, setDescription] = useState('');
  const [prix, setPrix] = useState<number | ''>('');
  const [quantite, setQuantite] = useState<number | ''>('');
  const [devise, setDevise] = useState('USD');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    async function fetchProducts() {
      const { data, error } = await supabase.from('produits').select('*');
      if (error) console.error('Erreur chargement :', error.message);
      else setProducts(data as Product[]);
    }

    fetchProducts();
  }, []);

  async function supprimerProduit(id: string) {
    const { error } = await supabase.from('produits').delete().eq('id', id);
    if (!error) {
      setProducts(products.filter((p) => p.id !== id));
      toast.warn('🗑️ Produit supprimé');
    }
  }

  async function modifierProduit() {
    if (!produitEnEdition || !nom || !description || prix === '' || quantite === '') return;

    const { error } = await supabase
      .from('produits')
      .update({ nom, description, prix_vente: prix, devise, quantite_en_stock: quantite })
      .eq('id', produitEnEdition.id);

    if (!error) {
      const updated = products.map((p) =>
        p.id === produitEnEdition.id ? { ...p, nom, description, prix_vente: prix, devise, quantite_en_stock: quantite } : p
      );
      setProducts(updated);
      toast.info('✏️ Produit modifié');
      resetForm();
    }
  }

  function remplirFormulaire(p: Product) {
    setProduitEnEdition(p);
    setNom(p.nom);
    setDescription(p.description);
    setPrix(p.prix_vente);
    setQuantite(p.quantite_en_stock);
    setDevise(p.devise);
  }

  function resetForm() {
    setProduitEnEdition(null);
    setNom('');
    setDescription('');
    setPrix('');
    setQuantite('');
    setDevise('USD');
  }

  // 🔍 Filtrage par recherche
  const produitsFiltres = products.filter((p) =>
    p.nom.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 📄 Pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const produitsAffiches = produitsFiltres.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(produitsFiltres.length / itemsPerPage);

  return (
    <div>
      <h2>Liste des produits</h2>

      <input
        type="text"
        placeholder="Rechercher par nom"
        value={searchTerm}
        onChange={(e) => {
          setSearchTerm(e.target.value);
          setCurrentPage(1); // reset page on search
        }}
      />
      <br />

      <ul>
        {produitsAffiches.map((p, index) => (
          <li key={p.id}>
            <strong>{indexOfFirstItem + index + 1}. {p.nom}</strong> — {p.description} — {p.prix_vente} {p.devise} — Stock: {p.quantite_en_stock}
            <button onClick={() => remplirFormulaire(p)} style={{ marginLeft: '1rem' }}>Modifier</button>
            <button onClick={() => supprimerProduit(p.id)} style={{ marginLeft: '0.5rem', color: 'red' }}>Supprimer</button>
          </li>
        ))}
      </ul>

      {/* 📄 Pagination controls */}
      <div style={{ marginTop: '1rem' }}>
        <button disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)}>Précédent</button>
        <span style={{ margin: '0 1rem' }}>Page {currentPage} / {totalPages}</span>
        <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(currentPage + 1)}>Suivant</button>
      </div>

      {produitEnEdition && (
        <div>
          <h3>Modifier le produit</h3>
          <input type="text" value={nom} onChange={(e) => setNom(e.target.value)} />
          <br />
          <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} />
          <br />
          <input type="number" value={prix} onChange={(e) => setPrix(Number(e.target.value))} />
          <br />
          <select value={devise} onChange={(e) => setDevise(e.target.value)}>
            <option value="USD">USD</option>
            <option value="CDF">CDF</option>
          </select>
          <br />
          <input type="number" value={quantite} onChange={(e) => setQuantite(Number(e.target.value))} />
          <br />
          <button onClick={modifierProduit}>Enregistrer</button>
          <button onClick={resetForm} style={{ marginLeft: '1rem' }}>Annuler</button>
        </div>
      )}
    </div>
  );
}
