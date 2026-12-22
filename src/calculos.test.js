import { describe, it, expect } from 'vitest';
import { lerFinancas, lerFit, avisos } from './calculos';

const dia = '2026-12-22'; // terça
const financas = {
  saldos: [{ data: '2026-12-21', saldo: 900 }, { data: '2026-12-22', saldo: 500 }, { data: '2026-12-28', saldo: -200 }],
  contas: [{ data: '2026-12-23', descricao: 'Luz', valor: 100 }, { data: '2026-12-28', descricao: 'Aluguel', valor: 700 }, { data: '2026-12-29', descricao: 'Fora', valor: 1 }],
  orcamento: { mes: '2026-12', gasto: 1200, total: 1000 },
  investido: 50,
};

describe('painel', () => {
  it('pega o saldo do dia, o menor adiante e as contas de 7 dias', () => {
    const f = lerFinancas(financas, dia);
    expect(f.saldo).toBe(500);
    expect(f.menor).toEqual({ data: '2026-12-28', saldo: -200 });
    expect(f.totalContas).toBe(800);
    expect(lerFinancas(financas, '2027-02-01').saldo).toBeNull();
    expect(lerFinancas(financas, '2027-02-01').orcamento).toBeNull();
  });

  it('avisa o que pede ação e esconde valores', () => {
    const f = lerFinancas(financas, dia);
    const textos = avisos({ financas: f, idades: { financas: 0 } }, dia, false).map((a) => a.texto);
    expect(textos).toHaveLength(3);
    expect(textos[0]).toContain('em 28/12');
    expect(avisos({ financas: f, idades: {} }, dia, true).map((a) => a.texto).join()).not.toContain('R$');
  });

  it('monta a semana e a meta do treino', () => {
    const fit = lerFit({ treinos: [{ data: '2026-12-19', duracao: 40, tipos: [] }, { data: '2026-12-21', duracao: 50, tipos: ['Peito'] }], metaSemanal: 7 }, dia);
    expect([fit.feitos, fit.minutos, fit.restam]).toEqual([1, 50, 6]);
    expect(avisos({ fit, idades: {} }, dia, false)[0].texto).toContain('6 dias');
  });
});
