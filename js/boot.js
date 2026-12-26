/* Birinchi chizishdan oldin ishlaydi: saqlangan mavzu va tilni o'qiydi. */
window.DX = window.DX || {};

DX.store = {
  get(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  },
  set(key, value) {
    try { localStorage.setItem(key, value); } catch { /* xotira yopiq bo'lsa ham sayt ishlayveradi */ }
  },
};

DX.setTheme = (theme) => {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]').content = theme === "dark" ? "#0a0f1c" : "#ffffff";
};

DX.systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

(() => {
  const theme = DX.store.get("dx-theme");
  DX.setTheme(theme === "dark" || theme === "light" ? theme : DX.systemTheme.matches ? "dark" : "light");

  const lang = DX.store.get("dx-lang");
  DX.lang = ["uz", "en", "ru"].includes(lang) ? lang : "uz";
  document.documentElement.lang = DX.lang;
  document.documentElement.classList.add("js");
})();
