/* Shaxsiy ma'lumotlar va havolalar. Bo'sh qoldirilgan havola saytda ko'rinmaydi. */
window.DX = window.DX || {};

DX.profile = {
  name: "Diyorbek Xasanboyev",
  email: "info@diyorbek.uz",
  available: true, // false bo'lsa, "yangi loyihalarga ochiq" belgisi yashirinadi

  // Sayt joylangan to'liq manzil, masalan "https://username.github.io/portfolio/".
  // To'ldirgach `node tools/build.mjs` ni ishga tushiring (SEO va Open Graph uchun).
  siteUrl: "https://diyorbek-tech.github.io/diyorbek21/",

  socials: [
    { id: "github", label: "GitHub", handle: "Diyorbek-tech", url: "https://github.com/Diyorbek-tech" },
    { id: "linkedin", label: "LinkedIn", handle: "diyorbek-xasanboyev", url: "https://www.linkedin.com/in/diyorbek-xasanboyev-153b98252/" },
    { id: "telegram", label: "Telegram", handle: "@diyorbek_xasanboyev", url: "https://t.me/diyorbek_xasanboyev" },
  ],
};
