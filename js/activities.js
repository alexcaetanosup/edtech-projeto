// Atividade Discursiva e Objetiva com persistência
document.addEventListener("DOMContentLoaded", () => {
  initializeDiscursiveActivity();
  initializeObjectiveActivity();
});

// ========== ATIVIDADE DISCURSIVA ==========
function initializeDiscursiveActivity() {
  const textarea = document.getElementById("discursiveAnswer");
  const btnResponder = document.getElementById("discursiveResponder");
  const btnAlterar = document.getElementById("discursiveAlterar");
  const feedbackDiv = document.getElementById("discursiveFeedback");

  if (!textarea || !btnResponder || !btnAlterar) return;

  // Carregar dados salvos
  loadDiscursiveState(textarea, btnResponder, btnAlterar, feedbackDiv);

  // Evento Responder
  btnResponder.addEventListener("click", () => {
    const answer = textarea.value.trim();

    if (answer === "") {
      showFeedback(
        feedbackDiv,
        "Por favor, digite uma resposta antes de responder.",
        "warning",
      );
      return;
    }

    // Exibe feedback
    showFeedback(
      feedbackDiv,
      "✅ Resposta enviada com sucesso! Seu feedback foi registrado.",
      "success",
    );

    // Desabilita botão Responder
    btnResponder.disabled = true;
    // Habilita botão Alterar
    btnAlterar.disabled = false;
    // Desabilita textarea
    textarea.disabled = true;

    // Salva estado
    saveDiscursiveState({
      answer: answer,
      isAnswered: true,
      feedback: feedbackDiv.innerHTML,
      feedbackType: "success",
    });
  });

  // Evento Alterar
  btnAlterar.addEventListener("click", () => {
    // Habilita textarea
    textarea.disabled = false;
    // Habilita botão Responder
    btnResponder.disabled = false;
    // Desabilita botão Alterar
    btnAlterar.disabled = true;
    // Limpa feedback
    feedbackDiv.style.display = "none";
    feedbackDiv.innerHTML = "";

    // Salva estado (resposta ainda não enviada)
    saveDiscursiveState({
      answer: textarea.value,
      isAnswered: false,
      feedback: "",
      feedbackType: null,
    });

    textarea.focus();
  });

  // Auto-save enquanto digita
  textarea.addEventListener("input", () => {
    if (!btnResponder.disabled) {
      saveDiscursiveState({
        answer: textarea.value,
        isAnswered: false,
        feedback: "",
        feedbackType: null,
      });
    }
  });
}

function loadDiscursiveState(textarea, btnResponder, btnAlterar, feedbackDiv) {
  const saved = sessionStorage.getItem("discursiveActivity");
  if (!saved) return;

  try {
    const state = JSON.parse(saved);
    textarea.value = state.answer || "";

    if (state.isAnswered) {
      textarea.disabled = true;
      btnResponder.disabled = true;
      btnAlterar.disabled = false;
      if (state.feedback) {
        feedbackDiv.innerHTML = state.feedback;
        feedbackDiv.style.display = "block";
        feedbackDiv.className = `feedback ${state.feedbackType || "success"}`;
      }
    } else {
      textarea.disabled = false;
      btnResponder.disabled = false;
      btnAlterar.disabled = true;
      feedbackDiv.style.display = "none";
    }
  } catch (e) {
    console.error("Erro ao carregar estado discursivo:", e);
  }
}

function saveDiscursiveState(state) {
  sessionStorage.setItem("discursiveActivity", JSON.stringify(state));
}

// ========== ATIVIDADE OBJETIVA ==========
function initializeObjectiveActivity() {
  const optionsContainer = document.getElementById("objectiveOptions");
  const btnResponder = document.getElementById("objectiveResponder");
  const btnAlterar = document.getElementById("objectiveAlterar");
  const feedbackDiv = document.getElementById("objectiveFeedback");

  if (!optionsContainer || !btnResponder || !btnAlterar) return;

  const checkboxes = optionsContainer.querySelectorAll(
    'input[type="checkbox"]',
  );

  // Carregar estado salvo
  loadObjectiveState(checkboxes, btnResponder, btnAlterar, feedbackDiv);

  // Evento para destacar itens selecionados
  checkboxes.forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      updateHighlight(checkbox);
      updateResponderButton(checkboxes, btnResponder);
      saveObjectiveSelection(checkboxes);
    });
  });

  // Evento Responder
  btnResponder.addEventListener("click", () => {
    const selected = getSelectedValues(checkboxes);

    if (selected.length === 0) {
      showFeedback(
        feedbackDiv,
        "⚠️ Por favor, selecione pelo menos uma opção antes de responder.",
        "warning",
      );
      return;
    }

    // Exibe feedback com as opções selecionadas
    const selectedText = Array.from(checkboxes)
      .filter((cb) => cb.checked)
      .map((cb) => cb.parentElement.textContent.trim())
      .join(", ");

    showFeedback(
      feedbackDiv,
      `✅ Resposta enviada! Você selecionou: ${selectedText}. Feedback registrado com sucesso.`,
      "success",
    );

    // Desabilita checkboxes
    checkboxes.forEach((cb) => {
      cb.disabled = true;
      cb.parentElement.style.opacity = "0.6";
    });

    // Desabilita botão Responder
    btnResponder.disabled = true;
    // Habilita botão Alterar
    btnAlterar.disabled = false;

    // Salva estado completo
    saveObjectiveFullState({
      selectedValues: selected,
      isAnswered: true,
      feedback: feedbackDiv.innerHTML,
      feedbackType: "success",
    });
  });

  // Evento Alterar
  btnAlterar.addEventListener("click", () => {
    // Habilita checkboxes
    checkboxes.forEach((cb) => {
      cb.disabled = false;
      cb.parentElement.style.opacity = "1";
    });

    // Habilita botão Responder (se houver alguma seleção)
    const hasSelection = Array.from(checkboxes).some((cb) => cb.checked);
    btnResponder.disabled = !hasSelection;
    // Desabilita botão Alterar
    btnAlterar.disabled = true;

    // Limpa feedback
    feedbackDiv.style.display = "none";
    feedbackDiv.innerHTML = "";

    // Atualiza highlights
    checkboxes.forEach((cb) => updateHighlight(cb));

    // Salva estado (modo edição)
    saveObjectiveFullState({
      selectedValues: getSelectedValues(checkboxes),
      isAnswered: false,
      feedback: "",
      feedbackType: null,
    });
  });
}

function updateHighlight(checkbox) {
  const label = checkbox.parentElement;
  if (checkbox.checked) {
    label.classList.add("selected");
  } else {
    label.classList.remove("selected");
  }
}

function updateResponderButton(checkboxes, btnResponder) {
  const hasSelection = Array.from(checkboxes).some((cb) => cb.checked);
  btnResponder.disabled = !hasSelection;
}

function getSelectedValues(checkboxes) {
  return Array.from(checkboxes)
    .filter((cb) => cb.checked)
    .map((cb) => cb.value);
}

function saveObjectiveSelection(checkboxes) {
  const selected = getSelectedValues(checkboxes);
  sessionStorage.setItem("objectiveSelection", JSON.stringify(selected));
}

function saveObjectiveFullState(state) {
  sessionStorage.setItem("objectiveActivity", JSON.stringify(state));
}

function loadObjectiveState(checkboxes, btnResponder, btnAlterar, feedbackDiv) {
  const saved = sessionStorage.getItem("objectiveActivity");
  if (!saved) return;

  try {
    const state = JSON.parse(saved);

    if (state.isAnswered) {
      // Restaurar estado respondido
      checkboxes.forEach((cb) => {
        cb.checked = state.selectedValues.includes(cb.value);
        cb.disabled = true;
        cb.parentElement.style.opacity = "0.6";
        updateHighlight(cb);
      });

      btnResponder.disabled = true;
      btnAlterar.disabled = false;

      if (state.feedback) {
        feedbackDiv.innerHTML = state.feedback;
        feedbackDiv.style.display = "block";
        feedbackDiv.className = `feedback ${state.feedbackType || "success"}`;
      }
    } else {
      // Restaurar modo edição
      if (state.selectedValues && state.selectedValues.length > 0) {
        checkboxes.forEach((cb) => {
          cb.checked = state.selectedValues.includes(cb.value);
          cb.disabled = false;
          cb.parentElement.style.opacity = "1";
          updateHighlight(cb);
        });
        btnResponder.disabled = false;
      } else {
        btnResponder.disabled = true;
      }
      btnAlterar.disabled = true;
      feedbackDiv.style.display = "none";
    }
  } catch (e) {
    console.error("Erro ao carregar estado objetivo:", e);
  }
}

// ========== UTILITÁRIOS COMPARTILHADOS ==========
function showFeedback(element, message, type = "success") {
  element.innerHTML = message;
  element.className = `feedback ${type}`;
  element.style.display = "block";

  // Auto-esconder após 5 segundos (apenas para avisos)
  if (type === "warning") {
    setTimeout(() => {
      if (element.style.display === "block") {
        element.style.display = "none";
      }
    }, 5000);
  }
}
