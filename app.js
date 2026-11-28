const app = document.querySelector("#app");
const routeLayer = document.querySelector("#route-layer");
const routeTitle = document.querySelector("#route-title");
const placeholder = document.querySelector("#route-placeholder");
const scrollArea = document.querySelector("#scroll-area");
const homeTab = document.querySelector('.tab[data-route="Главная"]');

const routeDescriptions = {
  "Активность": "Раздел активности",
  "События": "События клуба",
  "Тренеры": "Список тренеров",
  "Профиль": "Профиль участника",
  "Уведомления": "Уведомления клуба",
  "Подключённые устройства": "Подключение смарт-часов",
  "Тренировка": "Информация о тренировке и тренере",
  "Запись на тренировку": "Выбор тренировки, тренера и времени",
  "Событие": "Информация о событии",
  "Загруженность клуба": "Загруженность клуба по адресу: ул. Белинского, д. 124",
  "Мои абонементы": "Абонементы участника",
  "Абонемент": "Подробная информация об абонементе",
  "Заморозка абонемента": "Управление заморозкой абонемента",
  "Пакеты тренировок": "Клипкарты и пакеты тренировок",
  "Купить абонемент": "Выбор абонемента"
};

function openRoute(name) {
  if (name === "Главная") {
    routeLayer.hidden = true;
    scrollArea.scrollTo({ top: 0, behavior: "smooth" });
    homeTab.classList.add("active");
    homeTab.setAttribute("aria-current", "page");
    document.querySelectorAll('.tab:not([data-route="Главная"])').forEach((tab) => {
      tab.classList.remove("active");
      tab.removeAttribute("aria-current");
    });
    return;
  }
  routeTitle.textContent = name;
  placeholder.textContent = routeDescriptions[name] || "Экран будет добавлен позже.";
  routeLayer.hidden = false;
  document.querySelectorAll(".tab").forEach((tab) => {
    const selected = tab.dataset.route === name;
    tab.classList.toggle("active", selected);
    if (selected) tab.setAttribute("aria-current", "page");
    else tab.removeAttribute("aria-current");
  });
}

app.addEventListener("click", (event) => {
  const routeButton = event.target.closest("[data-route]");
  if (routeButton) openRoute(routeButton.dataset.route);
});

document.querySelector("#back-button").addEventListener("click", () => openRoute("Главная"));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !routeLayer.hidden) openRoute("Главная");
});

document.querySelectorAll(".hero-pagination button").forEach((dot) => {
  dot.addEventListener("click", () => {
    document.querySelector(".hero-pagination .active")?.classList.remove("active");
    dot.classList.add("active");
  });
});
