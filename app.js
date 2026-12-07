/**
 * Controlador principal de Conecta Salud.
 * Gestiona el renderizado de vistas previas, modales accesibles y preferencias visuales.
 */
document.addEventListener("DOMContentLoaded", () => {
  const announcer = document.getElementById("sr-announcer");

  function announce(message) {
    if (!announcer) return;
    announcer.textContent = "";
    requestAnimationFrame(() => {
      announcer.textContent = message;
    });
  }

  /* ========================================================================
     1. MÓDULO DE ACCESIBILIDAD VISUAL (Texto grande y Alto contraste)
     ======================================================================== */
  const AccessibilityController = (() => {
    const btnLargeText = document.getElementById("btn-toggle-text");
    const btnHighContrast = document.getElementById("btn-toggle-contrast");
    const htmlEl = document.documentElement;

    function toggleMode(button, className, activeLabel, inactiveLabel) {
      const isPressed = button.getAttribute("aria-pressed") === "true";
      const nextState = !isPressed;
      button.setAttribute("aria-pressed", String(nextState));
      htmlEl.classList.toggle(className, nextState);
      announce(nextState ? activeLabel : inactiveLabel);
    }

    function init() {
      btnLargeText?.addEventListener("click", () => {
        toggleMode(
          btnLargeText,
          "large-text",
          "Tamaño de texto grande activado.",
          "Tamaño de texto estándar restaurado."
        );
      });

      btnHighContrast?.addEventListener("click", () => {
        toggleMode(
          btnHighContrast,
          "high-contrast",
          "Modo de alto contraste activado.",
          "Modo de contraste estándar restaurado."
        );
      });
    }

    return { init };
  })();

  /* ========================================================================
     2. MÓDULO DE RENDERIZADO DE DATOS E ICONOS
     ======================================================================== */
  const DashboardRenderer = (() => {
    function injectSectionIcons() {
      document.getElementById("icon-section-consejos").innerHTML = ICONS.heartHealth;
      document.getElementById("icon-section-consultas").innerHTML = ICONS.doctor;
      document.getElementById("icon-section-sedes").innerHTML = ICONS.hospital;

      document.getElementById("modal-icon-consejos").innerHTML = ICONS.heartHealth;
      document.getElementById("modal-icon-consultas").innerHTML = ICONS.doctor;
      document.getElementById("modal-icon-sedes").innerHTML = ICONS.hospital;
    }

    function renderConsejos() {
      const previewContainer = document.getElementById("preview-consejos");
      const modalList = document.getElementById("modal-list-consejos");

      // Muestra en pantalla principal
      const destacados = CONECTA_SALUD_DATA.consejos.filter((item) => item.destacado);
      previewContainer.innerHTML = destacados
        .map(
          (item) => `
          <div class="consejo-chip" role="listitem">
            <span class="consejo-chip-icon" aria-hidden="true">${ICONS[item.icono]}</span>
            <span>${item.tituloCorto}</span>
          </div>
        `
        )
        .join("");

      // Listado completo en modal "Buenos hábitos"
      modalList.innerHTML = CONECTA_SALUD_DATA.consejos
        .map(
          (item) => `
          <li class="habito-item">
            <span class="habito-icon-circle" aria-hidden="true">${ICONS[item.icono]}</span>
            <div>
              <h3 class="habito-titulo">${item.tituloCompleto}</h3>
              <p class="habito-detalle">${item.detalle}</p>
            </div>
          </li>
        `
        )
        .join("");
    }

    function renderConsultas() {
      const previewList = document.getElementById("preview-consultas");
      const modalList = document.getElementById("modal-list-consultas");

      // Muestra en pantalla principal
      const destacadas = CONECTA_SALUD_DATA.consultas.filter((item) => item.destacado);
      previewList.innerHTML = destacadas
        .map(
          (item) => `
          <li class="consulta-row">
            <div class="consulta-main-info">
              <span class="consulta-avatar" aria-hidden="true">${ICONS.doctor}</span>
              <div>
                <p class="consulta-title">${item.doctor} — ${item.motivo}</p>
                <p class="consulta-meta">${item.sede} · ${item.hora}</p>
              </div>
            </div>
            <span class="consulta-date-pill" aria-label="Fecha: ${item.fecha}">${item.fecha}</span>
          </li>
        `
        )
        .join("");

      // Listado completo en modal "Consultas"
      modalList.innerHTML = CONECTA_SALUD_DATA.consultas
        .map(
          (item) => `
          <li class="consulta-full-card">
            <div class="consulta-full-top">
              <div class="consulta-main-info">
                <span class="consulta-avatar" aria-hidden="true">${ICONS.doctor}</span>
                <div>
                  <h3 class="consulta-title">${item.doctor} — ${item.motivo}</h3>
                  <p class="consulta-meta">${item.sede} · ${item.fecha} (${item.hora})</p>
                </div>
              </div>
              <span class="consulta-status">${item.estado}</span>
            </div>
            <p class="consulta-meta"><strong>Indicaciones:</strong> ${item.indicaciones}</p>
          </li>
        `
        )
        .join("");
    }

    function renderSedes() {
      const previewContainer = document.getElementById("preview-sedes");
      const modalGrid = document.getElementById("modal-list-sedes");

      // Muestra única en pantalla principal
      const sedePrincipal =
        CONECTA_SALUD_DATA.sedes.find((s) => s.destacado) || CONECTA_SALUD_DATA.sedes[0];

      previewContainer.innerHTML = `
        <article class="sede-preview-card" aria-label="Sede destacada: ${sedePrincipal.nombre}">
          <div class="sede-visual-box" aria-hidden="true">${ICONS.hospital}</div>
          <div>
            <h3 class="sede-name">${sedePrincipal.nombre}</h3>
            <p class="sede-address"><strong>Dirección:</strong> ${sedePrincipal.direccion}</p>
            <p class="sede-reference">${sedePrincipal.referencia}</p>
          </div>
          <div class="especialidades-list" aria-label="Especialidades destacadas">
            ${sedePrincipal.especialidades
              .map(
                (esp) => `
                <span class="especialidad-badge">
                  ${ICONS[esp.icono]}
                  <span>${esp.nombre}</span>
                </span>
              `
              )
              .join("")}
          </div>
        </article>
      `;

      // Listado completo en modal "Sedes"
      modalGrid.innerHTML = CONECTA_SALUD_DATA.sedes
        .map(
          (sede) => `
          <article class="sede-full-card" role="listitem">
            <div class="sede-full-header">
              <div class="sede-visual-box" aria-hidden="true">${ICONS.hospital}</div>
              <div>
                <h3 class="sede-name">${sede.nombre}</h3>
                <p class="sede-address"><strong>Dirección:</strong> ${sede.direccion}</p>
                <p class="sede-reference">${sede.referencia}</p>
                <p class="consulta-meta"><strong>Horario:</strong> ${sede.horario}</p>
              </div>
            </div>
            <div class="sede-especialidades-box">
              <p class="especialidades-label">Especialidades</p>
              <div class="especialidades-list">
                ${sede.especialidades
                  .map(
                    (esp) => `
                    <span class="especialidad-badge">
                      ${ICONS[esp.icono]}
                      <span>${esp.nombre}</span>
                    </span>
                  `
                  )
                  .join("")}
              </div>
            </div>
          </article>
        `
        )
        .join("");
    }

    function init() {
      injectSectionIcons();
      renderConsejos();
      renderConsultas();
      renderSedes();
    }

    return { init };
  })();

  /* ========================================================================
     3. MÓDULO DE CONTROL DE MODALES ACCESIBLES (<dialog>)
     ======================================================================== */
  const ModalController = (() => {
    let lastTriggerButton = null;

    function openModal(modalId, triggerEl) {
      const dialog = document.getElementById(modalId);
      if (!dialog) return;

      lastTriggerButton = triggerEl;
      dialog.showModal();

      // Enfoca el botón "Regresar" para navegación inmediata por teclado
      const backButton = dialog.querySelector("[data-close-modal]");
      backButton?.focus();

      const title = dialog.querySelector(".modal-title")?.textContent || "Ventana";
      announce(`Se abrió la ventana de ${title}.`);
    }

    function closeModal(dialog) {
      if (!dialog || !dialog.open) return;
      dialog.close();
      if (lastTriggerButton) {
        lastTriggerButton.focus();
      }
      announce("Ventana cerrada. Volviste a la pantalla principal.");
    }

    function init() {
      // Botones "Ver todos"
      document.querySelectorAll("[data-open-modal]").forEach((btn) => {
        btn.addEventListener("click", () => {
          openModal(btn.dataset.openModal, btn);
        });
      });

      // Botones "Regresar" dentro de cada modal
      document.querySelectorAll("[data-close-modal]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const parentDialog = btn.closest("dialog");
          closeModal(parentDialog);
        });
      });

      // Cierre al hacer clic fuera de la superficie del modal y gestión de foco tras Escape
      document.querySelectorAll("dialog.app-modal").forEach((dialog) => {
        dialog.addEventListener("click", (event) => {
          if (event.target === dialog) {
            closeModal(dialog);
          }
        });

        dialog.addEventListener("close", () => {
          if (lastTriggerButton) {
            lastTriggerButton.focus();
          }
        });
      });
    }

    return { init };
  })();

  AccessibilityController.init();
  DashboardRenderer.init();
  ModalController.init();
});