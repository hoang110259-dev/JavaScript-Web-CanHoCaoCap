// ===== SMOOTH SCROLL + NAVBAR EFFECT =====
document.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 80) navbar.classList.add("scrolled");
  else navbar.classList.remove("scrolled");
});

// ===== SMOOTH SCROLL TO SECTION =====
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// ===== SCROLL ANIMATION =====
const appear = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("fade-in");
  });
}, { threshold: 0.2 });

document.querySelectorAll("section, footer").forEach(sec => {
  sec.classList.add("fade-out");
  appear.observe(sec);
});

// ====== LOAD PROJECTS VIA API (Unsplash) ======
const projectContainer = document.querySelector(".projects .row");
if (projectContainer) {
  const loadBtn = document.createElement("button");
  loadBtn.textContent = "✨ Load More Projects";
  loadBtn.className = "btn btn-dark mt-4";
  projectContainer.after(loadBtn);

  loadBtn.addEventListener("click", async () => {
    loadBtn.disabled = true;
    loadBtn.textContent = "Loading...";
    for (let i = 0; i < 3; i++) {
      const res = await fetch(`https://source.unsplash.com/random/800x600?house&sig=${Math.random()}`);
      const imgUrl = res.url;
      const card = document.createElement("div");
      card.className = "col-md-4 mb-4 project-appear";
      card.innerHTML = `
        <div class="card project-card shadow-sm">
          <img src="${imgUrl}" class="card-img-top">
          <div class="card-body">
            <h6 class="card-title">Dynamic Design #${Math.floor(Math.random()*100)}</h6>
            <p class="card-sub">Loaded via Unsplash API</p>
          </div>
        </div>`;
      projectContainer.appendChild(card);

      await new Promise(res => setTimeout(res, 300));
    }
    loadBtn.textContent = "✨ Load More Projects";
    loadBtn.disabled = false;
  });
}

// ====== CONTACT FORM ======
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const btn = form.querySelector("button");
    btn.disabled = true;
    btn.textContent = "Sending...";

    await new Promise(r => setTimeout(r, 1200));
    alert("Message sent successfully!");

    btn.textContent = "Get a quote";
    btn.disabled = false;
    form.reset();
  });
}

// ====== LOGIN MODAL ======
const loginBtn = document.createElement("button");
loginBtn.textContent = "Login";
loginBtn.className = "btn btn-outline-dark ms-3";
document.querySelector(".navbar-nav").append(loginBtn);

const modalHTML = `
<div id="loginModal" class="modal-backdrop">
  <div class="modal-box">
    <h5 class="mb-3">🔐 Login to LUGAR</h5>
    <input type="text" id="username" class="form-control mb-2" placeholder="Username">
    <input type="password" id="password" class="form-control mb-3" placeholder="Password">
    <button id="loginSubmit" class="btn btn-dark w-100">Login</button>
    <button id="closeModal" class="btn btn-outline-secondary w-100 mt-2">Cancel</button>
  </div>
</div>`;
document.body.insertAdjacentHTML("beforeend", modalHTML);

const modal = document.getElementById("loginModal");
loginBtn.addEventListener("click", () => modal.classList.add("show"));
document.getElementById("closeModal").addEventListener("click", () => modal.classList.remove("show"));

document.getElementById("loginSubmit").addEventListener("click", () => {
  const user = document.getElementById("username").value.trim();
  const pass = document.getElementById("password").value.trim();

  if (user && pass) {
    localStorage.setItem("lugarUser", user);
    modal.classList.remove("show");
    alert(`Welcome back, ${user}!`);
    loginBtn.textContent = `👋 ${user}`;
  } else {
    alert("Please enter your username and password!");
  }
});

// ====== PROJECT CARD HOVER ======
document.addEventListener("mouseover", e => {
  const card = e.target.closest(".project-card");
  if (card) card.style.transform = "translateY(-5px) scale(1.02)";
});

document.addEventListener("mouseout", e => {
  const card = e.target.closest(".project-card");
  if (card) card.style.transform = "translateY(0) scale(1)";
});

// ===== Close mobile menu after click =====
document.querySelectorAll(".navbar-nav .nav-link").forEach(link => {
  link.addEventListener("click", () => {
    const nav = document.querySelector(".navbar-collapse");
    if (nav.classList.contains("show")) nav.classList.remove("show");
  });
});



// ===== NAVBAR ACTIVE LINK =====
const navLinks = document.querySelectorAll(".nav-link");

// Khi bấm vào menu → đổi màu active
navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navLinks.forEach(l => l.classList.remove("active"));
    link.classList.add("active");
  });
});

// Khi cuộn trang → tự highlight mục đang ở trên màn hình
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  let scrollPos = window.scrollY + 150; // offset để chính xác hơn

  sections.forEach(sec => {
    if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
      let id = sec.getAttribute("id");
      navLinks.forEach(l => {
        l.classList.remove("active");
        if (l.getAttribute("href") === `#${id}`) {
          l.classList.add("active");
        }
      });
    }
  });
});


const projectRow = document.querySelector(".projects-row");
const nextBtn = document.getElementById("nextProject");
const prevBtn = document.getElementById("prevProject");

const scrollAmount = 320; // chiều rộng 1 card + gap

if(nextBtn){
  nextBtn.addEventListener("click", () => {
    projectRow.scrollBy({ left: scrollAmount, behavior: "smooth" });
  });
}

if(prevBtn){
  prevBtn.addEventListener("click", () => {
    projectRow.scrollBy({ left: -scrollAmount, behavior: "smooth" });
  });
}
