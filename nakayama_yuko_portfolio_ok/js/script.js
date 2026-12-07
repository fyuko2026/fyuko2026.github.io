document.addEventListener("DOMContentLoaded", function () {
  var translations = {
    en: {
      "language-label": "Choose language",
      intro: "A collection of websites I learned to create from scratch between June and December 2026. I'm excited to keep learning!",
      "time-1": "Production time: 1 hour",
      "time-2": "Production time: 2 hours",
      "time-3": "Production time: 3 hours",
      "url-label": "URL:",
      "wedding-description": "I downloaded free images from O-DAN, chose fonts with Google Fonts, added parallax, and embedded a map using Google Maps.",
      "wedding-comment": "★ I really enjoyed choosing the photos and colors. I learned how parallax adds movement, depth, and elegance.",
      "jewelry-description": "I downloaded free images from O-DAN and worked with Gemini on product descriptions that showcase the items. I also used Grid on the home page.",
      "jewelry-comment": "★ I enjoyed creating the overall look, starting with photo selection. I learned how to use Grid.",
      "interior-description": "I downloaded free images from O-DAN and worked with Gemini on product descriptions that showcase the items. I added parallax and used Grid for the product descriptions.",
      "interior-comment": "★ I also enjoyed creating a distinctive look through photo selection. I want to make more use of Grid.",
      "coffee-description": "I generated the illustrations for the home page with Gemini, downloaded free photos from O-DAN, and chose fonts using Google Fonts. I added scrolling text with a ticker animation, a database using MAMP and WordPress, a two-column layout, and a slideshow.",
      "coffee-comment": "★ This feature-packed site was a series of exciting discoveries.",
      "arita-description": "I gave Copilot a brief in Markdown and refined the site through vibe coding. I wanted people to be able to explore while viewing it on their phones, so I chose a simple, centered vertical layout that's easy to use on mobile. I downloaded and added the photos myself.",
      "arita-comment": "★ A site for touring Arita-yaki pottery studios. I asked for an orienteering-style tour between studios and was amazed by how closely the result matched my vision.",
      "sorujio-description": "I gave Copilot a brief in Markdown and refined the site through vibe coding. I added a stock video to the main visual to create movement and establish the mood.",
      "sorujio-comment": "★ A site for listening to Solfeggio frequencies. I asked Copilot for a full-screen hero layout, descriptions of nine frequencies and their effects, and a mysterious atmosphere. I'm pleased with how the features and colors turned out. I love using immersive, full-screen images and videos to make a strong first impression.",
      "russia-description": "I gave Copilot a brief in Markdown and refined the site through vibe coding. I added an illustration of Russia generated with Gemini to the main visual. Since this is a community-driven site, it will be connected to a database on a hosted server.",
      "russia-comment": "★ A community site where users can share Russian restaurants across all 47 prefectures of Japan and add them to a map. I first asked Copilot to map Russian restaurants across the country, but only four appeared, so I changed the concept to let users submit restaurants themselves. I used colors and photos to showcase Russian cuisine.",
      "flame-description": "I combined videos of a starry sky, the moon, the aurora, and dawn generated with ChatGPT, then added a stock campfire video and music with Copilot. By specifying which scenes should appear at particular points in the lyrics, I was able to create a video and soundtrack that match the song.",
      "flame-comment": "★ I finally tried something I've always wanted to do!",
      "gacha-title": "Gacha",
      "gacha-description": "I found the variable-based mechanics fascinating. I'll reread the code carefully to understand how it works.",
      "fukuoka-comment": "★ It was fun to work with so many different features.",
      "xmas-comment": "★ I created one side, flipped it, and made lots of symmetrical ornaments for this banner.",
      "portrait-description": "I created a portrait banner using the pen tool.",
      "summer-comment": "★ I used tone curves to add shadows and highlights to the eyes.",
      "lawson-title": "Lawson",
      "lawson-comment": "★ I enjoy making banners by layering images, since I'm not good at drawing.",
      "sale-comment": "★ Using the ruler tool was fun.",
      certifications: "Secretary Skills Test, Grade 2; Privacy Mark internal auditor",
      "about-description": "After working in television program production and TV commercial production, I began learning web design as a first step toward exploring a new field. I hope to bring a fresh perspective by thinking about each project from the client's point of view. I love traveling and would like to start dancing again.",
      "contact-description": "Please contact me via social media or email.",
      "top-label": "Back to top",
      "video-fallback": "This browser cannot play the video."
    },
    ru: {
      "language-label": "Выбрать язык",
      intro: "Сборник сайтов, созданных в процессе обучения с нуля с июня по декабрь 2026 года. Хочу и дальше учиться новому!",
      "time-1": "Время работы: 1 час",
      "time-2": "Время работы: 2 часа",
      "time-3": "Время работы: 3 часа",
      "url-label": "Сайт:",
      "wedding-description": "Я скачала бесплатные изображения с O-DAN, выбрала шрифты в Google Fonts, добавила эффект параллакса и карту Google Maps.",
      "wedding-comment": "★ Мне очень понравилось подбирать фотографии и цвета. Я поняла, как параллакс добавляет динамику, глубину и выразительность.",
      "jewelry-description": "Я скачала бесплатные изображения с O-DAN и вместе с Gemini подготовила описания, подчёркивающие достоинства товаров. На главной странице также использовала Grid.",
      "jewelry-comment": "★ Мне понравилось создавать общее настроение, начиная с выбора фотографий. Я освоила Grid.",
      "interior-description": "Я скачала бесплатные изображения с O-DAN и вместе с Gemini подготовила описания, подчёркивающие достоинства товаров. Добавила параллакс и использовала Grid для описаний.",
      "interior-comment": "★ Мне также понравилось создавать атмосферу с помощью фотографий. Хочу чаще использовать Grid.",
      "coffee-description": "Иллюстрации для главной страницы созданы с помощью Gemini, бесплатные фотографии скачаны с O-DAN, а шрифты выбраны в Google Fonts. Я добавила бегущую строку с ticker-анимацией, базу данных на MAMP и WordPress, двухколоночную компоновку и слайд-шоу.",
      "coffee-comment": "★ В этом насыщенном функциями сайте меня ждал один приятный сюрприз за другим.",
      "arita-description": "Я дала Copilot задание в формате Markdown и дорабатывала сайт с помощью вайб-кодинга. Мне хотелось, чтобы по сайту можно было путешествовать прямо с телефона, поэтому я выбрала простую вертикальную компоновку с выравниванием по центру, удобную для смартфонов. Фотографии скачала и добавила самостоятельно.",
      "arita-comment": "★ Сайт для экскурсии по мастерским керамики Арита-яки. Я попросила создать маршрут между мастерскими в формате ориентирования и была удивлена, насколько результат совпал с моими пожеланиями.",
      "sorujio-description": "Я дала Copilot задание в формате Markdown и дорабатывала сайт с помощью вайб-кодинга. Добавила стоковое видео в главный экран, чтобы создать движение и нужное настроение.",
      "sorujio-comment": "★ Сайт для прослушивания частот сольфеджио. Я попросила Copilot сделать полноэкранный главный экран, описать девять частот и их воздействие, а также создать загадочную атмосферу. Мне понравились получившиеся функции и цвета. Люблю задавать первое впечатление с помощью полноэкранных изображений и видео.",
      "russia-description": "Я дала Copilot задание в формате Markdown и дорабатывала сайт с помощью вайб-кодинга. На главный экран добавила иллюстрацию России, созданную в Gemini. Это сайт для участия пользователей, поэтому для его реализации потребуется сервер с базой данных.",
      "russia-comment": "★ Сайт сообщества, где пользователи добавляют на карту рестораны русской кухни из 47 префектур Японии. Сначала я попросила Copilot отметить на карте все рестораны русской кухни, но он показал только четыре, поэтому изменила идею: теперь рестораны добавляют сами пользователи. Цвета и фотографии помогают раскрыть привлекательность русской кухни.",
      "flame-description": "Я объединила созданные ChatGPT видео звёздного неба, движения луны, северного сияния и рассвета, добавила стоковое видео костра и музыку с помощью Copilot. Указывая, какие сцены должны появляться в определённые моменты текста песни, я создала видео и музыку, соответствующие композиции.",
      "flame-comment": "★ Я наконец попробовала то, что давно хотела сделать!",
      "gacha-title": "Гача",
      "gacha-description": "Меня заинтересовал принцип работы на основе переменных. Ещё раз внимательно перечитаю код, чтобы разобраться в механике.",
      "fukuoka-comment": "★ Было интересно работать с таким количеством разных функций.",
      "xmas-comment": "★ Я создала одну половину, отразила её и сделала для этого баннера много симметричных украшений.",
      "portrait-description": "Я создала баннер с портретом с помощью инструмента «Перо».",
      "summer-comment": "★ С помощью кривых тона я добавила тени и блики в глаза.",
      "lawson-title": "Lawson",
      "lawson-comment": "★ Я люблю создавать баннеры, накладывая изображения друг на друга, потому что рисую не очень хорошо.",
      "sale-comment": "★ Мне понравилось пользоваться линейкой.",
      certifications: "Экзамен по секретарскому делу, 2-й уровень; внутренний аудитор Privacy Mark",
      "about-description": "После работы над телевизионными программами и рекламными роликами я начала изучать веб-разработку, чтобы сделать первый шаг в новой для себя области. Я хочу привносить свежий взгляд, думая о каждом проекте с точки зрения клиента. Я люблю путешествовать и хотела бы снова начать танцевать.",
      "contact-description": "Связаться со мной можно через социальные сети или по электронной почте.",
      "top-label": "Наверх",
      "video-fallback": "Этот браузер не поддерживает воспроизведение видео."
    }
  };
  var languageButtons = document.querySelectorAll("[data-language]");

  function setLanguage(language) {
    if (language !== "ja" && !translations[language]) return;
    var dictionary = translations[language] || {};

    document.documentElement.lang = language;
    document.querySelectorAll("[data-i18n]").forEach(function (element) {
      var key = element.getAttribute("data-i18n");
      if (language === "ja") {
        element.textContent = element.getAttribute("data-ja") || element.dataset.defaultText;
      } else if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
        element.textContent = dictionary[key];
      }
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach(function (element) {
      var key = element.getAttribute("data-i18n-aria-label");
      var label = language === "ja" ? element.dataset.defaultAriaLabel : dictionary[key];
      if (label) element.setAttribute("aria-label", label);
    });
    languageButtons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.getAttribute("data-language") === language));
    });
    document.title = language === "ja"
      ? "YUKO NAKAYAMA ポートフォリオ"
      : language === "en" ? "YUKO NAKAYAMA Portfolio" : "Портфолио YUKO NAKAYAMA";
    var description = language === "ja"
      ? "YUKO NAKAYAMAのポートフォリオサイトです"
      : language === "en"
        ? "The portfolio of YUKO NAKAYAMA."
        : "Портфолио YUKO NAKAYAMA.";
    document.querySelector('meta[name="description"]').setAttribute("content", description);
    document.querySelector('meta[property="og:description"]').setAttribute("content", description);
    document.querySelector('meta[property="og:title"]').setAttribute("content", document.title);
  }

  document.querySelectorAll("[data-i18n]").forEach(function (element) {
    element.dataset.defaultText = element.textContent.trim();
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach(function (element) {
    element.dataset.defaultAriaLabel = element.getAttribute("aria-label");
  });
  languageButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      setLanguage(button.getAttribute("data-language"));
    });
  });

  document.querySelectorAll('.gnav a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      var target = document.querySelector(link.hash);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      history.pushState(null, "", link.hash);
    });
  });

  var pageTop = document.getElementById("js-page-top");
  if (pageTop) {
    pageTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
      history.pushState(null, "", "#");
    });
  }
});
