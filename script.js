const menuButton = document.querySelector(".menu-button");
const mainNav = document.querySelector(".main-nav");
const navLinks = document.querySelectorAll(".main-nav a");
const currentPage = window.location.pathname.split("/").pop() || "index.html";

if (menuButton && mainNav) {
  menuButton.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}

navLinks.forEach((link) => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  }
});

const revealItems = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item) => revealObserver.observe(item));

const counters = document.querySelectorAll("[data-count]");
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const counter = entry.target;
      const target = Number(counter.dataset.count);
      const duration = 1100;
      const startTime = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = Math.round(target * eased);

        if (progress < 1) {
          requestAnimationFrame(tick);
        }
      };

      requestAnimationFrame(tick);
      counterObserver.unobserve(counter);
    });
  },
  { threshold: 0.5 }
);

counters.forEach((counter) => counterObserver.observe(counter));

const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    projectCards.forEach((card) => {
      const shouldShow = selected === "all" || card.dataset.category === selected;
      card.classList.toggle("hidden", !shouldShow);
    });
  });
});

const quizForm = document.getElementById("quiz-form");
const quizResult = document.getElementById("quiz-result");

if (quizForm && quizResult) {
  quizForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const answers = new FormData(quizForm);
    let score = 0;

    ["q1", "q2", "q3"].forEach((question) => {
      if (answers.get(question) === "correct") {
        score += 1;
      }
    });

    if (answers.size < 3) {
      quizResult.textContent = "Svara pa alla frågor innan du räknar resultatet.";
      return;
    }

    const comment = score === 3 ? "Stabilt, du kan processen." : "Bra start, men kolla igenom svaren en gång till.";
    quizResult.textContent = `Du fick ${score} av 3 ratt. ${comment}`;
  });
}

const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");
const messageField = document.getElementById("message");
const charCount = document.getElementById("char-count");
const budgetInput = document.getElementById("budget");
const budgetOutput = document.getElementById("budget-output");

const formatCurrency = (value) => `${Number(value).toLocaleString("sv-SE")} kr`;

if (messageField && charCount) {
  messageField.addEventListener("input", () => {
    charCount.textContent = `${messageField.value.length} / 300 tecken`;
  });
}

if (budgetInput && budgetOutput) {
  budgetOutput.textContent = formatCurrency(budgetInput.value);
  budgetInput.addEventListener("input", () => {
    budgetOutput.textContent = formatCurrency(budgetInput.value);
  });
}

if (contactForm && formMessage) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const topic = document.getElementById("topic").value;
    const message = messageField.value.trim();

    if (!name || !email || !topic || !message) {
      formMessage.textContent = "Fyll i alla fält innan du skickar offertförfrågan.";
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      formMessage.textContent = "Skriv en giltig e-postadress.";
      return;
    }

    formMessage.textContent = "Tack! Din offertförfrågan är redo att skickas.";
    contactForm.reset();
    charCount.textContent = "0 / 300 tecken";

    if (budgetInput && budgetOutput) {
      budgetOutput.textContent = formatCurrency(budgetInput.value);
    }
  });
}
