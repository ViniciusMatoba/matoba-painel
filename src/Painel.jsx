import { useEffect, useState } from 'react';
import { Check, ChevronRight, Dumbbell, Eye, EyeOff, LogOut, TriangleAlert, Wallet } from 'lucide-react';
import Marca from './Marca.jsx';
import Versao from './Versao.jsx';
import Instalar from './Instalar.jsx';
import { avisos, diaMes, duracao, hoje, idadeEmDias, lerFinancas, lerFit, reais } from './calculos';

const APPS = {
  financas: 'https://viniciusmatoba.github.io/matobafinancias/',
  fit: 'https://viniciusmatoba.github.io/matoba-fit/',
};
// Mesma chave do "olho" do Finanças: esconder lá também esconde aqui.
const CHAVE_VALORES = 'matoba:values-visible';

const quando = (iso) => new Date(iso).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });

function Cabecalho({ app, titulo, Icone, atualizadoEm }) {
  return (
    <a className="cartao-topo" href={APPS[app]}>
      <span className={`selo ${app}`}><Icone size={18} /></span>
      <div>
        <h2>{titulo}</h2>
        <span className="fraco">{atualizadoEm ? `atualizado em ${quando(atualizadoEm)}` : 'sem resumo ainda'}</span>
      </div>
      <span className="abrir">Abrir <ChevronRight size={16} /></span>
    </a>
  );
}

const semResumo = (nome) => <p className="fraco">Abra o {nome} uma vez para o resumo aparecer aqui.</p>;

export default function Painel({ resumos, carregando, erro, onSair }) {
  // Recalcula o "hoje" quando a pessoa volta para o app.
  const [dia, setDia] = useState(hoje);
  useEffect(() => {
    const atualizar = () => setDia(hoje());
    document.addEventListener('visibilitychange', atualizar);
    return () => document.removeEventListener('visibilitychange', atualizar);
  }, []);
  const [esconder, setEsconder] = useState(() => localStorage.getItem(CHAVE_VALORES) === 'false');
  const alternar = () => {
    localStorage.setItem(CHAVE_VALORES, String(esconder));
    setEsconder(!esconder);
  };
  const v = (n) => (esconder ? '•••' : reais(n));

  const financas = lerFinancas(resumos.financas, dia);
  const fit = lerFit(resumos.fit, dia);
  const idade = (r) => (r?.atualizadoEm ? idadeEmDias(r.atualizadoEm, dia) : 0);
  const atencao = avisos({ financas, fit, idades: { financas: idade(resumos.financas), fit: idade(resumos.fit) } }, dia, esconder);
  const orc = financas?.orcamento;

  return (
    <>
      <header>
        <Marca />
        <div className="acoes">
          <button className="icone" aria-label={esconder ? 'Mostrar valores' : 'Esconder valores'} onClick={alternar}>{esconder ? <EyeOff size={19} /> : <Eye size={19} />}</button>
          {onSair && <button className="icone" aria-label="Sair da conta" onClick={() => window.confirm('Sair da conta? Isso também sai do Finanças e do Fit neste navegador.') && onSair()}><LogOut size={19} /></button>}
        </div>
      </header>

      <main>
        <Instalar />
        {erro && <p className="aviso" role="alert">{erro}</p>}
        {carregando ? <p className="fraco">Carregando...</p> : (
          <>
            {atencao.length > 0 && (
              <section className="card atencao">
                <h2><TriangleAlert size={17} /> Atenção</h2>
                {atencao.map((a) => <a key={a.texto} href={APPS[a.app]} className={a.grave ? 'item grave' : 'item'}>{a.texto}</a>)}
              </section>
            )}

            <section className="card">
              <Cabecalho app="financas" titulo="Finanças" Icone={Wallet} atualizadoEm={resumos.financas?.atualizadoEm} />
              {!financas ? semResumo('Finanças') : (
                <>
                  <div className="saldos">
                    <div>
                      <span className="fraco">{financas.saldo < 0 ? 'Hoje a conta precisa de' : 'Saldo na conta'}</span>
                      <strong className={financas.saldo < 0 ? 'negativo' : ''}>{financas.saldo === null ? 'Abra o Finanças' : v(Math.abs(financas.saldo))}</strong>
                    </div>
                    <div>
                      <span className="fraco">Saldo investido</span>
                      <strong className="investido">{v(financas.investido)}</strong>
                    </div>
                  </div>
                  <div className="numeros">
                    <div><span>{financas.menor?.saldo < 0 ? 'A conta vai precisar de' : 'Menor saldo em 30 dias'}</span><strong className={financas.menor?.saldo < 0 ? 'negativo' : ''}>{financas.menor ? v(Math.abs(financas.menor.saldo)) : '—'}</strong>{financas.menor && <span>em {diaMes(financas.menor.data)}</span>}</div>
                    <div><span>Contas em 7 dias</span><strong>{v(financas.totalContas)}</strong><span>{financas.contas.length} prevista{financas.contas.length === 1 ? '' : 's'}</span></div>
                  </div>
                  {orc?.total > 0 && (
                    <div className="orcamento">
                      <div className="linha"><span className="fraco">Gasto do mês</span><span>{v(orc.gasto)} de {v(orc.total)}</span></div>
                      <div className="progresso"><i className={orc.gasto > orc.total ? 'estourou' : ''} style={{ width: `${Math.min(100, (orc.gasto / orc.total) * 100)}%` }} /></div>
                    </div>
                  )}
                  {financas.contas.slice(0, 4).map((c, i) => (
                    <div className="conta" key={i}><span>{diaMes(c.data)}</span><span>{c.descricao}</span><b>{v(c.valor)}</b></div>
                  ))}
                </>
              )}
            </section>

            <section className="card">
              <Cabecalho app="fit" titulo="Fit" Icone={Dumbbell} atualizadoEm={resumos.fit?.atualizadoEm} />
              {!fit ? semResumo('Fit') : (
                <>
                  <div className="destaque">
                    <span className="fraco">Treinos nesta semana</span>
                    <strong>{fit.meta ? `${fit.feitos} de ${fit.meta}` : fit.feitos}</strong>
                  </div>
                  <div className="dias">
                    {fit.semana.map((d, i) => (
                      <div key={d.data} className={`dia${d.treinou ? ' feito' : ''}${d.hoje ? ' hoje' : ''}`} aria-label={`${diaMes(d.data)}: ${d.treinou ? 'treinou' : 'sem treino'}`}>
                        <span>{'STQQSSD'[i]}</span>
                        <b>{d.treinou ? <Check size={16} strokeWidth={3} /> : Number(d.data.slice(8))}</b>
                      </div>
                    ))}
                  </div>
                  <div className="numeros">
                    <div><span>Tempo na semana</span><strong>{duracao(fit.minutos)}</strong></div>
                    <div><span>Último treino</span><strong>{fit.ultimo ? diaMes(fit.ultimo.data) : '—'}</strong>{fit.ultimo?.tipos.length > 0 && <span>{fit.ultimo.tipos.join(' + ')}</span>}</div>
                    <div><span>Peso</span><strong>{fit.peso ? `${fit.peso.valor.toLocaleString('pt-BR')} kg` : '—'}</strong>{fit.metaPeso > 0 && <span>meta {fit.metaPeso.toLocaleString('pt-BR')} kg</span>}</div>
                  </div>
                  {fit.previsao?.status === 'ok' && <p className="fraco">No ritmo atual, a meta de peso chega por volta de {fit.previsao.data.split('-').reverse().join('/')}.</p>}
                  {fit.previsao?.status === 'alcancada' && <p className="fraco">Meta de peso alcançada!</p>}
                </>
              )}
            </section>
          </>
        )}
      </main>
      <footer className="centro"><Versao /></footer>
    </>
  );
}
