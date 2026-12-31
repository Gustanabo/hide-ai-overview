(function () {
  // Seletores conhecidos do bloco AI Overview no Google.
  // O Google muda essas classes com frequência; se parar de funcionar,
  // inspecione o elemento na página e adicione o novo seletor aqui.
  const SELECTORS = [
    '.ULSxyf',
    '.SLPe5b',
    '.SGF5Lb',
    '.bzXtMb'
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
    if (!hasAiText(el) || hasVideoLink(el)) {
      return false;
    }
    // Nunca esconde nada dentro de #botstuff (resultados sobre o termo "AI Overview"
    // em si, não o bloco da IA da pesquisa).
    let current = el;
    while (current && current.parentElement && current.parentElement !== document.documentElement) {
      if (current.id === 'botstuff') {
        return false;
      }
      current = current.parentElement;
    }
    return true;
  }

  function findBlockContainer(el) {
    // Começa no elemento que contém o título do AI Overview (ex: div.SGF5Lb com
    // "Visão geral criada por IA") e sobe pelos pais até encontrar o primeiro
    // div.ULSxyf ou div.SLPe5b, que são os wrappers específicos do bloco de IA
    // (o Google varia essa classe conforme a posição na página). Esconder só
    // esse div remove o bloco por completo sem engolir conteúdo alheio nem
    // deixar espaço vazio de wrappers maiores (ex: div.MjjYud).
    const WRAPPER_CLASSES = ['ULSxyf', 'SLPe5b'];

    let current = el;
    while (current && current.parentElement && current.parentElement !== document.documentElement) {
      if (current.tagName === 'DIV' && current.classList) {
        const classes = current.classList;
        for (let i = 0; i < classes.length; i++) {
          if (WRAPPER_CLASSES.indexOf(classes[i]) !== -1) {
            return current;
          }
        }
      }
      current = current.parentElement;
    }
    return el;
  }

  function hideAIOverview() {
    if (!enabled) return;

    SELECTORS.forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (el) {
        // Só esconde se realmente for AI Overview (evita esconder vídeos etc.)
        if (!isAiOverview(el)) {
          return;
        }
        const container = findBlockContainer(el);
        if (hiddenElements.indexOf(container) === -1) {
          container.style.display = 'none';
          hiddenElements.push(container);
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