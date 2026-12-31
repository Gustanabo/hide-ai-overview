(function () {
  // Seletores conhecidos do bloco AI Overview no Google.
  // O Google muda essas classes com frequência; se parar de funcionar,
  // inspecione o elemento na página e adicione o novo seletor aqui.
  const SELECTORS = [
    '.AIOverview',
    '.ai-overview',
    '[data-ai-overview]',
    '.AI-generated',
    '.g-blk'
  ];

  // Termos usados para detectar o bloco por texto (fallback)
  const TERMS = [
    'AI Overview',
    'Visão geral da IA',
    'Visão Geral da IA',
    'Resumo gerado por IA'
  ];

  function hideAIOverview() {
    // 1. Esconde por seletor CSS direto
    SELECTORS.forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (el) {
        el.style.display = 'none';
      });
    });

    // 2. Fallback: esconde containers que contenham o texto da IA
    // Evita apagar a página inteira limitando o tamanho do texto
    document.querySelectorAll('div, section, main').forEach(function (el) {
      const txt = el.textContent || '';
      const hasTerm = TERMS.some(function (t) {
        return txt.indexOf(t) !== -1;
      });
      const isReasonableSize = txt.length > 0 && txt.length < 3000;

      if (hasTerm && isReasonableSize && el.children.length > 0) {
        el.style.display = 'none';
      }
    });
  }

  // Executa assim que o script carrega
  hideAIOverview();

  // O Google usa navegação dinâmica (SPA): ao trocar de pesquisa,
  // a página não recarrega inteira. O MutationObserver captura isso.
  const observer = new MutationObserver(hideAIOverview);
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true
  });
})();