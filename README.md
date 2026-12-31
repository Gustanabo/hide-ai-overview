# Hide AI Overview / Esconder Visão Geral da IA

> ⚠️ **Disclaimer / Aviso:** This extension was **vibe coded** — meaning it was put together quickly and informally, without formal engineering rigor. It works for basic use, but may break when Google changes their page structure.
>
> ⚠️ **Disclaimer / Aviso:** Esta extensão foi **vibe codada** — ou seja, foi montada de forma rápida e informal, sem rigor de engenharia formal. Funciona para uso básico, mas pode quebrar quando o Google mudar a estrutura da página.

> ⚠️ **Important / Importante:** This extension only **HIDES** the AI Overview (Visão Geral da IA) after it loads. It is **not possible** to completely disable it, because the AI Overview comes embedded in the Google search results HTML. The extension simply removes it from your view once the page is loaded.
>
> ⚠️ **Important / Importante:** Esta extensão apenas **ESCONDE** a Visão Geral da IA (AI Overview) depois que ela carrega. **Não é possível desabilitá-la completamente**, porque o AI Overview vem embutido no HTML da página de resultados do Google. A extensão apenas remove o bloco da sua vista após o carregamento.

---

## 🇧🇷 Português

### O que ela faz

Depois que a página de busca do Google carrega, a extensão localiza os elementos do "AI Overview" (Visão Geral da IA) e aplica `display: none` neles, fazendo o bloco sumir da tela. Ela também observa navegações dinâmicas do Google (quando você troca de pesquisa sem recarregar a página) para continuar escondendo o conteúdo.

### Botão de liga/desliga

Clique no ícone da extensão na barra de ferramentas para abrir o popup. Lá você tem um toggle para:

- **Ligado (padrão):** o AI Overview fica escondido.
- **Desligado:** o AI Overview volta a aparecer normalmente.

A escolha é salva e lembrada mesmo depois de fechar o navegador.

### Estrutura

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

### Como instalar no Firefox

1. Abra o Firefox e digite `about:debugging` na barra de endereços.
2. Clique em **"Este Firefox"** (ou "This Firefox").
3. Clique em **"Carregar complemento temporário..."**.
4. Selecione a pasta `firefox/` (escolha o arquivo `manifest.json` dentro dela).
5. Faça uma busca no Google — o AI Overview deve sumir.

> A instalação temporária dura até você fechar o navegador.

### Como instalar no Chrome

1. Abra o Chrome e digite `chrome://extensions` na barra de endereços.
2. Ative o **"Modo de desenvolvedor"** (canto superior direito).
3. Clique em **"Carregar sem compactação"**.
4. Selecione a pasta `chrome/`.
5. Faça uma busca no Google — o AI Overview deve sumir.

### Se parar de funcionar

O Google muda os nomes de classe e a estrutura da página com frequência. Se a extensão parar de funcionar:

1. Faça uma busca no Google.
2. Aperte `F12` e inspecione o bloco do AI Overview.
3. Anote a classe ou atributo do elemento.
4. Adicione esse seletor ao array `SELECTORS` dentro de `content.js` (nas pastas `firefox/` e `chrome/`).

---

## 🇺🇸 English

### What it does

After the Google search page loads, the extension locates the "AI Overview" elements and applies `display: none` to them, making the block disappear from the screen. It also observes dynamic Google navigations (when you change searches without reloading the page) to keep hiding the content.

### Toggle on/off

Click the extension icon in the toolbar to open the popup. There you have a toggle to:

- **On (default):** the AI Overview stays hidden.
- **Off:** the AI Overview reappears normally.

Your choice is saved and remembered even after closing the browser.

### Structure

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

### How to install on Firefox

1. Open Firefox and type `about:debugging` in the address bar.
2. Click **"This Firefox"**.
3. Click **"Load Temporary Add-on..."**.
4. Select the `firefox/` folder (choose the `manifest.json` file inside it).
5. Do a Google search — the AI Overview should disappear.

> The temporary installation lasts until you close the browser.

### How to install on Chrome

1. Open Chrome and type `chrome://extensions` in the address bar.
2. Enable **"Developer mode"** (top right corner).
3. Click **"Load unpacked"**.
4. Select the `chrome/` folder.
5. Do a Google search — the AI Overview should disappear.

### If it stops working

Google frequently changes class names and page structure. If the extension stops working:

1. Do a Google search.
2. Press `F12` and inspect the AI Overview block.
3. Note the class or attribute of the element.
4. Add that selector to the `SELECTORS` array inside `content.js` (in both `firefox/` and `chrome/` folders).

---

## 📄 License

Free to use and modify.