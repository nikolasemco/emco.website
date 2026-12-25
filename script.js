document.addEventListener("DOMContentLoaded", () => {
  const openMenuBtn = document.getElementById("openMenuBtn");
  const closeMenuBtn = document.getElementById("closeMenuBtn");
  const sideDrawer = document.getElementById("sideDrawer");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const drawerLinks = document.querySelectorAll(".drawer-link");

  const closeCardBtn = document.getElementById("closeCardBtn");
  const promoCard = document.getElementById("promoCard");

  function setDrawerState(isOpen) {
    if (!sideDrawer || !drawerBackdrop) return;
    sideDrawer.classList.toggle("is-open", isOpen);
    drawerBackdrop.classList.toggle("is-open", isOpen);
    sideDrawer.setAttribute("aria-hidden", String(!isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  }

  openMenuBtn?.addEventListener("click", () => setDrawerState(true));
  closeMenuBtn?.addEventListener("click", () => setDrawerState(false));
  drawerBackdrop?.addEventListener("click", () => setDrawerState(false));

  drawerLinks.forEach((link) => {
    link.addEventListener("click", () => setDrawerState(false));
  });

  closeCardBtn?.addEventListener("click", () => {
    promoCard?.classList.add("is-hidden");
  });
});
