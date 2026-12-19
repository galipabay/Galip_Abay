const navbar = document.querySelector("#navbar");
const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 24);
});

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.classList.toggle("active");
  navLinks.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Menüyü kapat" : "Menüyü aç");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("active");
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const cursorGlow = document.querySelector(".cursor-glow");
window.addEventListener("pointermove", (event) => {
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
  cursorGlow.style.opacity = "1";
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const statsSection = document.querySelector(".stats");
let statsStarted = false;
const statsObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !statsStarted) {
    statsStarted = true;
    document.querySelectorAll("[data-count]").forEach((element) => {
      const target = Number(element.dataset.count);
      const suffix = element.dataset.suffix || "";
      const duration = 1200;
      const start = performance.now();
      const update = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = `${Math.round(target * eased)}${suffix}`;
        if (progress < 1) requestAnimationFrame(update);
      };
      requestAnimationFrame(update);
    });
  }
}, { threshold: 0.35 });
statsObserver.observe(statsSection);

const decisions = [
  {
    question: "Hızlı ama basit bir MVP mi, yoksa ölçeklenebilir ama zaman alan mimari mi?",
    a: "Hızlı MVP", b: "Sağlam Mimari", percentA: 68, percentB: 32,
    explanation: "Önce gerçek kullanıcı sinyalini ölçerim. Çekirdek özellikleri hızlı çıkarıp, kullanım arttıkça mimariyi ölçülebilir şekilde güçlendiririm."
  },
  {
    question: "Yeni bir ürünün tasarımını süslemek mi, ana akışı kusursuz çalışır hale getirmek mi?",
    a: "Daha fazla süs", b: "Net ana akış", percentA: 21, percentB: 79,
    explanation: "Kullanıcının ulaşmak istediği işi en kısa ve en güvenli yol ile çözüyor, görsel karakteri bu netliğin üzerine kuruyorum."
  },
  {
    question: "Otomasyonu hemen devreye almak mı, ekiple birlikte güvenilirlik testlerini genişletmek mi?",
    a: "Hemen başla", b: "İlk önce test et", percentA: 44, percentB: 56,
    explanation: "Kontrollü bir pilot çalıştırırım. Başarılı bölümleri adım adım yayına alırken insan denetimini kritik kararlar için korurum."
  },
  {
    question: "Tek bir güçlü özellik mi, birbirini destekleyen geniş bir özellik seti mi?",
    a: "Tek güçlü özellik", b: "Geniş özellik seti", percentA: 62, percentB: 38,
    explanation: "Ürünün hatırlanmasını sağlayan tek güçlü vaade odaklanırım. Yardımcı özellikleri ancak ana deneyimi daha net hale getiriyorlarsa eklerim."
  }
];

let decisionIndex = 0;
const decisionQuestion = document.querySelector("#decisionQuestion");
const choiceA = document.querySelector("#choiceA");
const choiceB = document.querySelector("#choiceB");
const decisionResult = document.querySelector("#decisionResult");
const percentA = document.querySelector("#percentA");
const percentB = document.querySelector("#percentB");
const barA = document.querySelector("#barA");
const barB = document.querySelector("#barB");
const explanation = document.querySelector("#decisionExplanation");

function renderDecision(index) {
  const item = decisions[index];
  decisionQuestion.textContent = item.question;
  choiceA.textContent = item.a;
  choiceB.textContent = item.b;
  document.querySelector("#currentDecision").textContent = index + 1;
  document.querySelector("#decisionLabel").textContent = `Karar ${String(index + 1).padStart(2, "0")} / 04`;
  document.querySelectorAll(".choice").forEach((btn) => btn.classList.remove("selected"));
  decisionResult.hidden = true;
  barA.style.width = "0";
  barB.style.width = "0";
}

document.querySelectorAll(".choice").forEach((choice) => {
  choice.addEventListener("click", () => {
    document.querySelectorAll(".choice").forEach((btn) => btn.classList.remove("selected"));
    choice.classList.add("selected");

    const item = decisions[decisionIndex];
    percentA.textContent = `${item.percentA}%`;
    percentB.textContent = `${item.percentB}%`;
    explanation.textContent = item.explanation;
    decisionResult.hidden = false;
    requestAnimationFrame(() => {
      barA.style.width = `${item.percentA}%`;
      barB.style.width = `${item.percentB}%`;
    });
  });
});

document.querySelector("#prevDecision").addEventListener("click", () => {
  decisionIndex = (decisionIndex - 1 + decisions.length) % decisions.length;
  renderDecision(decisionIndex);
});
document.querySelector("#nextDecision").addEventListener("click", () => {
  decisionIndex = (decisionIndex + 1) % decisions.length;
  renderDecision(decisionIndex);
});

document.querySelector(".filters").addEventListener("click", (event) => {
  const filter = event.target.closest(".filter");
  if (!filter) return;
  document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
  filter.classList.add("active");
  const category = filter.dataset.filter;
  document.querySelectorAll(".project-card").forEach((card) => {
    card.classList.toggle("hidden", category !== "all" && card.dataset.category !== category);
  });
});

const modal = document.querySelector("#projectModal");

async function loadProjects() {
  const response = await fetch("projects.json");
  const projects = await response.json();
  const projectList = document.querySelector("#projectList");

  projectList.innerHTML = projects.map((project) => `
    <article class="project-card reveal" data-category="${project.category}">
      <button class="project-open" type="button" data-project="${project.id}" aria-label="${project.title} projesinin ayrıntıları">
        <span class="project-number">${project.number}</span>
        <div class="project-info">
          <p>${project.categoryLabel}</p>
          <h3>${project.title}</h3>
          <p>${project.description}</p>
        </div>
        <ul class="tags">${project.tags.map((tag) => `<li>${tag}</li>`).join("")}</ul>
        <span class="project-arrow">↗</span>
      </button>
    </article>
  `).join("");

  const projectData = Object.fromEntries(projects.map((project) => [project.id, project]));
  document.querySelectorAll(".project-open").forEach((button) => {
    button.addEventListener("click", () => {
      const data = projectData[button.dataset.project];
      document.querySelector("#modalCategory").textContent = data.categoryLabel;
      document.querySelector("#modalTitle").textContent = data.title;
      document.querySelector("#modalDescription").textContent = data.detail;
      document.querySelector("#modalTags").innerHTML = data.tags.map((tag) => `<li>${tag}</li>`).join("");

      const liveLink = document.querySelector("#modalLive");
      const githubLink = document.querySelector("#modalGithub");
      liveLink.hidden = !data.live;
      githubLink.hidden = !data.github;
      if (data.live) liveLink.href = data.live;
      if (data.github) githubLink.href = data.github;

      modal.showModal();
      document.body.classList.add("modal-open");
    });
  });

  document.querySelectorAll(".project-card.reveal").forEach((element) => revealObserver.observe(element));
}

loadProjects().catch((error) => {
  console.error("Projeler yüklenemedi:", error);
  document.querySelector("#projectList").innerHTML = '<p class="lead">Projeler şu anda yüklenemedi. <code>projects.json</code> dosyasını kontrol edin.</p>';
});

document.querySelector(".modal-close").addEventListener("click", () => modal.close());
modal.addEventListener("close", () => document.body.classList.remove("modal-open"));
modal.addEventListener("click", (event) => {
  const rect = modal.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) modal.close();
});

document.querySelector("#copyEmail").addEventListener("click", async (event) => {
  const button = event.currentTarget;
  const email = button.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    button.innerHTML = "Kopyalandı <span>✓</span>";
  } catch {
    button.innerHTML = email;
  }
  setTimeout(() => { button.innerHTML = 'E-postayı Kopyala <span>▢</span>'; }, 2200);
});

document.querySelector("#year").textContent = new Date().getFullYear();

async function loadSiteConfig() {
  const response = await fetch("site-config.json");
  const config = await response.json();
  const githubLink = document.querySelector(".profile-github");
  const linkedinLink = document.querySelector(".profile-linkedin");

  if (config.github && githubLink) {
    githubLink.href = config.github;
    githubLink.hidden = false;
  }
  if (config.linkedin && linkedinLink) {
    linkedinLink.href = config.linkedin;
    linkedinLink.hidden = false;
  }
  if (config.canonicalUrl) {
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = config.canonicalUrl;
  }
}

loadSiteConfig().catch((error) => console.error("Site ayarları yüklenemedi:", error));