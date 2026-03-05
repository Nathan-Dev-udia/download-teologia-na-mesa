const toggleBtn = document.getElementById("theme-toggle");
const body = document.body;
const icon = document.getElementById("theme-icon");

// carregar preferência salva
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark");
  icon.textContent = "light_mode";
}

// ====== LÓGICA DE EXPANSÃO DOS CARDS ====== //
const expandableCards = document.querySelectorAll('.expandable-card');

expandableCards.forEach(card => {
  card.addEventListener("click", function(e) {
    // Impede o clique se for no botão de fechar ou em links
    if (e.target.closest('.btn-close') || e.target.closest('a')) return;

    // Se já estiver expandido, não faz nada
    if (!card.classList.contains("minimized")) return;

    // 1. Remove classes de card minimizado
    card.classList.remove("minimized", "group", "cursor-pointer");
    
    // 2. Adiciona col-span-2 para ocupar as duas colunas no Desktop e cursor default
    card.classList.add("cursor-default", "md:col-span-2");

    const minContent = card.querySelector('.min-content');
    const maxContent = card.querySelector('.max-content');

    // 3. Troca a visibilidade dos blocos internos
    minContent.classList.add("hidden");
    maxContent.classList.remove("hidden");
    
    // 4. Animação de opacidade
    setTimeout(() => {
      maxContent.classList.remove("opacity-0");
      maxContent.classList.add("opacity-100");
    }, 10);
  });

  // Lógica do botão de fechar específico DESTE card
  const btnClose = card.querySelector('.btn-close');
  btnClose.addEventListener("click", function(e) {
    e.stopPropagation(); 

    const minContent = card.querySelector('.min-content');
    const maxContent = card.querySelector('.max-content');

    // 1. Inicia o fade-out
    maxContent.classList.remove("opacity-100");
    maxContent.classList.add("opacity-0");

    // 2. Aguarda a transição para alterar a estrutura
    setTimeout(() => {
      maxContent.classList.add("hidden");
      minContent.classList.remove("hidden");
      
      // Devolve as proporções e comportamentos originais
      card.classList.add("minimized", "group", "cursor-pointer");
      card.classList.remove("cursor-default", "md:col-span-2");
    }, 300); 
  });
});

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark");

  if (body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
    icon.textContent = "light_mode";
  } else {
    localStorage.setItem("theme", "light");
    icon.textContent = "dark_mode";
  }
});