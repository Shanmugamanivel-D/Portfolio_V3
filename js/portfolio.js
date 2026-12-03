(() => {
  const themeToggle = document.querySelector(".theme-toggle");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isDark = document.documentElement.dataset.theme !== "dark";
      const label = `Switch to ${isDark ? "light" : "dark"} theme`;

      document.documentElement.dataset.theme = isDark ? "dark" : "light";
      themeToggle.setAttribute("aria-label", label);
      themeToggle.setAttribute("title", label);
      themeToggle.setAttribute("aria-pressed", String(isDark));
    });
  }

  const nav = document.querySelector(".nav");
  const menuToggle = document.querySelector(".menu-toggle");

  if (nav && menuToggle) {
    const menuLinks = document.querySelectorAll("#main-menu a");
    const closeMenu = () => {
      nav.classList.remove("nav-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
    };

    menuToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("nav-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });

    menuLinks.forEach((link) => link.addEventListener("click", closeMenu));

    document.addEventListener("click", (event) => {
      if (!nav.contains(event.target)) closeMenu();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("nav-open")) {
        closeMenu();
        menuToggle.focus();
      }
    });

    window.matchMedia("(min-width: 701px)").addEventListener("change", (event) => {
      if (event.matches) closeMenu();
    });
  }

  const expandableCards = document.querySelectorAll(".expandable-card");

  if (expandableCards.length) {
    const mobileLayout = window.matchMedia("(max-width: 700px)");
    const setCardState = (event) => {
      expandableCards.forEach((card) => {
        card.open = !event.matches;
      });
    };

    setCardState(mobileLayout);
    mobileLayout.addEventListener("change", setCardState);
  }
})();


  const certificateDialog = document.querySelector(".certificate-dialog");
  const certificateImage = document.querySelector(".certificate-preview-image");
  const certificateTitle = document.querySelector("#certificate-dialog-title");
  const certificateOriginal = document.querySelector(".certificate-original-link");
  const certificateClose = document.querySelector(".certificate-dialog-close");

  if (certificateDialog && certificateImage && certificateTitle && certificateOriginal) {
    document.querySelectorAll(".course-certificate-link").forEach((button) => {
      button.addEventListener("click", () => {
        const source = button.dataset.certificateSrc;
        const name = button.dataset.certificateName || "Certificate";
        certificateImage.src = source;
        certificateImage.alt = name;
        certificateTitle.textContent = name.replace(/\\.(png|jpe?g|webp|pdf)$/i, "");
        certificateOriginal.href = source;
        certificateDialog.showModal();
      });
    });

    certificateClose?.addEventListener("click", () => certificateDialog.close());
    certificateDialog.addEventListener("click", (event) => {
      if (event.target === certificateDialog) certificateDialog.close();
    });
    certificateDialog.addEventListener("close", () => {
      certificateImage.removeAttribute("src");
      certificateImage.alt = "";
    });
  }
