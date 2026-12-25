document.addEventListener("DOMContentLoaded", () => {
  const openMenuBtn = document.getElementById("openMenuBtn");
  const closeMenuBtn = document.getElementById("closeMenuBtn");
  const sideDrawer = document.getElementById("sideDrawer");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const drawerLinks = document.querySelectorAll(".drawer-link");

  const closeCardBtn = document.getElementById("closeCardBtn");
  const promoCard = document.getElementById("promoCard");

  const langButtons = document.querySelectorAll(".lang-btn");

  const translations = {
    id: {
      nav_menu: "MENU",
      nav_contact: "KONTAK",
      drawer_home: "BERANDA",
      drawer_showcase: "SOROTAN",
      drawer_contact: "KONTAK",
      hero_subtitle: "KISAH TENTANG PROPORSI DAN KETERAMPILAN.",
      hero_cta: "JELAJAHI LEBIH LANJUT",
      showcase_title: "SOROTAN TERPILIH",
      showcase_note: "Arsip dan sorotan utama EMCO akan tampil di bagian ini.",
      contact_title: "KONTAK & KERJA SAMA",
      contact_note: "Gunakan kanal resmi publik untuk kerja sama dan pertanyaan.",
      footer_legal: "Catatan Hukum",
      footer_privacy: "Kebijakan Privasi",
      footer_cookies: "Kebijakan Cookie",
      footer_lang_label: "BAHASA",
      promo_text: "Update terbaru dan arsip publik tersedia.",
      promo_cta: "LIHAT ARSIP",
      open_menu_aria: "Buka menu",
      close_menu_aria: "Tutup menu",
      close_card_aria: "Tutup"
    },
    en: {
      nav_menu: "MENU",
      nav_contact: "CONTACT",
      drawer_home: "HOME",
      drawer_showcase: "SHOWCASE",
      drawer_contact: "CONTACT",
      hero_subtitle: "A STORY OF PROPORTION AND CRAFTSMANSHIP.",
      hero_cta: "DISCOVER MORE",
      showcase_title: "SELECTED HIGHLIGHTS",
      showcase_note: "Featured EMCO archives and highlights will appear in this section.",
      contact_title: "CONTACT & INQUIRIES",
      contact_note: "Use official public channels for collaborations and inquiries.",
      footer_legal: "Legal Notice",
      footer_privacy: "Privacy Policy",
      footer_cookies: "Cookie Policy",
      footer_lang_label: "LANGUAGE",
      promo_text: "Latest updates and public archive available.",
      promo_cta: "VIEW ARCHIVE",
      open_menu_aria: "Open menu",
      close_menu_aria: "Close menu",
      close_card_aria: "Close"
    }
  };

  function applyLanguage(lang) {
    const chosen = translations[lang] ? lang : "id";
    const dict = translations[chosen];

    document.documentElement.lang = chosen;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    openMenuBtn?.setAttribute("aria-label", dict.open_menu_aria);
    closeMenuBtn?.setAttribute("aria-label", dict.close_menu_aria);
    closeCardBtn?.setAttribute("aria-label", dict.close_card_aria);

    langButtons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === chosen);
    });
  }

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

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });
});
