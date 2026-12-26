/* Aloqa formasi: maydonlarni tekshiradi va pochta dasturini tayyor xat bilan ochadi. */
(() => {
  const { t, profile } = DX;
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  const FIELDS = ["name", "email", "subject", "message"];
  let statusKey = "";

  const value = (name) => form.elements[name].value.trim();
  const isValid = (name) => {
    if (name === "email") return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value(name));
    return value(name).length >= (name === "message" ? 10 : 1);
  };
  const body = () => `${value("message")}\n\n${value("name")}\n${value("email")}`;

  const showField = (name, ok) => {
    form.elements[name].setAttribute("aria-invalid", String(!ok));
    document.getElementById(`e-${name}`).textContent = ok ? "" : t(`form.err.${name}`);
  };

  const setStatus = (key) => {
    statusKey = key;
    status.className = `form-status field-wide ${key === "form.invalid" ? "error" : "success"}`;
    status.textContent = key ? t(key) : "";
    if (key !== "form.mailOpened") return;
    const copy = document.createElement("button");
    copy.type = "button";
    copy.className = "button";
    copy.textContent = t("form.copy");
    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(`${value("subject")}\n\n${body()}`);
        copy.textContent = t("form.copied");
      } catch {
        copy.textContent = t("form.copyFailed");
      }
    });
    status.append(copy);
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    FIELDS.forEach((name) => showField(name, isValid(name)));
    const invalid = FIELDS.find((name) => !isValid(name));
    if (invalid) {
      setStatus("form.invalid");
      form.elements[invalid].focus();
      return;
    }
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(value("subject"))}&body=${encodeURIComponent(body())}`;
    setStatus("form.mailOpened");
  });

  form.addEventListener("input", ({ target }) => {
    if (target.getAttribute("aria-invalid") !== "true" || !isValid(target.name)) return;
    showField(target.name, true);
    if (!form.querySelector('[aria-invalid="true"]')) setStatus("");
  });

  // Til almashganda ko'rinib turgan xabarlarni ham tarjima qiladi
  DX.refreshForm = () => {
    form.querySelectorAll('[aria-invalid="true"]').forEach((el) => showField(el.name, false));
    if (statusKey) setStatus(statusKey);
  };
})();
