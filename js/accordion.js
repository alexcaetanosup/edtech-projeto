// ============================================ //
// FAQ ACCORDION - ED TECH                      //
// ============================================ //
class FaqAccordion {
  constructor(containerId, questionsList) {
    this.container = document.getElementById(containerId);
    this.questions = questionsList || this.generateDefaultQuestions();
    this.currentlyOpenIndex = null;
    this.initialize();
  }

  generateDefaultQuestions() {
    const questions = [];
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

    alphabet.forEach((letter) => {
      questions.push({
        question: `${letter}) Lorem ipsum dolor sit amet consectetur adipiscing elit?`,
        answer: `Lorem ipsum dolor sit amet consectetur adipiscing elit. Labore nihil corporis suscipit soluta dolorem id consectetur, tenetur nesciunt ducimus maiores sequi veritatis nostrum, esse eaque delectus ea laboriosam repellendus.`,
      });
    });

    return questions;
  }

  initialize() {
    if (!this.container) return;
    this.renderAccordion();
    this.loadSavedState();
  }

  renderAccordion() {
    this.container.innerHTML = "";

    this.questions.forEach((item, position) => {
      const accordionItem = this.createAccordionItem(item, position);
      this.container.appendChild(accordionItem);
    });
  }

  createAccordionItem(item, position) {
    const accordionItem = document.createElement("div");
    accordionItem.className = "accordion-item";
    accordionItem.setAttribute("data-item-index", position);

    const header = document.createElement("div");
    header.className = "accordion-header";
    header.setAttribute("role", "button");
    header.setAttribute("tabindex", "0");
    header.setAttribute("aria-expanded", "false");
    header.setAttribute("aria-controls", `faq-content-${position}`);
    header.textContent = item.question;

    const content = document.createElement("div");
    content.className = "accordion-content";
    content.id = `faq-content-${position}`;
    content.setAttribute("aria-hidden", "true");
    content.innerHTML = `<p>${item.answer}</p>`;

    header.addEventListener("click", () => {
      this.toggleItem(accordionItem, position);
    });

    header.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        this.toggleItem(accordionItem, position);
      }
    });

    accordionItem.appendChild(header);
    accordionItem.appendChild(content);

    return accordionItem;
  }

  toggleItem(item, position) {
    const isActive = item.classList.contains("active");

    if (!isActive) {
      const allItems = this.container.querySelectorAll(".accordion-item");
      allItems.forEach((otherItem, otherPosition) => {
        if (
          otherPosition !== position &&
          otherItem.classList.contains("active")
        ) {
          this.closeItem(otherItem);
          this.saveState(otherPosition, false);
        }
      });

      this.openItem(item);
      this.saveState(position, true);
    } else {
      this.closeItem(item);
      this.saveState(position, false);
    }
  }

  openItem(item) {
    item.classList.add("active");
    const headerElement = item.querySelector(".accordion-header");
    const contentElement = item.querySelector(".accordion-content");

    if (headerElement) {
      headerElement.setAttribute("aria-expanded", "true");
    }
    if (contentElement) {
      contentElement.setAttribute("aria-hidden", "false");
      contentElement.style.maxHeight = contentElement.scrollHeight + "px";
    }
  }

  closeItem(item) {
    item.classList.remove("active");
    const headerElement = item.querySelector(".accordion-header");
    const contentElement = item.querySelector(".accordion-content");

    if (headerElement) {
      headerElement.setAttribute("aria-expanded", "false");
    }
    if (contentElement) {
      contentElement.setAttribute("aria-hidden", "true");
      contentElement.style.maxHeight = "0";
    }
  }

  saveState(index, isOpen) {
    const savedState = sessionStorage.getItem("accordionOpenState");
    let states = savedState ? JSON.parse(savedState) : {};
    states[index] = isOpen;
    sessionStorage.setItem("accordionOpenState", JSON.stringify(states));
  }

  loadSavedState() {
    const savedState = sessionStorage.getItem("accordionOpenState");
    if (!savedState) return;

    const states = JSON.parse(savedState);
    const items = this.container.querySelectorAll(".accordion-item");

    items.forEach((item, index) => {
      if (states[index]) {
        this.openItem(item);
      }
    });
  }
}

// Inicializa o accordion quando a pagina estiver pronta
document.addEventListener("DOMContentLoaded", function () {
  const accordionContainer = document.getElementById("accordion");
  if (accordionContainer) {
    const faqAccordion = new FaqAccordion("accordion");
    window.faqAccordion = faqAccordion;
  }
});
