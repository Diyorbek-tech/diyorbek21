/* Tarjima: t("kalit") lug'atdan, t({ uz, en, ru }) ma'lumot fayllaridan o'qiydi. */
DX.t = (value) => {
  if (value && typeof value === "object") return value[DX.lang];
  return DX.i18n[DX.lang][value];
};

DX.translatePage = () => {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = DX.t(el.dataset.i18n);
  });
  // data-i18n-attr="aria-label:kalit"
  document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
    const [attr, key] = el.dataset.i18nAttr.split(":");
    el.setAttribute(attr, DX.t(key));
  });
};

DX.setLang = (lang) => {
  DX.lang = lang;
  DX.store.set("dx-lang", lang);
  document.documentElement.lang = lang;
  DX.translatePage();
  document.dispatchEvent(new CustomEvent("dx:lang"));
};
