// Única fonte do histórico. A cada mudança: bloco novo no topo e mesma versão no package.json.
export const CHANGELOG = [
  {
    version: '1.0.0',
    date: '22/12/2026',
    changes: ['Primeira versão: resumo de Finanças e Fit, avisos de atenção e opção de esconder valores.'],
  },
];
export const { version: APP_VERSION, date: APP_VERSION_DATE } = CHANGELOG[0];
