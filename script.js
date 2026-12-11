const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");

menuButton?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

const counters = document.querySelectorAll("[data-count]");
const counterObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;

    const element = entry.target;
    const target = Number(element.dataset.count);
    const duration = 900;
    const start = performance.now();

    const update = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      element.textContent = String(Math.round(target * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) requestAnimationFrame(update);
    };

    requestAnimationFrame(update);
    observer.unobserve(element);
  });
}, { threshold: 0.6 });

counters.forEach((counter) => counterObserver.observe(counter));

const challengeData = {
  python: {
    description: "Задача: заполни функцию так, чтобы она возвращала сумму двух чисел.",
    code: "def add(a, b):\n    # Напиши один оператор\n    pass",
    accepted: ["return a + b", "return a+b", "return (a + b)"],
  },
  web: {
    description: "Задача: включи подсветку активной кнопки через безопасный CSS-селектор.",
    code: ".challenge-tab.active {\n    /* Добавь нужное значение цвета */\n}",
    accepted: ["background: var(--lime)", "background:var(--lime)", "color: var(--ink)", "background: #c7ff3c"],
  },
};

let challengeMode = "python";
const challengeCode = document.querySelector("#challenge-code");
const challengeDescription = document.querySelector("#challenge-description");
const challengeAnswer = document.querySelector("#challenge-answer");
const challengeResult = document.querySelector(".challenge-result");

function renderChallenge(mode) {
  challengeMode = mode;
  challengeDescription.textContent = challengeData[mode].description;
  challengeCode.textContent = challengeData[mode].code;
  challengeAnswer.value = "";
  challengeResult.textContent = "";
  challengeResult.className = "challenge-result";
}

challengeCode.textContent = challengeData.python.code;

document.querySelectorAll(".challenge-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".challenge-tab").forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");
    renderChallenge(tab.dataset.mode);
  });
});

document.querySelector(".challenge-submit")?.addEventListener("click", () => {
  const answer = challengeAnswer.value.trim().replace(/\s+/g, " ");
  const normalized = answer.toLowerCase();
  const correct = challengeData[challengeMode].accepted.some((item) =>
    normalized === item.toLowerCase()
  );

  challengeResult.className = `challenge-result ${correct ? "success" : "error"}`;
  challengeResult.textContent = correct
    ? "Верно! Задание выполнено."
    : "Пока нет. Проверь синтаксис и попробуй снова.";
});
