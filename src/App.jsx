import { useEffect, useState } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { collection, onSnapshot } from 'firebase/firestore';
import Login from './Login.jsx';
import Painel from './Painel.jsx';
import { auth, db, usaNuvem } from './firebase';
import { resumosDeExemplo } from './demo';

// Só leitura: cada app grava o próprio resumo em painel/{uid}/apps/{app}.
function Nuvem({ uid }) {
  const [resumos, setResumos] = useState(null);
  const [erro, setErro] = useState('');
  useEffect(() => onSnapshot(
    collection(db, 'painel', uid, 'apps'),
    (s) => { setErro(''); setResumos(Object.fromEntries(s.docs.map((d) => [d.id, d.data()]))); },
    (e) => {
      setResumos({});
      setErro(e.code === 'permission-denied'
        ? 'O banco de dados ainda não liberou o acesso do painel para esta conta.'
        : 'Não foi possível acessar o banco de dados. Tente de novo em instantes.');
    },
  ), [uid]);
  return <Painel resumos={resumos || {}} carregando={!resumos} erro={erro} onSair={() => signOut(auth)} />;
}

function ComLogin() {
  const [usuario, setUsuario] = useState(undefined);
  useEffect(() => onAuthStateChanged(auth, setUsuario), []);
  if (usuario === undefined) return null;
  return usuario ? <Nuvem key={usuario.uid} uid={usuario.uid} /> : <Login />;
}

export default function App() {
  return usaNuvem ? <ComLogin /> : <Painel resumos={resumosDeExemplo()} />;
}
