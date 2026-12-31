(function () {
  // Seletores conhecidos do bloco AI Overview no Google.
  // O Google muda essas classes com frequência; se parar de funcionar,
  // inspecione o elemento na página e adicione o novo seletor aqui.
  const SELECTORS = [
    '.AIOverview',
    '.ai-overview',
    '[data-ai-overview]',
    '.AI-generated',
    '.ULSxyf'
  ];

  // Termos usados para detectar o bloco por texto (fallback)
  const AI_TERMS = [
    'AI Overview',
    'Visão geral da IA',
    'Visão Geral da IA',
    'Visão geral criada por IA',
    'Resumo gerado por IA'
  ];

  let enabled = true;
  // Guarda apenas os elementos que NÓS escondemos, para restaurar com segurança
  const hiddenElements = [];

  function hasAiText(el) {
    const txt = el.textContent || '';
    return AI_TERMS.some(function (t) {
      return txt.indexOf(t) !== -1;
    });
  }

  function hasVideoLink(el) {
    // Vídeos no Google costumam ter links para /watch (YouTube) dentro do bloco
    return el.querySelector('a[href*="/watch"]') !== null ||
           el.querySelector('a[href*="youtube.com/watch"]') !== null;
  }

  function isAiOverview(el) {
    // Só esconde se tiver texto de IA e NÃO tiver link de vídeo
    return hasAiText(el) && !hasVideoLink(el);
  }

  function hideAIOverview() {
    if (!enabled) return;

    // 1. Seletores CSS diretos (específicos do AI Overview)
    SELECTORS.forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (el) {
        // .ULSxyf é usado também por vídeos; só esconde se for AI Overview
        if (sel === '.ULSxyf' && !isAiOverview(el)) {
          return;
        }
        if (hiddenElements.indexOf(el) === -1) {
          el.style.display = 'none';
          hiddenElements.push(el);
        }
      });
    });
  }

  function showAll() {
    // Restaura APENAS os elementos que nós escondemos
    hiddenElements.forEach(function (el) {
      el.style.removeProperty('display');
    });
    hiddenElements.length = 0;
  }

  function loadState() {
    return browser.storage.local.get('enabled').then(function (result) {
      const newEnabled = result.enabled !== false;
      if (newEnabled !== enabled) {
        enabled = newEnabled;
        if (enabled) {
          hideAIOverview();
        } else {
          showAll();
        }
      }
    });
  }

  // Executa assim que o script carrega
  loadState().then(function () {
    if (enabled) {
      hideAIOverview();
    }
  });

  // O Google usa navegação dinâmica (SPA): ao trocar de pesquisa,
  // a página não recarrega inteira. O MutationObserver captura isso.
  const observer = new MutationObserver(function () {
    if (enabled) {
      hideAIOverview();
    } else {
      showAll();
    }
  });
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true
  });

  // Verifica o storage periodicamente para atualizar o toggle em tempo real
  setInterval(loadState, 1000);
})();