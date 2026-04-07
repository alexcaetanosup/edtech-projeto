// ============================================ //
// SISTEMA PRINCIPAL - ED TECH                  //
// AUTOR: DESENVOLVEDOR                         //
// DATA: ABRIL 2026                             //
// ============================================ //

// Lista de videos do YouTube validados e funcionando (DEFINIDA PRIMEIRO)
const videosAleatorios = [
  "wwqOJ2o84S4",
  "aJR7f45dBNs",
  "rmrMRXZgu10",
  "0ns_cRcxfY0",
  "pkH6XxH57O8",
  "tojGZkpP-q4",
  "4p7axLXXBGU",
  "OFLMhFuArXQ",
];

let videoAtual = 0;

function carregarVideoAleatorio() {
  const iframe = document.getElementById("youtubeIframe");
  if (!iframe) {
    console.error("Iframe não encontrado");
    return;
  }

  let novoIndex;
  do {
    novoIndex = Math.floor(Math.random() * videosAleatorios.length);
  } while (novoIndex === videoAtual && videosAleatorios.length > 1);

  videoAtual = novoIndex;
  const videoId = videosAleatorios[videoAtual];

  iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;

  mostrarNotificacao("🎬 Vídeo alterado com sucesso!");
  console.log("Vídeo aleatório carregado:", videoId);
}

function mostrarNotificacao(mensagem) {
  const notifAntiga = document.querySelector(".notificacao-video");
  if (notifAntiga) notifAntiga.remove();

  const notif = document.createElement("div");
  notif.className = "notificacao-video";
  notif.textContent = mensagem;
  notif.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: linear-gradient(135deg, #667eea, #764ba2);
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        font-weight: bold;
        z-index: 9999;
        animation: fadeInOut 3s ease;
        font-family: Arial, sans-serif;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    `;

  document.body.appendChild(notif);

  setTimeout(() => {
    if (notif) notif.remove();
  }, 3000);
}

// ============================================ //
// 2. MENU LATERAL                              //
// ============================================ //

let projetosCarregados = false;

function toggleProjects() {
  const projectsTrigger = document.getElementById("projectsTrigger");
  const projectsSubmenu = document.getElementById("projectsSubmenu");
  const dropdownArrow = document.querySelector(".dropdown-arrow");

  if (!projectsTrigger) return;

  projectsTrigger.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();

    if (projectsSubmenu.style.display === "block") {
      projectsSubmenu.style.display = "none";
      if (dropdownArrow) dropdownArrow.style.transform = "rotate(0deg)";
    } else {
      projectsSubmenu.style.display = "block";
      if (dropdownArrow) dropdownArrow.style.transform = "rotate(90deg)";

      if (!projetosCarregados) {
        carregarListaProjetos();
        projetosCarregados = true;
      }
    }
    return false;
  });

  const savedState = sessionStorage.getItem("projectsMenuOpen");
  if (savedState === "open") {
    projectsSubmenu.style.display = "block";
    if (dropdownArrow) dropdownArrow.style.transform = "rotate(90deg)";
    if (!projetosCarregados) {
      carregarListaProjetos();
      projetosCarregados = true;
    }
  }
}

function carregarListaProjetos() {
  const projectList = document.getElementById("projectList");
  if (!projectList) return;

  projectList.innerHTML =
    '<div style="padding: 20px; text-align: center;">📂 Carregando 494 projetos...</div>';

  setTimeout(() => {
    let html =
      '<div class="projects-counter">📊 494 projetos disponíveis</div>';

    for (let i = 1; i <= 494; i++) {
      const status =
        i % 3 === 0 ? "completed" : i % 5 === 0 ? "in-progress" : "pending";
      const statusIcon =
        status === "completed" ? "✓" : status === "in-progress" ? "⟳" : "○";
      const category = ["Web", "Mobile", "Backend", "Frontend"][i % 4];

      html += `
                <li>
                    <a href="#" class="project-link" data-project-id="${i}">
                        <span class="project-title">Project ${i}</span>
                        <span class="project-status-badge ${status}">${statusIcon}</span>
                        <span class="project-category">${category}</span>
                    </a>
                </li>
            `;
    }

    projectList.innerHTML = html;

    document.querySelectorAll(".project-link").forEach((link) => {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        const projectId = this.getAttribute("data-project-id");
        alert(`📁 Projeto ${projectId} selecionado!`);
        document
          .querySelectorAll(".project-link")
          .forEach((l) => l.classList.remove("active"));
        this.classList.add("active");
        sessionStorage.setItem("lastProject", projectId);
      });
    });
  }, 100);
}

// ============================================ //
// 3. NAVEGAÇÃO ENTRE SEÇÕES (HOME, ABOUT, ETC) //
// ============================================ //

function inicializarNavegacao() {
  const navLinks = document.querySelectorAll(
    ".header-nav a, .left-panel .nav-link:not(#projectsTrigger)",
  );
  const sections = {
    home: document.getElementById("home"),
    about: document.getElementById("about"),
    services: document.getElementById("services"),
    contact: document.getElementById("contact"),
  };

  function mostrarSecao(id) {
    Object.keys(sections).forEach((key) => {
      if (sections[key]) {
        sections[key].style.display = key === id ? "block" : "none";
      }
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
    history.pushState(null, "", `#${id}`);
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href && href.startsWith("#")) {
        e.preventDefault();
        const id = href.substring(1);
        if (sections[id]) mostrarSecao(id);
      }
    });
  });

  // Verificar URL inicial
  const hash = window.location.hash.substring(1);
  if (hash && sections[hash]) {
    mostrarSecao(hash);
  } else {
    mostrarSecao("home");
  }
}

// ============================================ //
// 4. MENU MOBILE                              //
// ============================================ //

function inicializarMenuMobile() {
  const mobileBtn = document.querySelector(".mobile-menu-btn");
  const headerNav = document.querySelector(".header-nav");
  const leftPanel = document.querySelector(".left-panel");

  if (mobileBtn) {
    mobileBtn.addEventListener("click", function () {
      if (headerNav && window.innerWidth <= 768) {
        headerNav.classList.toggle("open");
      }
      if (leftPanel && window.innerWidth <= 768) {
        leftPanel.classList.toggle("open");
      }
    });
  }

  // Fechar menu ao clicar fora (mobile)
  document.addEventListener("click", function (e) {
    if (window.innerWidth <= 768) {
      if (
        headerNav &&
        !headerNav.contains(e.target) &&
        !mobileBtn?.contains(e.target)
      ) {
        headerNav.classList.remove("open");
      }
      if (
        leftPanel &&
        !leftPanel.contains(e.target) &&
        !mobileBtn?.contains(e.target)
      ) {
        leftPanel.classList.remove("open");
      }
    }
  });
}

// ============================================ //
// 5. INICIALIZAÇÃO PRINCIPAL                   //
// ============================================ //

// Adicionar animação CSS
const estiloAnimacao = document.createElement("style");
estiloAnimacao.textContent = `
    @keyframes fadeInOut {
        0% { opacity: 0; transform: translateX(100%); }
        15% { opacity: 1; transform: translateX(0); }
        85% { opacity: 1; transform: translateX(0); }
        100% { opacity: 0; transform: translateX(100%); }
    }
`;
document.head.appendChild(estiloAnimacao);

// Aguardar o DOM carregar completamente
document.addEventListener("DOMContentLoaded", function () {
  console.log("🚀 Inicializando site...");

  // Inicializar todas as funcionalidades
  inicializarNavegacao();
  inicializarMenuMobile();
  toggleProjects();

  // Configurar botão de vídeo aleatório
  const btnRandom = document.getElementById("randomVideoBtn");
  if (btnRandom) {
    // Clonar para remover eventos antigos
    const novoBtn = btnRandom.cloneNode(true);
    btnRandom.parentNode.replaceChild(novoBtn, btnRandom);

    novoBtn.addEventListener("click", function (e) {
      e.preventDefault();
      carregarVideoAleatorio();
    });
    console.log("✅ Botão de vídeo aleatório configurado");
  }

  console.log("✅ Site inicializado com sucesso!");
});
