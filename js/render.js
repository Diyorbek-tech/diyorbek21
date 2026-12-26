/* Ma'lumot fayllaridan ko'nikma, loyiha, tajriba va aloqa bloklarini chizadi. */
(() => {
  const { t } = DX;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  // Oddiy matn (masalan "Python") o'zicha, { uz, en, ru } esa tarjima bo'lib chiqadi
  const text = (v) => esc(typeof v === "object" ? t(v) : v);
  const icon = (id) => `<svg aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const external = (url, inner, cls = "") =>
    `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener">${inner}<span class="visually-hidden"> (${text(t("a11y.newTab"))})</span></a>`;
  const list = (items, cls) => `<ul class="${cls}">${items.map((i) => `<li>${text(i)}</li>`).join("")}</ul>`;

  const period = ({ from, to }) => {
    if (to === undefined) return from;
    return `${from} – ${to === null ? t("experience.present") : to}`;
  };

  const cover = (p) =>
    `<div class="cover${p.cover.logo ? " cover-logo" : ""}"><img src="${p.cover.src}" width="${p.cover.width}" height="${p.cover.height}" alt="${esc(p.name)}: ${text(p.subtitle)}" loading="lazy" decoding="async"></div>`;

  const links = (p) =>
    (p.demo ? external(p.demo, `${icon("external")}${text(t("projects.demo"))}`, "button") : "") +
    (p.github
      ? external(p.github, `${icon("github")}GitHub`, "button")
      : `<span class="private">${icon("lock")}${text(t("projects.private"))}</span>`);

  const renderSkills = () => {
    $("skills-list").innerHTML = DX.skills
      .map((g) => `<section class="skill reveal"><h3>${text(g.title)}</h3>${list(g.items, "tags")}</section>`)
      .join("");
  };

  const renderProjects = () => {
    $("projects-list").innerHTML = DX.projects
      .map((p) => `
        <article class="project reveal">
          ${cover(p)}
          <div class="project-body">
            <h3>${esc(p.name)}</h3>
            <p class="project-subtitle">${text(p.subtitle)}</p>
            <p class="project-summary">${text(p.summary)}</p>
            ${list(p.tech, "tags")}
            <div class="actions">
              <button class="button button-main" type="button" data-project="${esc(p.id)}" aria-haspopup="dialog">${text(t("projects.details"))}<span class="visually-hidden">: ${esc(p.name)}</span></button>
              ${links(p)}
            </div>
          </div>
        </article>`)
      .join("");
  };

  const renderExperience = () => {
    $("experience-list").innerHTML = DX.experience
      .map((e) => `
        <li class="reveal">
          <p class="period">${esc(period(e))}</p>
          <div>
            <p class="type">${text(t(`experience.${e.type}`))}</p>
            <h3>${text(e.title)}</h3>
            <p class="place">${text(e.place)}</p>
            ${e.text ? `<p>${text(e.text)}</p>` : ""}
            ${e.link ? external(e.link, text(t("experience.verify")), "text-link") : ""}
          </div>
        </li>`)
      .join("");
  };

  const renderContacts = () => {
    const { email, socials } = DX.profile;
    const active = socials.filter((s) => s.url);
    document.querySelectorAll("[data-socials]").forEach((ul) => {
      ul.innerHTML = active
        .map((s) => `<li>${external(s.url, `${icon(s.id)}<span class="visually-hidden">${esc(s.label)}</span>`, "icon-button")}</li>`)
        .join("");
    });
    $("contact-list").innerHTML =
      `<li><a href="mailto:${esc(email)}">${icon("mail")}<span><small>${text(t("contact.email"))}</small>${esc(email)}</span></a></li>` +
      active.map((s) => `<li>${external(s.url, `${icon(s.id)}<span><small>${esc(s.label)}</small>${esc(s.handle)}</span>`)}</li>`).join("");
  };

  /* Loyiha oynasi */
  const modal = $("project-modal");

  const openProject = (id) => {
    const p = DX.projects.find((item) => item.id === id);
    const section = (key, body) => `<section><h3>${text(t(`projects.${key}`))}</h3>${body}</section>`;
    $("modal-body").innerHTML = `
      <div class="modal-top"><button class="icon-button" type="button" data-close aria-label="${text(t("projects.close"))}">${icon("close")}</button></div>
      ${cover(p)}
      <div class="modal-content">
        <h2 id="modal-title">${esc(p.name)}</h2>
        <p class="project-subtitle">${text(p.subtitle)}, ${esc(p.year)}</p>
        <p class="modal-summary">${text(p.summary)}</p>
        <div class="actions">${links(p)}</div>
        ${section("features", list(t(p.features), "features"))}
        ${section("architecture", `<ol class="architecture">${p.architecture.map((a) => `<li><strong>${esc(a.name)}</strong><span>${text(a.role)}</span></li>`).join("")}</ol>`)}
        ${section("technologies", list(p.tech, "tags"))}
        ${p.screenshots.length ? section("screenshots", `<div class="shots">${p.screenshots.map((s) => `<img src="${s.src}" width="${s.width}" height="${s.height}" alt="${text(s.alt)}" loading="lazy">`).join("")}</div>`) : ""}
      </div>`;
    modal.showModal();
    modal.scrollTop = 0;
    document.documentElement.classList.add("locked");
  };

  $("projects-list").addEventListener("click", (event) => {
    const button = event.target.closest("[data-project]");
    if (button) openProject(button.dataset.project);
  });
  modal.addEventListener("click", (event) => {
    if (event.target === modal || event.target.closest("[data-close]")) modal.close();
  });
  modal.addEventListener("close", () => document.documentElement.classList.remove("locked"));

  DX.render = () => {
    renderSkills();
    renderProjects();
    renderExperience();
    renderContacts();
    $("available").hidden = !DX.profile.available;
    $("year").textContent = new Date().getFullYear();
    $("roles-full").textContent = t("hero.roles").join(", ");
    $("cv-link").href = `assets/cv/Diyorbek-Xasanboyev-CV-${DX.lang}.pdf`;
  };
})();
