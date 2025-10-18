import { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const [userEmail, setUserEmail] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
  supabase.auth.getSession().then(({ data }) => {
    const email = data.session?.user?.email;
    if (!email) navigate('/auth');
    else setUserEmail(email);
  });
}, []);


  async function handleLogout() {
    await supabase.auth.signOut();
    navigate('/auth');
  }

  return (
    <div>
      <h2>Bienvenue, {userEmail}</h2>
      <button onClick={handleLogout}>Se déconnecter</button>
    </div>
  );
}
