const POEMS = [
  {
    title: "ОДНА МЫСЛЬ",
    stanzas: [
      "Одна мысль\nНе даёт мне покоя\nЧто мои чувства\nИ мои решения",
      "Были просто внушены\nКем-то другим\nНо только\nНе мной самим",
      "Возможно я не любил\nВообще никого\nИ всё что было до\nБыло лишь фальшью",
      "Что такое\nЭта ваша любовь\nИ как её показать\nЯ так и не узнал\nЗа все свои 17 лет"
    ]
  },
  {
    title: "ТА НОЧЬ",
    stanzas: [
      "Как же так\nГде именно\nОшибся я\nВ ту ночь",
      "На скамейке\nМы с тобой\nСидели рядом\nИграли в любовь",
      "Как всегда\nЭта ночь решает\nЧто будет\nДальше с нами",
      "И я не знаю\nКак мне быть\nЕсли снова\nМы друг другу никто",
      "Между нами\nБольше нет тепла\nА было ли оно\nИли нет\nЯ не узнаю никогда"
    ]
  },
  {
    title: "ПУСТЫЕ СЛОВА",
    stanzas: [
      "Показала ты мне\nЧто не стоит верить\nВ твои пустые слова\nВ которые я так верил",
      "Вера и тепло\nЧто жили во мне\nУшли в пустоту\nВместе с любовью к тебе",
      "Больше не жду я\nТвоих сообщений\nТвоих ласковых фраз\nС пустыми обещаниями",
      "Просто уйду\nОставив всё в прошлом\nЧтобы не стать\nСнова твоей игрушкой"
    ]
  },
  {
    title: "СЛОМАЛА МЕНЯ",
    stanzas: [
      "Сломала меня\nСегодня вечером\nСвоими словами\nЧто ты не вечна",
      "Снова я стал\nЖертвой обмана\nСнова я поверил\nВ эти ложные надежды",
      "Снова играешься\nМоими чувствами\nЗная что ты\nНравишься мне очень",
      "Но хватит иллюзий\nПора прощаться\nЯ больше не стану\nК тебе возвращаться"
    ]
  }
];

const state = {
  poemIndex: 0,
  slideIndex: 0,
  mode: "slide",
  theme: "obsidian",
  align: "left"
};

const canvas = document.getElementById("canvas");
const slideIndexEl = document.getElementById("slideIndex");
const canvasTagEl = document.getElementById("canvasTag");
const poemTitleEl = document.getElementById("poemTitle");
const poemContentEl = document.getElementById("poemContent");
const authorHandleEl = document.getElementById("authorHandle");
const slideHintEl = document.getElementById("slideHint");
const slideDotsEl = document.getElementById("slideDots");
const poemListEl = document.getElementById("poemList");

function pad(n) {
  return String(n).padStart(2, "0");
}

function renderPoemList() {
  poemListEl.innerHTML = "";
  POEMS.forEach((poem, idx) => {
    const btn = document.createElement("button");
    btn.className = "poem-item" + (idx === state.poemIndex ? " active" : "");
    btn.innerHTML = `<span>${poem.title}</span><span>${pad(poem.stanzas.length)}</span>`;
    btn.addEventListener("click", () => {
      state.poemIndex = idx;
      state.slideIndex = 0;
      renderPoemList();
      renderCanvas(true);
    });
    poemListEl.appendChild(btn);
  });
}

function renderDots(total) {
  slideDotsEl.innerHTML = "";
  if (state.mode === "poster") return;
  for (let i = 0; i < total; i++) {
    const dot = document.createElement("button");
    dot.className = "dot" + (i === state.slideIndex ? " active" : "");
    dot.addEventListener("click", () => {
      state.slideIndex = i;
      renderCanvas(true);
    });
    slideDotsEl.appendChild(dot);
  }
}

function renderCanvas(animate = false) {
  const poem = POEMS[state.poemIndex];
  const total = poem.stanzas.length;

  canvas.dataset.theme = state.theme;
  canvas.dataset.mode = state.mode;
  canvas.dataset.align = state.align;

  poemTitleEl.textContent = poem.title;

  const updateText = () => {
    if (state.mode === "slide") {
      slideIndexEl.textContent = `${pad(state.slideIndex + 1)} / ${pad(total)}`;
      poemContentEl.textContent = poem.stanzas[state.slideIndex];
      slideHintEl.textContent = state.slideIndex < total - 1 ? "ЛИСТАЙ →" : "КОНЕЦ";
    } else {
      slideIndexEl.textContent = "ПОСТЕР";
      poemContentEl.innerHTML = poem.stanzas
        .map((s) => s.replace(/\n/g, "<br>"))
        .join('<span class="stanza-gap"></span>');
      slideHintEl.textContent = `${pad(total)} КУПЛ.`;
    }
    poemContentEl.classList.remove("is-switching");
  };

  if (animate) {
    poemContentEl.classList.add("is-switching");
    setTimeout(updateText, 120);
  } else {
    updateText();
  }

  renderDots(total);
}

function nextSlide() {
  if (state.mode !== "slide") return;
  const total = POEMS[state.poemIndex].stanzas.length;
  state.slideIndex = (state.slideIndex + 1) % total;
  renderCanvas(true);
}

function prevSlide() {
  if (state.mode !== "slide") return;
  const total = POEMS[state.poemIndex].stanzas.length;
  state.slideIndex = (state.slideIndex - 1 + total) % total;
  renderCanvas(true);
}

document.getElementById("nextSlide").addEventListener("click", nextSlide);
document.getElementById("prevSlide").addEventListener("click", prevSlide);

document.getElementById("modeSwitch").addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  state.mode = btn.dataset.mode;
  e.currentTarget.querySelectorAll("button").forEach((b) => b.classList.toggle("active", b === btn));
  renderCanvas(true);
});

document.getElementById("alignSwitch").addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  state.align = btn.dataset.align;
  e.currentTarget.querySelectorAll("button").forEach((b) => b.classList.toggle("active", b === btn));
  renderCanvas(false);
});

document.getElementById("themeSwitch").addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  state.theme = btn.dataset.theme;
  e.currentTarget.querySelectorAll("button").forEach((b) => b.classList.toggle("active", b === btn));
  renderCanvas(false);
});

document.getElementById("handleInput").addEventListener("input", (e) => {
  authorHandleEl.textContent = e.target.value || "@just_erbol";
});

document.getElementById("tagInput").addEventListener("input", (e) => {
  canvasTagEl.textContent = e.target.value || "АРХИВ 2026";
});

document.getElementById("guidesToggle").addEventListener("change", (e) => {
  canvas.classList.toggle("show-guides", e.target.checked);
});

document.getElementById("toggleCapture").addEventListener("click", () => {
  canvas.classList.remove("show-guides");
  document.getElementById("guidesToggle").checked = false;
  document.body.classList.add("capture-mode");
});

document.getElementById("exitCapture").addEventListener("click", () => {
  document.body.classList.remove("capture-mode");
});

canvas.addEventListener("click", () => {
  if (document.body.classList.contains("capture-mode") && state.mode === "slide") {
    nextSlide();
  }
});

let touchStartX = 0;
canvas.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

canvas.addEventListener("touchend", (e) => {
  const diff = touchStartX - e.changedTouches[0].screenX;
  if (Math.abs(diff) > 40) {
    if (diff > 0) nextSlide();
    else prevSlide();
  }
}, { passive: true });

const modal = document.getElementById("editorModal");
document.getElementById("openEditor").addEventListener("click", () => {
  modal.hidden = false;
});
document.getElementById("closeEditor").addEventListener("click", () => {
  modal.hidden = true;
});
document.getElementById("savePoem").addEventListener("click", () => {
  const title = document.getElementById("newTitle").value.trim().toUpperCase() || "БЕЗ НАЗВАНИЯ";
  const raw = document.getElementById("newText").value.trim();
  if (!raw) return;
  const stanzas = raw.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
  POEMS.unshift({ title, stanzas });
  state.poemIndex = 0;
  state.slideIndex = 0;
  document.getElementById("newTitle").value = "";
  document.getElementById("newText").value = "";
  modal.hidden = true;
  renderPoemList();
  renderCanvas(true);
});

renderPoemList();
renderCanvas(false);


document.getElementById("downloadPng").addEventListener("click", async () => {
  const btn = document.getElementById("downloadPng");
  const prevText = btn.textContent;
  btn.textContent = "СОХРАНЯЮ...";

  // На время рендера прячем рамки safe-guides, если они включены
  const hadGuides = canvas.classList.contains("show-guides");
  canvas.classList.remove("show-guides");

  try {
    // Ждём полной загрузки шрифтов
    await document.fonts.ready;

    const rendered = await html2canvas(canvas, {
      scale: 3, // даёт чёткий 1080x1920+ без мыла
      backgroundColor: getComputedStyle(canvas).backgroundColor,
      useCORS: true,
      logging: false
    });

    const link = document.createElement("a");
    const title = POEMS[state.poemIndex].title.toLowerCase().replace(/\s+/g, "-");
    const slide = state.mode === "slide" ? `-${pad(state.slideIndex + 1)}` : "-poster";
    link.download = `${title}${slide}.png`;
    link.href = rendered.toDataURL("image/png", 1.0);
    link.click();
  } finally {
    if (hadGuides) canvas.classList.add("show-guides");
    btn.textContent = prevText;
  }
});
