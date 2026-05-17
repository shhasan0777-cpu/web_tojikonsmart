// ===== BURGER MENU =====
const hamburger   = document.getElementById("hamburger");
const menuOverlay = document.getElementById("menuOverlay");
const menuPanel   = document.querySelector(".menu-panel");
const menuClose   = document.getElementById("menuClose");

function openMenu() {
  hamburger.classList.add("is-open");
  hamburger.classList.remove("is-closed");
  menuOverlay.classList.add("active");
}

function closeMenu() {
  hamburger.classList.remove("is-open");
  hamburger.classList.add("is-closed");
  menuOverlay.classList.remove("active");
}

if (hamburger && menuOverlay && menuPanel && menuClose) {
  hamburger.addEventListener("click", openMenu);
  menuClose.addEventListener("click", closeMenu);
  menuOverlay.addEventListener("click", closeMenu);
  menuPanel.addEventListener("click", e => e.stopPropagation());

  // Закрывать меню при клике на пункт навигации
  document.querySelectorAll(".menu-links a").forEach(a =>
    a.addEventListener("click", closeMenu)
  );
}

// ===== ТЕМА (ДЕНЬ / НОЧЬ) =====
const themeToggle = document.getElementById("themeToggle");
const themeText   = document.querySelector(".theme-text");

if (themeToggle && themeText) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    themeText.textContent = document.body.classList.contains("dark-mode")
      ? "Ночной режим"
      : "Дневной режим";
  });
}

// ===== ТАБЫ (КУРСЫ) =====
const tabBtns = document.querySelectorAll(".tab-btn");
const cards   = document.querySelectorAll(".course-card");

tabBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    tabBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const tab = btn.dataset.tab;
    cards.forEach(card => {
      const tabs = card.dataset.tabs || "all";
      card.style.display = (tab === "all" || tabs.includes(tab)) ? "" : "none";
    });
  });
});

// ===== ПЛАВНАЯ ПРОКРУТКА =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener("click", e => {
    const target = document.querySelector(a.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// ===== АКТИВНЫЙ ПУНКТ МЕНЮ ПО СКРОЛЛУ =====
const navLinks = document.querySelectorAll('.header-nav a[href^="#"]');
const sections = Array.from(navLinks).map(link => {
  const id = link.getAttribute('href');
  return document.querySelector(id);
}).filter(Boolean);

function updateActiveNav() {
  const scrollPos = window.scrollY;
  const offset = 120;

  let currentId = null;

  sections.forEach(sec => {
    const top = sec.offsetTop - offset;
    const bottom = top + sec.offsetHeight;
    if (scrollPos >= top && scrollPos < bottom) {
      currentId = '#' + sec.id;
    }
  });

  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === currentId);
  });
}

window.addEventListener('scroll', updateActiveNav);
window.addEventListener('load', updateActiveNav);

// ===== ТЕНЬ ХЕДЕРА ПРИ СКРОЛЛЕ =====
const header = document.querySelector(".site-header");
if (header) {
  window.addEventListener("scroll", () => {
    header.style.boxShadow = window.scrollY > 10
      ? "0 4px 24px rgba(11,127,69,0.08)"
      : "";
  });
}

// ===== I18N =====
const translations = {
  ru: {
    nav_courses: 'Курсы',
    nav_services: 'Услуги',
    nav_about: 'О нас',
    nav_reviews: 'Отзывы',
    nav_blog: 'Полезное',
    menu_nav: 'Навигация',
    nav_account: 'Личный кабинет',
    nav_login: 'Вход / Регистрация',
    theme_label: 'Дневной режим',
    office_label: 'Наш офис',
    hero_title: 'Торгуй на маркетплейсах\nс нуля до прибыли',
    hero_desc: 'Обучаем таджикоязычное сообщество зарабатывать на Wildberries и Ozon. Проверенные курсы, реальные наставники, гарантия результата.',
    hero_btn_courses: 'Смотреть курсы',
    hero_btn_whatsapp: 'Написать в WhatsApp',
  },
  en: {
    nav_courses: 'Courses',
    nav_services: 'Services',
    nav_about: 'About us',
    nav_reviews: 'Reviews',
    nav_blog: 'Blog',
    menu_nav: 'Navigation',
    nav_account: 'Account',
    nav_login: 'Login / Sign up',
    theme_label: 'Day mode',
    office_label: 'Our office',
    hero_title: 'Sell on marketplaces\nfrom zero to profit',
    hero_desc: 'We teach the Tajik-speaking community to earn money on Wildberries and Ozon. Proven courses, real mentors, guaranteed results.',
    hero_btn_courses: 'View courses',
    hero_btn_whatsapp: 'Write on WhatsApp',
  },
  tj: {
    nav_courses: 'Курсҳо',
    nav_services: 'Хизматҳо',
    nav_about: 'Дар бораи мо',
    nav_reviews: 'Баррасиҳо',
    nav_blog: 'Блог',
    menu_nav: 'Навигатсия',
    nav_account: 'Ҳисоби шахсӣ',
    nav_login: 'Воридшавӣ / Бақайдгирӣ',
    theme_label: 'Реҷаи рӯзона',
    office_label: 'Адреси мо',
    hero_title: 'Дар маркетплейсҳо фурӯш кунед\nаз сифр то фоида',
    hero_desc: 'Мо ҷомеаи тоҷикизабонро меомӯзонем, то дар Wildberries ва Ozon даромад ба даст оранд.',
    hero_btn_courses: 'Дидани курсҳо',
    hero_btn_whatsapp: 'Навиштан дар WhatsApp',
  }
};

let currentLang = 'ru';

function applyTranslations(lang) {
  currentLang = lang;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const text = translations[lang][key];
    if (text) {
      if (text.includes('\n')) {
        el.innerHTML = text.replace(/\n/g, '<br>');
      } else {
        el.textContent = text;
      }
    }
  });

  document.querySelectorAll('.lang').forEach(a => {
    a.classList.toggle('active', a.dataset.lang === lang);
  });

  localStorage.setItem('lang', lang);
}

document.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('lang');
  if (saved && translations[saved]) {
    applyTranslations(saved);
  } else {
    applyTranslations('ru');
  }

  document.querySelectorAll('.lang').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const lang = link.dataset.lang;
      if (lang && translations[lang]) {
        applyTranslations(lang);
      }
    });
  });
});