const PRODUCTS = [
  {
    id: "cmv-kdt-pcr-1",
    title: "«ЦМВ-КДТ-ПЦР» (Комплект №1 / №1 Жиынтық)",
    category: "ПЦР",
    kit: "Комплект №1",
    shortDesc: "Набор реагентов для выявления ДНК цитомегаловируса в биологическом материале человека методом ПЦР в реальном времени.",
    kkName: "«ЦМВ-КДТ-ПТР» реагенттер жинағы — Нақты уақыт режимінде ПТР әдісімен цитомегаловирус ДНҚ-сын анықтауға арналған жинақ (№1 Жиынтық, Тек in vitro диагностикалау үшін).",
    compositionRu: [
      "One-touch Mix — 100 пробирок по 15 мкл",
      "Положительный контрольный образец (ПКО) — 1 пробирка, 150 мкл",
      "Отрицательный контрольный образец (ОКО) — 1 пробирка, 150 мкл",
      "Инструкция по применению — 1 шт."
    ],
    compositionKk: [
      "One-touch Mix — 100 пробирка бойынша 15 мкл",
      "Оң бақылау үлгісі (ОБУ) — 1 пробирка, 150 мкл",
      "Теріс бақылау үлгісі (ТБУ) — 1 пробирка, 150 мкл",
      "Қолдану жөніндегі нұсқаулық — 1 дана."
    ],
    storage: "Хранение при температуре от -18°C до -25°C; транспортировка при +2°C до +8°C не более 5 суток; срок хранения — 12 месяцев."
  },
  {
    id: "cmv-kdt-pcr-2",
    title: "«ЦМВ-КДТ-ПЦР» (Комплект №2 / №2 Жиынтық)",
    category: "ПЦР",
    kit: "Комплект №2",
    shortDesc: "Набор реагентов для выявления ДНК цитомегаловируса в биологическом материале человека методом ПЦР в реальном времени.",
    kkName: "«ЦМВ-КДТ-ПТР» реагенттер жинағы — №2 Жиынтық, Тек in vitro диагностикалау үшін.",
    compositionRu: [
      "Classical Mix — 1 пробирка, 1,6 мл",
      "Положительный контрольный образец (ПКО) — 1 пробирка, 150 мкл",
      "Отрицательный контрольный образец (ОКО) — 1 пробирка, 150 мкл",
      "Инструкция по применению — 1 шт."
    ],
    compositionKk: [
      "Classical Mix — 1 пробирка, 1,6 мл",
      "Оң бақылау үлгісі (ОБУ) — 1 пробирка, 150 мкл",
      "Теріс бақылау үлгісі (ТБУ) — 1 пробирка, 150 мкл",
      "Қолдану жөніндегі нұсқаулық — 1 дана."
    ],
    storage: "Хранение при температуре от -18°C до -25°C; транспортировка при +2°C до +8°C не более 5 суток; срок хранения — 12 месяцев."
  },
  {
    id: "candida-kdt-pcr-1",
    title: "«CANDIDA ALBICANS-КДТ-ПЦР» (Комплект №1)",
    category: "ПЦР",
    kit: "Комплект №1",
    shortDesc: "Набор реагентов для выявления ДНК Candida albicans в биологическом материале человека методом ПЦР в реальном времени.",
    kkName: "«CANDIDA ALBICANS-КДТ-ПТР» реагенттер жинағы — №1 Жиынтық, Тек in vitro диагностикалау үшін.",
    compositionRu: [
      "One-touch Mix — 100 пробирок по 15 мкл",
      "Положительный контрольный образец (ПКО) — 1 пробирка, 150 мкл",
      "Отрицательный контрольный образец (ОКО) — 1 пробирка, 150 мкл",
      "Инструкция по применению — 1 шт."
    ],
    compositionKk: [
      "One-touch Mix — 100 пробирка бойынша 15 мкл",
      "Оң бақылау үлгісі (ОБУ) — 1 пробирка, 150 мкл",
      "Теріс бақылау үлгісі (ТБУ) — 1 пробирка, 150 мкл",
      "Қолдану жөніндегі нұсқаулық — 1 дана."
    ],
    storage: "Хранение при температуре от -18°C до -25°C; транспортировка при +2°C до +8°C не более 5 суток; срок хранения — 12 месяцев."
  },
  {
    id: "chlamydia-kdt-pcr-2",
    title: "«CHLAMYDIA TRACHOMATIS-КДТ-ПЦР» (Комплект №2)",
    category: "ПЦР",
    kit: "Комплект №2",
    shortDesc: "Набор реагентов для выявления ДНК Chlamydia trachomatis в биологическом материале человека методом ПЦР в реальном времени.",
    kkName: "«CHLAMYDIA TRACHOMATIS-КДТ-ПТР» реагенттер жинағы — №2 Жиынтық, Тек in vitro диагностикалау үшін.",
    compositionRu: [
      "Classical Mix — 1 пробирка, 1,6 мл",
      "Положительный контрольный образец (ПКО) — 1 пробирка, 150 мкл",
      "Отрицательный контрольный образец (ОКО) — 1 пробирка, 150 мкл",
      "Инструкция по применению — 1 шт."
    ],
    compositionKk: [
      "Classical Mix — 1 пробирка, 1,6 мл",
      "Оң бақылау үлгісі (ОБУ) — 1 пробирка, 150 мкл",
      "Теріс бақылау үлгісі (ТБУ) — 1 пробирка, 150 мкл",
      "Қолдану жөніндегі нұсқаулық — 1 дана."
    ],
    storage: "Хранение при температуре от -18°C до -25°C; транспортировка при +2°C до +8°C не более 5 суток; срок хранения — 12 месяцев."
  },
  {
    id: "mycoplasma-hominis-kdt-pcr-2",
    title: "«MYCOPLASMA HOMINIS-КДТ-ПЦР» (Комплект №2)",
    category: "ПЦР",
    kit: "Комплект №2",
    shortDesc: "Набор реагентов для выявления ДНК Mycoplasma hominis в биологическом материале человека методом ПЦР в реальном времени.",
    kkName: "«MYCOPLASMA HOMINIS-КДТ-ПТР» реагенттер жинағы — №2 Жиынтық, Тек in vitro диагностикалау үшін.",
    compositionRu: [
      "Classical Mix — 1 пробирка, 1,6 мл",
      "Положительный контрольный образец (ПКО) — 1 пробирка, 150 мкл",
      "Отрицательный контрольный образец (ОКО) — 1 пробирка, 150 мкл"
    ],
    compositionKk: [
      "Classical Mix — 1 пробирка, 1,6 мл",
      "Оң бақылау үлгісі (ОБУ) — 1 пробирка, 150 мкл",
      "Теріс бақылау үлгісі (ТБУ) — 1 пробирка, 150 мкл"
    ],
    storage: "Хранение при температуре от -18°C до -25°C; транспортировка при +2°C до +8°C не более 5 суток; срок хранения — 12 месяцев."
  },
  {
    id: "neisseria-gonorrhoeae-kdt-pcr-1",
    title: "«NEISSERIA GONORRHOEAE-КДТ-ПЦР» (Комплект №1)",
    category: "ПЦР",
    kit: "Комплект №1",
    shortDesc: "Набор реагентов для качественного выявления ДНК Neisseria gonorrhoeae в биологических образцах человека методом ПЦР в реальном времени (на 100 исследований, включая контроли).",
    kkName: "«NEISSERIA GONORRHOEAE-КДТ-ПТР» реагенттер жинағы — №1 Жиынтық, Тек in vitro диагностикалау үшін.",
    compositionRu: [
      "One-touch Mix — 100 пробирок по 15 мкл",
      "Положительный контрольный образец (ПКО) — 1 пробирка, 150 мкл",
      "Отрицательный контрольный образец (ОКО) — 1 пробирка, 150 мкл",
      "Инструкция по применению — 1 шт."
    ],
    compositionKk: [
      "One-touch Mix — 100 пробирка бойынша 15 мкл",
      "Оң бақылау үлгісі (ОБУ) — 1 пробирка, 150 мкл",
      "Теріс бақылау үлгісі (ТБУ) — 1 пробирка, 150 мкл",
      "Қолдану жөніндегі нұсқаулық — 1 дана."
    ],
    storage: "Хранение при температуре от -18°C до -25°C; транспортировка при +2°C до +8°C не более 5 суток; срок хранения — 12 месяцев."
  },
  {
    id: "trichomonas-vaginalis-kdt-pcr-2",
    title: "«TRICHOMONAS VAGINALIS-КДТ-ПЦР» (Комплект №2)",
    category: "ПЦР",
    kit: "Комплект №2",
    shortDesc: "Набор реагентов для выявления ДНК Trichomonas vaginalis в биологическом материале человека методом ПЦР в реальном времени.",
    kkName: "«TRICHOMONAS VAGINALIS-КДТ-ПТР» реагенттер жинағы — №2 Жиынтық, Тек in vitro диагностикалау үшін.",
    compositionRu: [
      "Classical Mix — 1 пробирка, 1,6 мл",
      "Положительный контрольный образец (ПКО) — 1 пробирка, 150 мкл",
      "Отрицательный контрольный образец (ОКО) — 1 пробирка, 150 мкл"
    ],
    compositionKk: [
      "Classical Mix — 1 пробирка, 1,6 мл",
      "Оң бақылау үлгісі (ОБУ) — 1 пробирка, 150 мкл",
      "Теріс бақылау үлгісі (ТБУ) — 1 пробирка, 150 мкл"
    ],
    storage: "Хранение при температуре от -18°C до -25°C; транспортировка при +2°C до +8°C не более 5 суток; срок хранения — 12 месяцев."
  },
  {
    id: "ureaplasma-parvum-kdt-pcr-1",
    title: "«UREAPLASMA PARVUM-КДТ-ПЦР» (Комплект №1)",
    category: "ПЦР",
    kit: "Комплект №1",
    shortDesc: "Набор реагентов для выявления ДНК Ureaplasma parvum в биологическом материале человека методом ПЦР в реальном времени.",
    kkName: "«UREAPLASMA PARVUM-КДТ-ПТР» реагенттер жинағы — №1 Жиынтық, Тек in vitro диагностикалау үшін.",
    compositionRu: [
      "One-touch Mix — 100 пробирок по 15 мкл",
      "Положительный контрольный образец (ПКО) — 1 пробирка, 150 мкл",
      "Отрицательный контрольный образец (ОКО) — 1 пробирка, 150 мкл",
      "Инструкция по применению — 1 шт."
    ],
    compositionKk: [
      "One-touch Mix — 100 пробирка бойынша 15 мкл",
      "Оң бақылау үлгісі (ОБУ) — 1 пробирка, 150 мкл",
      "Теріс бақылау үлгісі (ТБУ) — 1 пробирка, 150 мкл",
      "Қолдану жөніндегі нұсқаулық — 1 дана."
    ],
    storage: "Хранение при температуре от -18°C до -25°C; транспортировка при +2°C до +8°C не более 5 суток; срок хранения — 12 месяцев."
  }
];

const grid = document.getElementById("products-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("product-modal");
const modalBody = document.getElementById("modal-body");

function renderProducts(filter = "all") {
  const filtered = PRODUCTS.filter((item) => {
    if (filter === "all") return true;
    if (filter === "ПЦР") return item.category === "ПЦР";
    return item.kit === filter;
  });

  grid.innerHTML = filtered.map((item) => `
    <article class="card">
      <div>
        <span class="card-badge">${item.category} • ${item.kit}</span>
        <h2 class="card-title">${item.title}</h2>
        <p class="card-desc">${item.shortDesc}</p>
      </div>
      <div class="card-footer">
        <span class="price-tag">По запросу</span>
        <button class="btn" onclick="openModal('${item.id}')">Подробнее</button>
      </div>
    </article>
  `).join("");
}

function openModal(id) {
  const item = PRODUCTS.find((p) => p.id === id);
  if (!item) return;

  modalBody.innerHTML = `
    <span class="card-badge">${item.category} • ${item.kit}</span>
    <h2 style="margin:8px 0 12px">${item.title}</h2>
    <p><strong>Назначение (RU):</strong> ${item.shortDesc}</p>
    <p><strong>Мемлекеттік тілде (KK):</strong> ${item.kkName}</p>
    <h3>Состав набора:</h3>
    <ul>${item.compositionRu.map((c) => `<li>${c}</li>`).join("")}</ul>
    <h3>Құрамы:</h3>
    <ul>${item.compositionKk.map((c) => `<li>${c}</li>`).join("")}</ul>
    <p><strong>Условия хранения:</strong> ${item.storage}</p>
  `;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts(btn.dataset.category);
  });
});

document.getElementById("modal-close-btn").addEventListener("click", closeModal);
document.getElementById("modal-close-bg").addEventListener("click", closeModal);

renderProducts();
