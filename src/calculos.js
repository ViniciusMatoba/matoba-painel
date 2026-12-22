const paraData = (t) => { const [a, m, d] = t.split('-').map(Number); return new Date(a, m - 1, d); };
const paraTexto = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const somarDias = (t, n) => { const d = paraData(t); d.setDate(d.getDate() + n); return paraTexto(d); };
export const hoje = () => paraTexto(new Date());
export const diaMes = (t) => `${t.slice(8, 10)}/${t.slice(5, 7)}`;
export const reais = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
export const duracao = (min) => (min < 60 ? `${Math.round(min)}min` : `${Math.floor(min / 60)}h ${String(Math.round(min % 60)).padStart(2, '0')}min`);

// Dias inteiros desde que o resumo foi gravado.
export const idadeEmDias = (atualizadoEm, dia) =>
  Math.round((paraData(dia) - paraData(paraTexto(new Date(atualizadoEm)))) / 86400000);

export function lerFinancas(r, dia) {
  if (!r) return null;
  const futuros = (r.saldos || []).filter((s) => s.data >= dia);
  const atual = futuros.find((s) => s.data === dia);
  const menor = futuros.reduce((m, s) => (!m || s.saldo < m.saldo ? s : m), null);
  const ate = somarDias(dia, 6);
  const contas = (r.contas || []).filter((c) => c.data >= dia && c.data <= ate);
  return {
    saldo: atual ? atual.saldo : null, // nulo: resumo velho demais
    menor,
    contas,
    totalContas: contas.reduce((s, c) => s + c.valor, 0),
    orcamento: r.orcamento?.mes === dia.slice(0, 7) ? r.orcamento : null,
    investido: r.investido || 0,
  };
}

export function lerFit(r, dia) {
  if (!r) return null;
  const segunda = somarDias(dia, -((paraData(dia).getDay() + 6) % 7));
  const daSemana = (r.treinos || []).filter((t) => t.data >= segunda && t.data <= dia);
  const dias = new Set(daSemana.map((t) => t.data));
  const treinos = [...(r.treinos || [])].sort((a, b) => a.data.localeCompare(b.data));
  return {
    feitos: dias.size,
    semana: Array.from({ length: 7 }, (_, i) => { const data = somarDias(segunda, i); return { data, treinou: dias.has(data), hoje: data === dia }; }),
    meta: r.metaSemanal || 0,
    minutos: daSemana.reduce((s, t) => s + (t.duracao || 0), 0),
    ultimo: treinos.at(-1) || null,
    peso: r.peso || null,
    metaPeso: r.metaPeso || 0,
    previsao: r.previsaoPeso || null,
    // Dias que ainda dá para treinar nesta semana (hoje conta, se ainda não treinou).
    restam: 7 - ((paraData(dia).getDay() + 6) % 7) - (dias.has(dia) ? 1 : 0),
  };
}

// O que pede ação. "valor" separado do texto para poder ser escondido.
export function avisos({ financas, fit, idades }, dia, esconder) {
  const v = (n) => (esconder ? '•••' : reais(n));
  const lista = [];
  if (financas) {
    const { menor, investido, orcamento } = financas;
    if (menor && menor.saldo < 0) {
      const preciso = -menor.saldo;
      lista.push({ app: 'financas', grave: true, texto: `A conta vai precisar de ${v(preciso)} em ${diaMes(menor.data)}. ${investido >= preciso ? 'O que está investido cobre.' : `Faltam ${v(preciso - investido)} além do investido.`}` });
    }
    const urgentes = financas.contas.filter((c) => c.data <= somarDias(dia, 1));
    if (urgentes.length) {
      lista.push({ app: 'financas', texto: `${urgentes.length === 1 ? '1 conta prevista' : `${urgentes.length} contas previstas`} até amanhã: ${v(urgentes.reduce((s, c) => s + c.valor, 0))}.` });
    }
    if (orcamento?.total > 0 && orcamento.gasto > orcamento.total) {
      lista.push({ app: 'financas', texto: `O orçamento do mês passou em ${v(orcamento.gasto - orcamento.total)}.` });
    }
  }
  if (fit?.meta && fit.feitos < fit.meta) {
    const faltam = fit.meta - fit.feitos;
    if (faltam > fit.restam) lista.push({ app: 'fit', texto: `A meta de ${fit.meta} treinos não cabe mais nesta semana.` });
    else if (faltam === fit.restam) lista.push({ app: 'fit', texto: `Para cumprir a meta, treine ${faltam === 1 ? 'mais 1 dia' : `os ${faltam} dias que restam`}.` });
  }
  for (const [app, nome] of [['financas', 'Finanças'], ['fit', 'Fit']]) {
    if (idades[app] >= 3) lista.push({ app, texto: `O resumo do ${nome} é de ${idades[app]} dias atrás. Abra o app para atualizar.` });
  }
  return lista;
}
