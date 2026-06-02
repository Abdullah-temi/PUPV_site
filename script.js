const services = [
  {
    title: "School uniform collections",
    text: "Crisp shirts, skirts, trousers, pinafores, sportswear, housewear, and ceremonial pieces.",
    icon: "shirt",
  },
  {
    title: "Corporate styling",
    text: "Structured staff outfits that make offices, brands, and front-desk teams look consistent.",
    icon: "badge",
  },
  {
    title: "Service and workwear",
    text: "Aprons, scrubs, hospitality wear, coveralls, and practical uniforms with clean finishing.",
    icon: "scissors",
  },
  {
    title: "Custom fashion pieces",
    text: "Abayas, native wear, fashionable dresses, and made-to-order styles with neat finishing.",
    icon: "ruler",
  },
];

const faqs = [
  {
    question: "Can PUPV produce uniforms in bulk?",
    answer: "Yes. Customers can call 08032002080 to discuss quantity, style, fabric, deadline, and sample requirements.",
  },
  {
    question: "Can customers choose fabric and colors?",
    answer: "Yes. Customers can share fabric preferences, colors, logo placement, and style references during consultation.",
  },
  {
    question: "Where is PUPV located?",
    answer: "PUPV is at 4, Ajibola_Oluwatoyin street, Eyita-Ojokoro, Ikorodu, Lagos.",
  },
];

const iconMap = {
  shirt: `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m16 3 4 2 2 5-3 1.5V21H5V11.5L2 10l2-5 4-2c.8 1.4 2.1 2.2 4 2.2S15.2 4.4 16 3Z"></path><path d="M8 3c.7 2 2 3 4 3s3.3-1 4-3"></path></svg>`,
  badge: `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3 4 7v6c0 4.7 3.4 7.3 8 8 4.6-.7 8-3.3 8-8V7l-8-4Z"></path><path d="M8 12h8"></path><path d="M9 16h6"></path><path d="M10 8h4"></path></svg>`,
  scissors: `<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="6" cy="7" r="3"></circle><circle cx="6" cy="17" r="3"></circle><path d="M8.7 8.4 20 3"></path><path d="M8.7 15.6 20 21"></path><path d="M8.7 8.4 12 12l-3.3 3.6"></path></svg>`,
  ruler: `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m4 17 13-13 3 3L7 20l-3-3Z"></path><path d="m14 7 3 3"></path><path d="m11 10 2 2"></path><path d="m8 13 3 3"></path></svg>`,
};

const header = document.querySelector("[data-header]");
const menuButton = document.querySelector("[data-menu-button]");
const nav = document.querySelector("[data-nav]");
const servicesGrid = document.querySelector("[data-services]");
const faqList = document.querySelector("[data-faq]");
const themeToggle = document.querySelector("[data-theme-toggle]");

function setTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  localStorage.setItem("pupv-theme", theme);
}

function renderServices() {
  servicesGrid.innerHTML = services
    .map(
      (service) => `
        <article class="service-card">
          ${iconMap[service.icon]}
          <h3>${service.title}</h3>
          <p>${service.text}</p>
        </article>
      `,
    )
    .join("");
}

function renderFaqs() {
  faqList.innerHTML = faqs
    .map(
      (item, index) => `
        <article class="faq-item ${index === 0 ? "is-open" : ""}">
          <button type="button" aria-expanded="${index === 0 ? "true" : "false"}">
            ${item.question}
          </button>
          <p>${item.answer}</p>
        </article>
      `,
    )
    .join("");
}

window.addEventListener("scroll", () => {
  header.classList.toggle("is-scrolled", window.scrollY > 6);
});

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

nav.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    nav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});

themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(nextTheme);
});

renderServices();
renderFaqs();
setTheme(document.documentElement.dataset.theme || "light");

faqList.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const item = button.closest(".faq-item");
  const willOpen = !item.classList.contains("is-open");

  faqList.querySelectorAll(".faq-item").forEach((faqItem) => {
    faqItem.classList.remove("is-open");
    faqItem.querySelector("button").setAttribute("aria-expanded", "false");
  });

  item.classList.toggle("is-open", willOpen);
  button.setAttribute("aria-expanded", String(willOpen));
});
