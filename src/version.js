// Única fonte do histórico. A cada mudança: bloco novo no topo e mesma versão no package.json.
export const CHANGELOG = [
  {
    version: '1.3.0',
    date: '22/12/2026',
    changes: ["Finanças mostra o saldo na conta e o saldo investido.","Tela de entrada ao abrir o app, como no Finanças."],
  },
  {
    version: '1.2.0',
    date: '22/12/2026',
    changes: ["Ícone novo, no mesmo estilo do Finanças."],
  },
  {
    version: '1.1.0',
    date: '22/12/2026',
    changes: [
      'Botão para instalar o aplicativo no celular ou no computador.',
      'Atualização automática: a versão nova é instalada sozinha, como no Finanças.',
    ],
  },
  {
    version: '1.0.0',
    date: '22/12/2026',
    changes: ['Primeira versão: resumo de Finanças e Fit, avisos de atenção e opção de esconder valores.'],
  },
];
export const { version: APP_VERSION, date: APP_VERSION_DATE } = CHANGELOG[0];
