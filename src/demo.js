import { hoje, somarDias } from './calculos';

// Dados fictícios para "npm run dev:demo".
export function resumosDeExemplo() {
  const d = hoje();
  const atualizadoEm = new Date().toISOString();
  return {
    financas: {
      atualizadoEm,
      saldos: Array.from({ length: 31 }, (_, i) => ({ data: somarDias(d, i), saldo: 2400 - i * 190 + (i >= 14 ? 5200 : 0) })),
      contas: [
        { data: somarDias(d, 1), descricao: 'Energia', valor: 182.4 },
        { data: somarDias(d, 3), descricao: 'Aluguel', valor: 1500 },
        { data: somarDias(d, 5), descricao: 'Internet', valor: 119.9 },
      ],
      orcamento: { mes: d.slice(0, 7), gasto: 4180, total: 6000 },
      investido: 3200,
    },
    fit: {
      atualizadoEm,
      treinos: [{ data: somarDias(d, -1), duracao: 65, tipos: ['Peito', 'Tríceps'] }, { data: d, duracao: 50, tipos: ['Costas'] }],
      metaSemanal: 4,
      peso: { data: somarDias(d, -1), valor: 79.8 },
      metaPeso: 77,
      previsaoPeso: { status: 'ok', data: somarDias(d, 62) },
    },
  };
}
