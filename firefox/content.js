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

  function isAiOverview(el) {
    // Só esconde se tiver texto de IA. A seção de Vídeos do Google não traz
    // termos como "AI Overview" / "Visão geral criada por IA", então ela não
    // é atingida por esse filtro e continua visível.
    if (!hasAiText(el)) {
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
    // wrapper específico do bloco de IA: div.ULSxyf, div.SLPe5b ou
    // section.bzXtMb (o Google varia essas classes conforme a posição e o tipo
    // de bloco na página). Esconder só esse wrapper remove o bloco inteiro —
    // inclusive vídeos embutidos no overview de séries/anime — sem engolir
    // conteúdo alheio nem deixar espaço vazio de wrappers maiores (ex: div.MjjYud).
    //
    // Além disso, cobre o caso em que o título do IA está fora da section
    // (como irmão, ex: div.XqFnDf > [div.SGF5Lb título] + [section.bzXtMb
    // conteúdo]). Nesse caso nenhum ancestral tem a classe bzXtMb, então
    // verificamos se o ancestral atual contém um section.bzXtMb: se sim, ele
    // é o container comum do overview inteiro.
    const WRAPPER_CLASSES = ['ULSxyf', 'SLPe5b', 'bzXtMb'];

    let current = el;
    while (current && current.parentElement && current.parentElement !== document.documentElement) {
      if (current.classList) {
        const classes = current.classList;
        for (let i = 0; i < classes.length; i++) {
          if (WRAPPER_CLASSES.indexOf(classes[i]) !== -1) {
            return current;
          }
        }
      }
      if (current.querySelector && current.querySelector('.bzXtMb') !== null) {
        return current;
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

    // Modo IA do Google: o textarea de input ("Pergunte o que quiser"), a
    // área de transcrição ao vivo e o botão "Mostrar mais" (quando o
    // resultado está colapsado) ficam dentro do container do overview.
    // Sobe pelos pais até encontrar o div.pxiwBd, que envolve o bloco
    // inteiro (título + conteúdo + vídeo), e esconde esse container.
    const START_SELECTORS = [
      'textarea.ITIRGe',
      '.pRjbAe.hJaTBe.Z3UdVc',
      'span'
    ];

    document.querySelectorAll(START_SELECTORS.join(', ')).forEach(function (el) {
      // Para spans, só considera se for o texto "Mostrar mais"
      if (el.tagName === 'SPAN' && (!el.textContent || el.textContent.indexOf('Mostrar mais') === -1)) {
        return;
      }
      let current = el;
      while (current && current.parentElement && current.parentElement !== document.documentElement) {
        if (current.tagName === 'DIV' && current.classList.contains('pxiwBd')) {
          if (hiddenElements.indexOf(current) === -1) {
            current.style.display = 'none';
            hiddenElements.push(current);
          }
          break;
        }
        current = current.parentElement;
      }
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