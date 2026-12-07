// ---------- Data ----------
const testimonials = [
  { name: "Ishwarya", role: "Product Designer, Chennai", category: "design", rating: 5,
    text: "The team understood our brand from the first call. The final designs were clean, fast to implement and our users noticed the difference within a week of launch." },
  { name: "Jaya Sri", role: "Founder, Brewline Coffee", category: "business", rating: 5,
    text: "Our online orders went up by a third after the redesign. Support was quick, honest about timelines, and always available when we had questions." },
  { name: "Meera", role: "Maths Teacher", category: "education", rating: 4,
    text: "I used the platform to run my classes online. Students found it easy to follow, and I spent far less time on admin and more time teaching." },
  { name: "Arjun", role: "Marketing Lead, Northwind", category: "business", rating: 5,
    text: "Clear communication, no surprises. They delivered the campaign pages two days early and the quality was better than what we had briefed." },
  { name: "Sofia", role: "UX Researcher", category: "design", rating: 5,
    text: "Rarely do I see a team so careful about accessibility. Keyboard navigation, contrast and mobile layouts were all handled without us asking." },
  { name: "Karthik", role: "College Lecturer", category: "education", rating: 4,
    text: "The learning resources are well organised and my students stay engaged. A few more export options would make it perfect, but it is already very useful." }
];

// ---------- Elements ----------
const grid = document.getElementById("grid");
const filters = document.querySelectorAll(".filter");
const slide = document.getElementById("slide");
const slideQuote = document.getElementById("slide-quote");
const slideAuthor = document.getElementById("slide-author");
const dotsBox = document.getElementById("dots");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

// ---------- Helpers ----------
const initials = name => name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
const stars = n => "★".repeat(n) + "☆".repeat(5 - n);

// ---------- Cards ----------
function renderCards(category = "all") {
  const list = category === "all" ? testimonials : testimonials.filter(t => t.category === category);
  grid.innerHTML = "";

  list.forEach((t, i) => {
    const card = document.createElement("article");
    card.className = "card";
    card.style.animationDelay = `${i * 60}ms`;
    card.innerHTML = `
      <div class="stars" aria-label="${t.rating} out of 5 stars">${stars(t.rating)}</div>
      <p class="text">${t.text}</p>
      <button class="more" type="button" aria-expanded="false">Read more</button>
      <div class="person">
        <div class="avatar" aria-hidden="true">${initials(t.name)}</div>
        <div><strong>${t.name}</strong><span>${t.role}</span></div>
      </div>`;
    grid.appendChild(card);

    const text = card.querySelector(".text");
    const btn = card.querySelector(".more");

    // Hide the button if the text is short enough to fit
    requestAnimationFrame(() => {
      if (text.scrollHeight <= text.clientHeight + 1) btn.hidden = true;
    });

    btn.addEventListener("click", () => {
      const open = text.classList.toggle("open");
      btn.textContent = open ? "Show less" : "Read more";
      btn.setAttribute("aria-expanded", open);
    });
  });
}

filters.forEach(btn => {
  btn.addEventListener("click", () => {
    filters.forEach(b => { b.classList.remove("active"); b.setAttribute("aria-pressed", "false"); });
    btn.classList.add("active");
    btn.setAttribute("aria-pressed", "true");
    renderCards(btn.dataset.filter);
  });
});

// ---------- Slider ----------
let current = 0;
let timer;

testimonials.forEach((_, i) => {
  const dot = document.createElement("button");
  dot.className = "dot";
  dot.setAttribute("aria-label", `Show testimonial ${i + 1}`);
  dot.addEventListener("click", () => { goTo(i); restart(); });
  dotsBox.appendChild(dot);
});

function goTo(index) {
  current = (index + testimonials.length) % testimonials.length;
  slide.classList.add("fade");
  setTimeout(() => {
    const t = testimonials[current];
    slideQuote.textContent = `“${t.text}”`;
    slideAuthor.innerHTML = `<b>${t.name}</b>, ${t.role}`;
    slide.classList.remove("fade");
  }, 250);
  dotsBox.querySelectorAll(".dot").forEach((d, i) => d.classList.toggle("active", i === current));
}

function restart() {
  clearInterval(timer);
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    timer = setInterval(() => goTo(current + 1), 6000);
  }
}

prevBtn.addEventListener("click", () => { goTo(current - 1); restart(); });
nextBtn.addEventListener("click", () => { goTo(current + 1); restart(); });

// Pause auto-play while hovering or focusing the slider
const sliderBox = document.querySelector(".slider");
sliderBox.addEventListener("mouseenter", () => clearInterval(timer));
sliderBox.addEventListener("mouseleave", restart);
sliderBox.addEventListener("focusin", () => clearInterval(timer));
sliderBox.addEventListener("focusout", restart);

// Arrow-key support
sliderBox.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") { goTo(current - 1); restart(); }
  if (e.key === "ArrowRight") { goTo(current + 1); restart(); }
});

// ---------- Init ----------
renderCards();
goTo(0);
restart();
