(() => {
  const ninjaKeys = document.querySelector("ninja-keys");
  const searchToggle = document.getElementById("search-toggle");
  const navbarToggle = document.querySelector("#navbar .navbar-toggler");
  let searchReturnFocus = null;
  let openedFromSearchButton = false;

  searchToggle.addEventListener("click", () => {
    searchReturnFocus = searchToggle;
    openedFromSearchButton = true;

    const $navbarMenu = $("#navbarNav");
    if ($navbarMenu.hasClass("show")) {
      $navbarMenu.collapse("hide");
    } else if ($navbarMenu.hasClass("collapsing") && navbarToggle.getAttribute("aria-expanded") === "true") {
      $navbarMenu.one("shown.bs.collapse", () => $navbarMenu.collapse("hide"));
    }
    ninjaKeys.open();
  });

  document.addEventListener(
    "keydown",
    (event) => {
      const searchShortcut = (event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey && event.key.toLowerCase() === "k";

      if (searchShortcut && !ninjaKeys.visible) {
        searchReturnFocus = document.activeElement;
        openedFromSearchButton = false;
      } else if (ninjaKeys.visible && (event.key === "Escape" || searchShortcut)) {
        requestAnimationFrame(() => {
          if (ninjaKeys.visible || (document.activeElement !== ninjaKeys && document.activeElement !== document.body)) {
            return;
          }

          let focusTarget = searchReturnFocus;
          if (!focusTarget || focusTarget === document.body || !focusTarget.isConnected) {
            focusTarget = searchToggle;
          }
          if (
            focusTarget.closest("#navbarNav") &&
            navbarToggle.getClientRects().length &&
            (openedFromSearchButton || navbarToggle.getAttribute("aria-expanded") !== "true")
          ) {
            focusTarget = navbarToggle;
          }
          if (focusTarget.getClientRects().length && getComputedStyle(focusTarget).visibility === "visible") {
            focusTarget.focus();
          }
        });
      }
    },
    true
  );
})();
