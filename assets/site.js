/* RU / EN switch. Russian is the original text, English lives in data-en. */

(function () {
  var STORE_KEY = "aeroflot-lang";
  var nodes = [].slice.call(document.querySelectorAll("[data-en]"));
  var ghosts = [].slice.call(document.querySelectorAll("[data-ghost-en]"));
  var metaDescription = document.querySelector('meta[name="description"]');
  var root = document.documentElement;
  var isHome = !!document.getElementById("hero-print");

  var copy = {
    ru: {
      title: "Sonnet360 — ИИ-инструменты на русском",
      description: "Портфолио Sonnet360: плагины для DeepSeek Harness, русификаторы ИИ-редакторов, локальные модели. Открытый код на GitHub."
    },
    en: {
      title: "Sonnet360 — AI tools in Russian",
      description: "Portfolio of Sonnet360: DeepSeek Harness plugins, Russian localization for AI editors, local models. Open source on GitHub."
    }
  };

  nodes.forEach(function (node) {
    if (typeof node.dataset.ru !== "string") {
      node.dataset.ru = node.textContent;
    }
  });

  function applyLanguage(lang) {
    var next = lang === "en" ? "en" : "ru";

    nodes.forEach(function (node) {
      node.textContent = next === "en" ? node.dataset.en : node.dataset.ru;
    });

    ghosts.forEach(function (node) {
      node.setAttribute(
        "data-ghost",
        next === "en" ? node.dataset.ghostEn : node.dataset.ru
      );
    });

    root.setAttribute("lang", next);
    root.setAttribute("data-lang", next);
    if (isHome) {
      document.title = copy[next].title;
      if (metaDescription) {
        metaDescription.setAttribute("content", copy[next].description);
      }
    }

    [].forEach.call(document.querySelectorAll("[data-set-lang]"), function (button) {
      var active = button.dataset.setLang === next;
      button.classList.toggle("is-on", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  [].forEach.call(document.querySelectorAll("[data-set-lang]"), function (button) {
    button.addEventListener("click", function () {
      var lang = button.dataset.setLang === "en" ? "en" : "ru";
      applyLanguage(lang);
      try {
        localStorage.setItem(STORE_KEY, lang);
      } catch (error) {
        /* private mode: the switch still works, it just does not remember */
      }
    });
  });

  var saved = null;
  try {
    saved = localStorage.getItem(STORE_KEY);
  } catch (error) {
    saved = null;
  }

  applyLanguage(saved === "en" ? "en" : "ru");
})();
