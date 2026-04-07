// ============================================ //
// CARDS INTERATIVOS - ED TECH                  //
// ============================================ //
class ExpandableCardCollection {
  constructor(containerId, cardData) {
    this.container = document.getElementById(containerId);
    this.cardsData = cardData || this.getDefaultCards();
    this.cardElements = [];
    this.initialize();
  }

  getDefaultCards() {
    return [
      {
        title: "Desenvolvimento Web Moderno",
        summary:
          "Aprenda as tecnologias mais recentes para criar aplicacoes web completas e responsivas.",
        expandedContent:
          "Este curso aborda HTML5, CSS3, JavaScript moderno, frameworks como React e Vue.js, alem de boas praticas de desenvolvimento e deploy em producao.",
      },
      {
        title: "UX/UI Design para Iniciantes",
        summary:
          "Fundamentos de experiencia do usuario e design de interfaces para aplicacoes digitais.",
        expandedContent:
          "Voce aprendera sobre pesquisa com usuarios, prototipagem, testes de usabilidade, design systems e ferramentas como Figma e Adobe XD.",
      },
      {
        title: "Banco de Dados SQL e NoSQL",
        summary:
          "Domine os principais conceitos de bancos de dados relacionais e nao relacionais.",
        expandedContent:
          "Inclui modelagem de dados, consultas SQL, otimizacao de queries, MongoDB, Redis e integracao com aplicacoes backend.",
      },
    ];
  }

  initialize() {
    if (!this.container) return;
    this.renderCards();
    this.loadSavedStates();
  }

  renderCards() {
    this.container.innerHTML = "";

    this.cardsData.forEach((data, position) => {
      const cardElement = this.createCardElement(data, position);
      this.container.appendChild(cardElement);
      this.cardElements.push(cardElement);
    });
  }

  createCardElement(data, position) {
    const card = document.createElement("div");
    card.className = "card";
    card.setAttribute("data-card-index", position);

    const cardContent = document.createElement("div");
    cardContent.className = "card-content";

    const title = document.createElement("h4");
    title.textContent = data.title;

    const summary = document.createElement("p");
    summary.textContent = data.summary;

    const expandedSection = document.createElement("div");
    expandedSection.className = "card-body";
    expandedSection.innerHTML = `<p>${data.expandedContent}</p>`;

    const actionsBar = document.createElement("div");
    actionsBar.className = "card-actions";

    const toggleButton = document.createElement("button");
    toggleButton.className = "btn-card";
    toggleButton.textContent = "Expandir";
    toggleButton.setAttribute("aria-expanded", "false");

    toggleButton.addEventListener("click", (event) => {
      event.stopPropagation();
      const isExpanded = card.classList.contains("expanded");

      if (isExpanded) {
        this.closeCard(card, toggleButton);
      } else {
        this.openCard(card, toggleButton);
      }

      this.saveCardState(position, !isExpanded);
    });

    actionsBar.appendChild(toggleButton);
    cardContent.appendChild(title);
    cardContent.appendChild(summary);
    cardContent.appendChild(expandedSection);
    cardContent.appendChild(actionsBar);
    card.appendChild(cardContent);

    card.addEventListener("mouseenter", () => {
      card.style.transition = "all 0.3s ease";
    });

    return card;
  }

  openCard(card, button) {
    card.classList.add("expanded");
    button.textContent = "Recolher";
    button.setAttribute("aria-expanded", "true");

    const bodyContent = card.querySelector(".card-body");
    if (bodyContent) {
      bodyContent.style.maxHeight = bodyContent.scrollHeight + "px";
    }
  }

  closeCard(card, button) {
    card.classList.remove("expanded");
    button.textContent = "Expandir";
    button.setAttribute("aria-expanded", "false");

    const bodyContent = card.querySelector(".card-body");
    if (bodyContent) {
      bodyContent.style.maxHeight = "0";
    }
  }

  saveCardState(index, isExpanded) {
    const savedStates = sessionStorage.getItem("cardsExpandedState");
    let states = savedStates ? JSON.parse(savedStates) : {};
    states[index] = isExpanded;
    sessionStorage.setItem("cardsExpandedState", JSON.stringify(states));
  }

  loadSavedStates() {
    const savedStates = sessionStorage.getItem("cardsExpandedState");
    if (!savedStates) return;

    const states = JSON.parse(savedStates);

    this.cardElements.forEach((card, index) => {
      if (states[index]) {
        const button = card.querySelector(".btn-card");
        this.openCard(card, button);
      }
    });
  }
}

// Inicializa os cards quando a pagina estiver carregada
document.addEventListener("DOMContentLoaded", function () {
  const cardsSection = document.getElementById("cardsGrid");
  if (cardsSection) {
    const interactiveCards = new ExpandableCardCollection("cardsGrid");
    window.interactiveCards = interactiveCards;
  }
});
