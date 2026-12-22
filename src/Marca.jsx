import { LayoutGrid } from 'lucide-react';

export default function Marca({ grande }) {
  return (
    <div className={grande ? 'marca grande' : 'marca'}>
      <span><LayoutGrid size={grande ? 34 : 19} strokeWidth={2.5} /></span>
      <h1>Matoba <em>Painel</em></h1>
    </div>
  );
}
