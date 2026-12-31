# hide-ai-overview

Extensão simples para **Firefox** e **Chrome** que **esconde** o bloco "AI Overview" (Visão Geral da IA) das páginas de resultados do Google.

## O que ela faz

Depois que a página de busca do Google carrega, a extensão localiza os elementos do AI Overview e aplica `display: none` neles, fazendo o bloco sumir da tela. Ela também observa navegações dinâmicas do Google (quando você troca de pesquisa sem recarregar a página) para continuar escondendo o conteúdo.

> **Importante:** isso apenas **esconde visualmente** o AI Overview. Não é possível, com uma extensão comum de navegador, impedir que o Google processe e envie o bloco — ele sempre vem junto com o HTML da página de resultados. O que a extensão faz é removê-lo da sua vista.

## Estrutura

```
hide-ai-overview/
├── README.md
├── firefox/
│   ├── manifest.json   (Manifest V2)
│   └── content.js
└── chrome/
    ├── manifest.json   (Manifest V3)
    └── content.js
```

## Como instalar no Firefox

1. Abra o Firefox e digite `about:debugging` na barra de endereços.
2. Clique em **"Este Firefox"** (ou "This Firefox").
3. Clique em **"Carregar complemento temporário..."**.
4. Selecione a pasta `firefox/` (escolha o arquivo `manifest.json` dentro dela).
5. Faça uma busca no Google — o AI Overview deve sumir.

> A instalação temporária dura até você fechar o navegador. Para deixá-la permanente, empacote como `.xpi` ou carregue pelo modo de desenvolvedor em `about:addons`.

## Como instalar no Chrome

1. Abra o Chrome e digite `chrome://extensions` na barra de endereços.
2. Ative o **"Modo de desenvolvedor"** (canto superior direito).
3. Clique em **"Carregar sem compactação"**.
4. Selecione a pasta `chrome/`.
5. Faça uma busca no Google — o AI Overview deve sumir.

## Ajustando seletores

O Google muda os nomes de classe e a estrutura da página com frequência. Se a extensão parar de funcionar:

1. Faça uma busca no Google.
2. Aperte `F12` e inspecione o bloco do AI Overview.
3. Anote a classe ou atributo do elemento.
4. Adicione esse seletor ao array `SELECTORS` dentro de `content.js` (nas pastas `firefox/` e `chrome/`).

## Licença

Livre para usar e modificar.