import { useState } from 'react';
import { supabase } from '../supabaseClient';
import { toast } from 'react-toastify';

export default function AjouterProduit() {
  const [nom, setNom] = useState('');
  const [description, setDescription] = useState('');
  const [prix, setPrix] = useState<number | ''>('');
  const [quantite, setQuantite] = useState<number | ''>('');
  const [devise, setDevise] = useState('USD');

  async function ajouterProduit() {
    if (!nom || !description || prix === '' || quantite === '') return;

    const nouveauProduit = {
      nom,
      description,
      prix_vente: prix,
      devise,
      quantite_en_stock: quantite,
      date_arrivage: new Date().toISOString(),
    };

    const { error } = await supabase.from('produits').insert([nouveauProduit]);

    if (error) {
      console.error('Erreur insertion :', error.message);
    } else {
      toast.success('✅ Produit ajouté avec succès');
      setNom('');
      setDescription('');
      setPrix('');
      setQuantite('');
      setDevise('USD');
    }
  }

  return (
    <div>
      <h2>Ajouter un produit</h2>
      <input type="text" placeholder="Nom" value={nom} onChange={(e) => setNom(e.target.value)} />
      <br />
      <input type="text" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
      <br />
      <input type="number" placeholder="Prix" value={prix} onChange={(e) => {
        const val = Number(e.target.value);
        if (val >= 0 || e.target.value === '') setPrix(val);
      }} />
      <br />
      <select value={devise} onChange={(e) => setDevise(e.target.value)}>
        <option value="USD">USD</option>
        <option value="CDF">CDF</option>
      </select>
      <br />
      <input type="number" placeholder="Quantité" value={quantite} onChange={(e) => {
        const val = Number(e.target.value);
        if (val >= 0 || e.target.value === '') setQuantite(val);
      }} />
      <br />
      <button onClick={ajouterProduit}>Ajouter</button>
    </div>
  );
}
