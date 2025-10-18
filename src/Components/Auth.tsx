import { useState } from 'react';
import { supabase } from '../supabaseClient';
import { useNavigate } from 'react-router-dom';

export default function Auth() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  async function handleSignup() {
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) alert('Erreur inscription : ' + error.message);
    else alert('✅ Inscription réussie !');
  }

  async function handleLogin() {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) alert('Erreur connexion : ' + error.message);
    else navigate('/dashboard');
  }

  return (
    <div>
      <h2>Connexion / Inscription</h2>
      <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <br />
      <input type="password" placeholder="Mot de passe" value={password} onChange={(e) => setPassword(e.target.value)} />
      <br />
      <button onClick={handleLogin}>Se connecter</button>
      <button onClick={handleSignup} style={{ marginLeft: '1rem' }}>S’inscrire</button>
    </div>
  );
}
