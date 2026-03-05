# Projeto Tela Inicial

Este repositório contém uma página inicial responsiva criada com HTML, CSS (Tailwind e estilos personalizados) e JavaScript. O objetivo é fornecer um portal simples para clientes de um projeto chamado **Onda Pixel - Teologia Na Mesa**, onde é possível baixar ou instalar versões de software para Windows e Android.

---

## 🗂 Estrutura de arquivos

- `index.html` – Página principal com layout responsivo e componentes interativos.
- `style.css` – Regras CSS adicionais para efeitos de vidro, animações e modo escuro.
- `sys.js` – Script JavaScript responsável por: seleção de tema (claro/escuro) com persistência via `localStorage`, expansão/colapso dos cards de download e controles de interatividade.
- `imgs/` – Diretório contendo imagens utilizadas na página (logotipo, telas de prévia, ícones, etc.).

---

## 💡 Funcionalidades principais

1. **Tema claro/escuro**
   - Botão de alternância no canto superior direito.
   - Preferência salva no `localStorage` para manter a escolha do usuário entre visitas.
2. **Cards expansíveis**
   - Dois cards (Windows e Android) exibem informações resumidas inicialmente.
   - Ao clicar, o card se expande mostrando detalhes da versão, novidades, link para o Google Drive e imagem de prévia.
   - Cada card possui botão para minimizar de volta.
3. **Design responsivo e moderno**
   - Utiliza Tailwind CSS via CDN para estilização rápida.
   - Animações suaves de fade-in e transições nos cards.
   - Suporte para exibição agradável em dispositivos móveis e desktop.

---

## 🛠 Tecnologias usadas

- **HTML5**
- **CSS3** (TailwindCSS via CDN + estilos personalizados)
- **JavaScript (ES6)**
- **Google Fonts** para tipografia e ícones `Material Symbols Outlined`.

---

## 🚀 Como usar

1. Clone ou baixe este repositório.
2. Abra `index.html` em um navegador moderno (Chrome, Firefox, Edge, Safari, etc.).
3. Interaja com os botões de tema e os cards de download para testar as funcionalidades.

> Não há dependências externas — todo o código roda no cliente.

---

## 📦 Publicação no GitHub

Para publicar este projeto no GitHub:

```bash
# inicialize o repositório
git init

# adicione os arquivos
git add .

git commit -m "Initial commit"

# crie um repositório remoto no GitHub e conecte-o
git remote add origin <URL-DO-REPO>

git push -u origin main
```

> Você pode habilitar GitHub Pages no repositório para hospedar a página estática.

---

## 📝 Observações

- Não há back-end ou banco de dados; os downloads apontam para links do Google Drive.
- O código foi escrito com foco em simplicidade e clareza para fácil manutenção.

---

Se precisar de alterações, melhorias ou tiver dúvidas, fique à vontade para abrir uma issue ou pull request!

---

*Projeto criado em março de 2026.*

> Link para a plataforma: https://nathan-dev-udia.github.io/download-teologia-na-mesa/
