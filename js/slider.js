// ============================================ //
// SLIDER DE IMAGENS - ED TECH                  //
// ============================================ //
class ImageSlider {
  constructor(trackElementId, customOptions = {}) {
    this.track = document.getElementById(trackElementId);
    if (!this.track) return;

    this.slides = Array.from(this.track.children);
    this.totalSlides = this.slides.length;
    this.currentPosition = 0;
    this.autoPlayInterval = null;
    this.autoPlayDelay = customOptions.autoPlayDelay || 4000;
    this.isAutoPlaying = customOptions.autoPlay !== false;

    this.prevButton = document.querySelector(".slider-btn.prev");
    this.nextButton = document.querySelector(".slider-btn.next");
    this.dotsContainer = document.querySelector(".slider-dots");

    this.initialize();
  }

  initialize() {
    if (this.totalSlides === 0) return;

    this.createNavigationDots();
    this.attachEventListeners();
    this.updateButtonsState();
    this.setupHoverEffects();

    if (this.isAutoPlaying && this.totalSlides > 1) {
      this.startAutoPlay();
    }

    this.enableKeyboardNavigation();
  }

  createNavigationDots() {
    if (!this.dotsContainer) return;

    this.dotsContainer.innerHTML = "";
    for (let i = 0; i < this.totalSlides; i++) {
      const dot = document.createElement("div");
      dot.classList.add("dot");
      if (i === this.currentPosition) dot.classList.add("active");
      dot.addEventListener("click", () => this.goToSlide(i));
      dot.setAttribute("aria-label", `Ir para imagem ${i + 1}`);
      this.dotsContainer.appendChild(dot);
    }
  }

  updateDots() {
    if (!this.dotsContainer) return;
    const dots = this.dotsContainer.children;
    Array.from(dots).forEach((dot, i) => {
      if (i === this.currentPosition) {
        dot.classList.add("active");
      } else {
        dot.classList.remove("active");
      }
    });
  }

  updateButtonsState() {
    if (this.prevButton) {
      this.prevButton.disabled = this.currentPosition === 0;
    }
    if (this.nextButton) {
      this.nextButton.disabled = this.currentPosition === this.totalSlides - 1;
    }
  }

  setupHoverEffects() {
    const buttons = [this.prevButton, this.nextButton];
    buttons.forEach((button) => {
      if (button) {
        button.addEventListener("mouseenter", () => {
          if (!button.disabled) {
            button.style.transform = "translateY(-50%) scale(1.1)";
          }
        });
        button.addEventListener("mouseleave", () => {
          button.style.transform = "translateY(-50%) scale(1)";
        });
      }
    });
  }

  attachEventListeners() {
    if (this.prevButton) {
      this.prevButton.addEventListener("click", () => this.previousSlide());
    }
    if (this.nextButton) {
      this.nextButton.addEventListener("click", () => this.nextSlide());
    }
  }

  goToSlide(index) {
    if (index < 0) index = 0;
    if (index >= this.totalSlides) index = this.totalSlides - 1;
    if (index === this.currentPosition) return;

    this.currentPosition = index;
    const offset = -this.currentPosition * 100;
    this.track.style.transform = `translateX(${offset}%)`;

    this.updateButtonsState();
    this.updateDots();

    this.track.dispatchEvent(
      new CustomEvent("slideChanged", {
        detail: { currentIndex: this.currentPosition },
      }),
    );
  }

  nextSlide() {
    if (this.currentPosition < this.totalSlides - 1) {
      this.goToSlide(this.currentPosition + 1);
    }
  }

  previousSlide() {
    if (this.currentPosition > 0) {
      this.goToSlide(this.currentPosition - 1);
    }
  }

  enableKeyboardNavigation() {
    document.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        this.previousSlide();
      } else if (event.key === "ArrowRight") {
        this.nextSlide();
      }
    });
  }

  startAutoPlay() {
    if (this.autoPlayInterval) clearInterval(this.autoPlayInterval);
    if (this.totalSlides <= 1) return;

    this.autoPlayInterval = setInterval(() => {
      if (this.currentPosition === this.totalSlides - 1) {
        this.goToSlide(0);
      } else {
        this.nextSlide();
      }
    }, this.autoPlayDelay);
  }

  stopAutoPlay() {
    if (this.autoPlayInterval) {
      clearInterval(this.autoPlayInterval);
      this.autoPlayInterval = null;
    }
  }
}

// Inicializa o slider quando a pagina estiver pronta
document.addEventListener("DOMContentLoaded", function () {
  const mainSlider = new ImageSlider("sliderTrack", {
    autoPlay: true,
    autoPlayDelay: 4000,
  });

  window.imageSlider = mainSlider;
});
