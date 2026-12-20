(() => {
  const navbar = document.getElementById("navbar");
  const navbarMenu = document.getElementById("navbarNav");
  const navbarToggle = navbar.querySelector(".navbar-toggler");
  const $navbarMenu = $(navbarMenu);

  let closeWhenShown = false;
  let focusToReveal = null;

  function closeMobileMenu(focusedElement) {
    if (navbarMenu.classList.contains("collapsing")) {
      closeWhenShown = true;
    } else if (navbarMenu.classList.contains("show")) {
      focusToReveal = focusedElement;
      $navbarMenu.collapse("hide");
    }
  }

  $navbarMenu.on("shown.bs.collapse", function () {
    const shouldClose = closeWhenShown;
    closeWhenShown = false;
    if (shouldClose && !navbarMenu.contains(document.activeElement)) {
      closeMobileMenu(document.activeElement);
    }
  });

  $navbarMenu.on("hidden.bs.collapse", function () {
    const focusedElement = focusToReveal;
    focusToReveal = null;
    closeWhenShown = false;

    if (!focusedElement || document.activeElement !== focusedElement || navbar.contains(focusedElement) || focusedElement === document.body) {
      return;
    }

    const navbarStyle = getComputedStyle(navbar);
    const navbarRect = navbar.getBoundingClientRect();
    const focusRect = focusedElement.getBoundingClientRect();
    const overlapTop = Math.max(focusRect.top, navbarRect.top, 0);
    const overlapBottom = Math.min(focusRect.bottom, navbarRect.bottom, window.innerHeight);
    if (
      (navbarStyle.position === "fixed" || navbarStyle.position === "sticky") &&
      overlapTop < overlapBottom &&
      navbar.contains(
        document.elementFromPoint(Math.max(0, Math.min((focusRect.left + focusRect.right) / 2, window.innerWidth - 1)), (overlapTop + overlapBottom) / 2)
      )
    ) {
      window.scrollBy(0, focusRect.top - navbarRect.bottom - 8);
    }
  });

  navbar.addEventListener("keydown", function (event) {
    const mobileMenuOpen = navbarToggle.getClientRects().length > 0 && navbarToggle.getAttribute("aria-expanded") === "true";
    if (!mobileMenuOpen) {
      return;
    }

    if (event.key === "Escape" && !navbar.querySelector(".dropdown-menu.show")) {
      event.preventDefault();
      navbarToggle.focus();
      closeMobileMenu(navbarToggle);
    } else if (event.key === "Tab") {
      const fromMenu = navbarMenu.contains(event.target);
      setTimeout(function () {
        const focusedElement = document.activeElement;
        if (!navbarMenu.contains(focusedElement) && (focusedElement !== navbarToggle || fromMenu)) {
          closeMobileMenu(focusedElement);
        }
      }, 0);
    }
  });
})();
