// Edit these arrays to update the shop directory, editorial notes, and FAQ.
const shops = [
  {
    id: "shibuya",
    name: "長崎飯店 渋谷店",
    area: "渋谷・道玄坂",
    address: "東京都渋谷区道玄坂1-9-1 梅山ビル1F",
    phone: "03-3464-0528",
    url: "https://nagasaki-hanten.jp/shibuya.html",
    comment: "皿うどんは細麺と軟麺（太麺）から選べるとの情報あり。営業・提供状況は来店前にご確認ください。",
    noodle: ["太麺", "やわ麺"],
    image: "main_v.jpg",
    alt: "あんがかかった皿うどんの太麺の写真",
    lat: 35.6585,
    lon: 139.7018,
    status: "軟麺（太麺）あり / 最新状況は要確認"
  },
  {
    id: "takadanobaba",
    name: "長崎飯店 高田馬場店",
    area: "高田馬場",
    address: "東京都新宿区高田馬場2-18-6 柳屋ビルB1F",
    phone: "03-3208-0915",
    url: "https://nagasaki-hanten.jp/takadanobaba.html",
    comment: "皿うどんは細麺と軟麺（太麺）から選べるとの情報あり。営業・提供状況は来店前にご確認ください。",
    noodle: ["太麺", "やわ麺"],
    image: "main_v2.jpg",
    alt: "野菜や海鮮のあんがかかった皿うどんの写真",
    lat: 35.7136,
    lon: 139.7041,
    status: "軟麺（太麺）あり / 最新状況は要確認"
  }
];

const reviews = [
  {
    label: "麺のたのしみ / 01",
    quote: "あんを吸った太麺の、もちっとしたところが好き。",
    note: "やわらかめの食感をじっくり味わいたい日に。"
  },
  {
    label: "麺のたのしみ / 02",
    quote: "野菜たっぷりのあんと一緒に、最後までぺろり。",
    note: "お店ごとに違う具材や味つけを食べ比べるのも楽しみ。"
  },
  {
    label: "麺のたのしみ / 03",
    quote: "「太麺でお願いします」って伝えるのも、忘れずに。",
    note: "麺の選択ができるか、注文前にスタッフへ聞いてみよう。"
  }
];

const faqs = [
  {
    question: "太麺の皿うどんと、やわ麺は同じもの？",
    answer: "お店によって呼び方や麺の太さ・調理法が異なります。このサイトでは、揚げた細麺ではない、ちゃんぽん麺のような太い麺・やわらかい麺の皿うどんを紹介しています。"
  },
  {
    question: "お店ではどう注文すればいいですか？",
    answer: "「皿うどんの太麺（またはやわ麺）はありますか？」と注文前に確認するのがおすすめです。麺を選べないお店や、日によって提供状況が異なる場合もあります。"
  },
  {
    question: "このサイトの写真は各店舗で撮影したものですか？",
    answer: "トップと店舗カードの写真は、このサイトに用意した皿うどんのイメージ写真です。各店舗で実際に提供される料理の写真ではありません。"
  },
  {
    question: "お店を投稿したら、みんなに公開されますか？",
    answer: "いいえ。投稿内容はこの端末のブラウザに保存され、このサイトを見ている他の人には共有されません。公開用のサイトに掲載する場合は、投稿された情報を確認してから管理者が更新してください。"
  }
];

const shopList = document.querySelector("#shop-list");
const mapFrame = document.querySelector("#shop-map");
const mapLabel = document.querySelector("#map-label");
const openMap = document.querySelector("#open-map");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let activeFilter = "all";
let activeShopId = shops[0]?.id ?? "";
let slideIndex = 0;
let slideTimer;

function mapsUrl(shop) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(shop.name + " " + shop.address)}`;
}

function updateMap(shop) {
  if (!shop) return;
  const south = shop.lat - 0.075;
  const north = shop.lat + 0.075;
  const west = shop.lon - 0.105;
  const east = shop.lon + 0.105;
  mapFrame.src = `https://www.openstreetmap.org/export/embed.html?bbox=${west}%2C${south}%2C${east}%2C${north}&layer=mapnik&marker=${shop.lat}%2C${shop.lon}`;
  mapLabel.textContent = `TOKYO / ${shop.area}`;
  openMap.href = `https://www.openstreetmap.org/?mlat=${shop.lat}&mlon=${shop.lon}#map=14/${shop.lat}/${shop.lon}`;
}

function makeShopCard(shop) {
  const card = document.createElement("article");
  card.className = `shop-card${shop.id === activeShopId ? " is-active" : ""}`;
  card.dataset.shopId = shop.id;
  card.tabIndex = 0;
  card.setAttribute("role", "group");
  card.setAttribute("aria-label", `${shop.name}、${shop.noodle.join("・")}。${shop.status}`);

  const image = document.createElement("img");
  image.className = "shop-card-photo";
  image.src = shop.image;
  image.alt = shop.alt;
  image.loading = "lazy";
  card.append(image);

  const content = document.createElement("div");
  content.className = "shop-card-content";
  const topline = document.createElement("div");
  topline.className = "shop-card-topline";
  const area = document.createElement("span");
  area.className = "shop-area";
  area.textContent = shop.area;
  const tag = document.createElement("span");
  tag.className = "noodle-tag";
  tag.textContent = shop.noodle.join(" / ");
  topline.append(area, tag);

  const title = document.createElement("h3");
  title.textContent = shop.name;
  const address = document.createElement("p");
  address.className = "shop-card-address";
  address.textContent = shop.address;
  const phone = document.createElement("p");
  phone.className = "shop-card-address";
  if (shop.phone) {
    phone.append("電話：");
    const phoneLink = document.createElement("a");
    phoneLink.href = `tel:${shop.phone.replace(/[^\d+]/g, "")}`;
    phoneLink.textContent = shop.phone;
    phone.append(phoneLink);
  } else {
    phone.textContent = "電話番号は店舗情報でご確認ください";
  }
  const comment = document.createElement("p");
  comment.className = "shop-card-comment";
  comment.textContent = shop.comment;
  const status = document.createElement("p");
  status.className = "shop-card-address";
  status.textContent = shop.status;
  const actions = document.createElement("div");
  actions.className = "shop-card-action";
  const mapsLink = document.createElement("a");
  mapsLink.href = mapsUrl(shop);
  mapsLink.target = "_blank";
  mapsLink.rel = "noopener noreferrer";
  mapsLink.textContent = "地図・店舗情報 ↗";
  actions.append(mapsLink);
  if (shop.url) {
    try {
      const website = new URL(shop.url);
      if (["https:", "http:"].includes(website.protocol) && !website.hostname.includes("google.com")) {
        const websiteLink = document.createElement("a");
        websiteLink.href = website.href;
        websiteLink.target = "_blank";
        websiteLink.rel = "noopener noreferrer";
        websiteLink.textContent = "公式サイト ↗";
        actions.append(websiteLink);
      }
    } catch (error) {
      console.error(`店舗URLを読み込めませんでした: ${shop.name}`, error);
    }
  }
  content.append(topline, title, address, phone, comment, status, actions);
  card.append(content);

  card.addEventListener("click", (event) => {
    if (event.target.closest("a")) return;
    selectShop(shop.id);
  });
  card.addEventListener("keydown", (event) => {
    if (event.target !== card) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      selectShop(shop.id);
    }
  });
  return card;
}

function renderShops() {
  const filtered = shops.filter((shop) => activeFilter === "all" || shop.noodle.includes(activeFilter));
  if (!filtered.some((shop) => shop.id === activeShopId)) activeShopId = filtered[0]?.id ?? "";
  shopList.replaceChildren();
  document.querySelector("#shop-count").textContent = String(filtered.length).padStart(2, "0");

  if (filtered.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-list";
    empty.textContent = "この麺の種類のお店は、まだ投稿されていません。おすすめのお店を教えてください。";
    shopList.append(empty);
    return;
  }
  filtered.forEach((shop) => shopList.append(makeShopCard(shop)));
  updateMap(filtered.find((shop) => shop.id === activeShopId));
}

function selectShop(shopId) {
  activeShopId = shopId;
  renderShops();
  const selected = [...shopList.children].find((card) => card.dataset.shopId === shopId);
  selected?.scrollIntoView({ block: "nearest", behavior: reducedMotion.matches ? "auto" : "smooth" });
}

document.querySelectorAll(".filter-chip").forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll(".filter-chip").forEach((chip) => {
      const selected = chip === button;
      chip.classList.toggle("is-selected", selected);
      chip.setAttribute("aria-pressed", String(selected));
    });
    renderShops();
  });
});

function loadLocalShops() {
  try {
    const saved = JSON.parse(localStorage.getItem("tokyo-yawamen-shops") || "[]");
    if (!Array.isArray(saved)) throw new Error("投稿データの形式が正しくありません。");
    saved.forEach((shop) => {
      if (shop && typeof shop.name === "string" && typeof shop.address === "string" && ["太麺", "やわ麺"].includes(shop.noodle)) {
        shops.push({
          ...shop,
          noodle: [shop.noodle],
          id: `local-${shop.id}`,
          area: "みんなの投稿",
          lat: 35.6812,
          lon: 139.7671,
          status: "投稿（この端末のみ）",
          image: shop.image || "https://placehold.jp/600x400.png?text=Sara+Udon",
          alt: `${shop.name}の皿うどん写真`
        });
      }
    });
  } catch (error) {
    console.error("保存済みの投稿を読み込めませんでした。", error);
  }
}

function compressImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("写真を読み込めませんでした。"));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error("写真を画像として開けませんでした。"));
      image.onload = () => {
        const scale = Math.min(1, 1000 / Math.max(image.naturalWidth, image.naturalHeight));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
        const context = canvas.getContext("2d");
        if (!context) {
          reject(new Error("写真の処理に失敗しました。"));
          return;
        }
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.78));
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

document.querySelector("#recommend-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const status = document.querySelector("#form-status");
  const data = new FormData(form);
  const photo = data.get("photo");
  status.textContent = "";
  if (photo.size > 5 * 1024 * 1024) {
    status.textContent = "写真は5MB以下のファイルを選んでください。";
    return;
  }
  if (photo.size > 0 && !photo.type.startsWith("image/")) {
    status.textContent = "写真ファイルを選択してください。";
    return;
  }

  try {
    const saved = JSON.parse(localStorage.getItem("tokyo-yawamen-shops") || "[]");
    const image = photo.size > 0 ? await compressImage(photo) : "";
    const contribution = {
      id: `${Date.now()}`,
      name: String(data.get("name")).trim(),
      address: String(data.get("address")).trim(),
      phone: String(data.get("phone")).trim(),
      noodle: String(data.get("noodle")),
      url: String(data.get("url")).trim(),
      comment: String(data.get("comment")).trim(),
      image
    };
    if (!contribution.name || !contribution.address || !["太麺", "やわ麺"].includes(contribution.noodle)) {
      status.textContent = "店名・住所・麺の種類を確認してください。";
      return;
    }
    if (!Array.isArray(saved)) throw new Error("保存済みデータの形式が正しくありません。");
    localStorage.setItem("tokyo-yawamen-shops", JSON.stringify([contribution, ...saved]));
    shops.push({
      ...contribution,
      noodle: [contribution.noodle],
      id: `local-${contribution.id}`,
      area: "みんなの投稿",
      lat: 35.6812,
      lon: 139.7671,
      status: "投稿（この端末のみ）",
      image: image || "https://placehold.jp/600x400.png?text=Sara+Udon",
      alt: `${contribution.name}の皿うどん写真`
    });
    activeFilter = "all";
    document.querySelectorAll(".filter-chip").forEach((chip) => {
      const selected = chip.dataset.filter === "all";
      chip.classList.toggle("is-selected", selected);
      chip.setAttribute("aria-pressed", String(selected));
    });
    activeShopId = `local-${contribution.id}`;
    renderShops();
    form.reset();
    status.textContent = "保存しました。この端末の一覧に追加されています。";
  } catch (error) {
    console.error("お店の投稿を保存できませんでした。", error);
    status.textContent = "保存に失敗しました。端末の空き容量をご確認ください。";
  }
});

function renderCollection(items, selector, renderItem) {
  const container = document.querySelector(selector);
  items.forEach((item, index) => container.append(renderItem(item, index)));
}

renderCollection(reviews, "#voice-list", (review) => {
  const article = document.createElement("article");
  article.className = "voice-card";
  const label = document.createElement("span");
  label.className = "voice-card-label";
  label.textContent = review.label;
  const quote = document.createElement("blockquote");
  quote.textContent = review.quote;
  const note = document.createElement("p");
  note.textContent = review.note;
  article.append(label, quote, note);
  return article;
});

renderCollection(faqs, "#faq-list", (faq, index) => {
  const article = document.createElement("article");
  article.className = "faq-item";
  const button = document.createElement("button");
  button.className = "faq-question";
  button.type = "button";
  button.id = `faq-question-${index}`;
  button.setAttribute("aria-expanded", "false");
  button.setAttribute("aria-controls", `faq-answer-${index}`);
  const question = document.createElement("span");
  question.textContent = faq.question;
  const plus = document.createElement("span");
  plus.className = "faq-plus";
  plus.setAttribute("aria-hidden", "true");
  plus.textContent = "+";
  button.append(question, plus);
  const answer = document.createElement("div");
  answer.className = "faq-answer";
  answer.id = `faq-answer-${index}`;
  answer.setAttribute("role", "region");
  answer.setAttribute("aria-labelledby", button.id);
  const answerText = document.createElement("div");
  const paragraph = document.createElement("p");
  paragraph.textContent = faq.answer;
  answerText.append(paragraph);
  answer.append(answerText);
  button.addEventListener("click", () => {
    const isOpen = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isOpen));
    article.classList.toggle("is-open", !isOpen);
  });
  article.append(button, answer);
  return article;
});

const heroImages = [...document.querySelectorAll(".hero-image")];
const dots = document.querySelector(".slider-dots");
function setSlide(index) {
  slideIndex = (index + heroImages.length) % heroImages.length;
  heroImages.forEach((image, imageIndex) => {
    const active = imageIndex === slideIndex;
    image.classList.toggle("is-active", active);
    image.setAttribute("aria-hidden", String(!active));
  });
  [...dots.children].forEach((dot, dotIndex) => dot.setAttribute("aria-current", String(dotIndex === slideIndex)));
  document.querySelector(".hero-index").innerHTML = `${String(slideIndex + 1).padStart(2, "0")} <i></i> ${String(heroImages.length).padStart(2, "0")}`;
}
heroImages.forEach((_, index) => {
  const dot = document.createElement("button");
  dot.className = "slider-dot";
  dot.type = "button";
  dot.setAttribute("aria-label", `${index + 1}枚目の写真`);
  dot.addEventListener("click", () => {
    setSlide(index);
    restartSlider();
  });
  dots.append(dot);
});
document.querySelectorAll("[data-slide]").forEach((button) => {
  button.addEventListener("click", () => {
    setSlide(slideIndex + (button.dataset.slide === "next" ? 1 : -1));
    restartSlider();
  });
});
function restartSlider() {
  window.clearInterval(slideTimer);
  if (!reducedMotion.matches) slideTimer = window.setInterval(() => setSlide(slideIndex + 1), 5500);
}
document.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
  if (event.target.closest("input, textarea, select, button, a")) return;
  setSlide(slideIndex + (event.key === "ArrowRight" ? 1 : -1));
  restartSlider();
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) window.clearInterval(slideTimer);
  else restartSlider();
});
document.querySelector(".hero-visual").addEventListener("mouseenter", () => window.clearInterval(slideTimer));
document.querySelector(".hero-visual").addEventListener("mouseleave", restartSlider);
setSlide(0);
restartSlider();

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");
menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  menuToggle.setAttribute("aria-label", expanded ? "メニューを開く" : "メニューを閉じる");
  siteNav.classList.toggle("is-open", !expanded);
});
siteNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "メニューを開く");
  siteNav.classList.remove("is-open");
}));

loadLocalShops();
renderShops();
