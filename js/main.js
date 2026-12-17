// Sample listings — replace with real inventory.
const LISTINGS = [
  {
    id: 1, title: "The Sky Villa", type: "Penthouse", city: "Mumbai", area: "Worli Sea Face",
    priceCr: 48, beds: 5, sqft: 7200, view: "Sea",
    img: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1000&q=70",
    desc: "A duplex penthouse on the 62nd floor with a private plunge pool and uninterrupted views of the Arabian Sea and the Bandra–Worli Sea Link."
  },
  {
    id: 2, title: "Altamount Residence", type: "Apartment", city: "Mumbai", area: "Altamount Road",
    priceCr: 32, beds: 4, sqft: 4800, view: "City",
    img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000&q=70",
    desc: "A full-floor residence with a private lift lobby, Italian marble throughout, and a wraparound deck on one of South Mumbai's most prestigious streets."
  },
  {
    id: 3, title: "Casa Assagao", type: "Villa", city: "Goa", area: "Assagao",
    priceCr: 14.5, beds: 4, sqft: 6500, view: "Garden",
    img: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1000&q=70",
    desc: "A Portuguese-inspired villa set in half an acre of tropical gardens, with an infinity pool, courtyard and staff quarters."
  },
  {
    id: 4, title: "The Crest", type: "Branded Residence", city: "Gurugram", area: "Golf Course Road",
    priceCr: 22, beds: 4, sqft: 5600, view: "Golf",
    img: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1000&q=70",
    desc: "A hotel-branded residence with concierge, valet and spa services, overlooking the greens of a championship golf course."
  },
  {
    id: 5, title: "Koregaon Park Mansion", type: "Villa", city: "Pune", area: "Koregaon Park",
    priceCr: 18, beds: 6, sqft: 9000, view: "Garden",
    img: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1000&q=70",
    desc: "A contemporary bungalow on a tree-lined lane, with a home theatre, landscaped lawns and a temperature-controlled pool."
  },
  {
    id: 6, title: "Lavelle Penthouse", type: "Penthouse", city: "Bengaluru", area: "Lavelle Road",
    priceCr: 9.5, beds: 4, sqft: 4200, view: "City",
    img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1000&q=70",
    desc: "A sunlit penthouse in the heart of the CBD with a private terrace garden and views over Cubbon Park."
  }
];

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const fmtPrice = (cr) => `₹${cr} Cr`;
const fmtNum = (n) => n.toLocaleString("en-IN");

// ---- Render listings ----
const grid = $("#listings");
grid.innerHTML = LISTINGS.map((p) => `
  <article class="card reveal" tabindex="0" data-id="${p.id}" data-type="${p.type}" data-city="${p.city}" data-price="${p.priceCr}">
    <div class="card__media">
      <span class="card__tag">${p.type}</span>
      <div style="--img:url('${p.img}')"></div>
      <span class="card__view">View residence</span>
    </div>
    <div class="card__body">
      <p class="card__loc">${p.area}, ${p.city}</p>
      <h3>${p.title}</h3>
      <div class="card__meta">
        <span>${p.beds} BHK · ${fmtNum(p.sqft)} sq ft</span>
        <span class="card__price">${fmtPrice(p.priceCr)}</span>
      </div>
    </div>
  </article>`).join("");

// ---- Filtering (tabs + hero search) ----
const state = { type: "", city: "", budget: "" };

function applyFilters() {
  let shown = 0;
  $$(".card", grid).forEach((card) => {
    const price = parseFloat(card.dataset.price);
    let ok = (!state.type || card.dataset.type === state.type) &&
             (!state.city || card.dataset.city === state.city);
    if (ok && state.budget) {
      const [min, max] = state.budget.split("-").map(Number);
      ok = price >= min && price <= max;
    }
    card.classList.toggle("is-hidden", !ok);
    if (ok) { shown++; card.classList.add("is-visible"); }
  });
  $("#emptyState").hidden = shown > 0;
}

function syncTabs() {
  $$(".filter").forEach((b) =>
    b.classList.toggle("is-active", (b.dataset.filter === "all" ? "" : b.dataset.filter) === state.type));
}

$("#filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".filter");
  if (!btn) return;
  state.type = btn.dataset.filter === "all" ? "" : btn.dataset.filter;
  syncTabs();
  applyFilters();
});

$("#heroSearch").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  state.city = f.get("city");
  state.type = f.get("type");
  state.budget = f.get("budget");
  syncTabs();
  applyFilters();
  $("#collection").scrollIntoView({ behavior: "smooth" });
});

$$(".city").forEach((c) => c.addEventListener("click", () => {
  state.city = c.dataset.city; state.type = ""; state.budget = "";
  $("#heroSearch").elements.city.value = state.city;
  $("#heroSearch").elements.type.value = "";
  $("#heroSearch").elements.budget.value = "";
  syncTabs();
  applyFilters();
}));

// ---- Modal ----
const modal = $("#modal");
let lastFocus = null;

function openModal(id) {
  const p = LISTINGS.find((l) => l.id === Number(id));
  if (!p) return;
  lastFocus = document.activeElement;
  $("#modalImg").style.setProperty("--img", `url('${p.img}')`);
  $("#modalLoc").textContent = `${p.area}, ${p.city}`;
  $("#modalTitle").textContent = p.title;
  $("#modalPrice").textContent = fmtPrice(p.priceCr);
  $("#modalSpecs").innerHTML =
    `<li><strong>${p.beds}</strong>Bedrooms</li><li><strong>${fmtNum(p.sqft)}</strong>Sq ft</li><li><strong>${p.view}</strong>View</li>`;
  $("#modalDesc").textContent = p.desc;
  $("#modalCta").dataset.title = p.title;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  $(".modal__close").focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
  lastFocus && lastFocus.focus();
}

grid.addEventListener("click", (e) => {
  const card = e.target.closest(".card");
  if (card) openModal(card.dataset.id);
});
grid.addEventListener("keydown", (e) => {
  const card = e.target.closest(".card");
  if (card && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openModal(card.dataset.id); }
});
modal.addEventListener("click", (e) => {
  if (!e.target.closest("[data-close]")) return;
  if (e.target.id === "modalCta") {
    $("#enquiryForm").elements.message.value = `I'd like to know more about ${e.target.dataset.title}.`;
  }
  closeModal();
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

// ---- Nav ----
const nav = $("#nav");
const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

const toggle = $("#navToggle");
const links = $("#navLinks");
const setMenu = (open) => {
  links.classList.toggle("is-open", open);
  nav.classList.toggle("menu-open", open);
  toggle.setAttribute("aria-expanded", String(open));
};
toggle.addEventListener("click", () => setMenu(!links.classList.contains("is-open")));
links.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });

// ---- Reveal on scroll + counters ----
$$(".section__head, .service, .city, .about__img, .about__text, .contact__grid > *").forEach((el) => el.classList.add("reveal"));

function countUp(el) {
  const target = Number(el.dataset.count);
  const start = performance.now();
  const dur = 1600;
  const tick = (t) => {
    const k = Math.min((t - start) / dur, 1);
    el.textContent = fmtNum(Math.round(target * (1 - Math.pow(1 - k, 3))));
    if (k < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("is-visible");
      if (en.target.dataset.count) countUp(en.target);
      io.unobserve(en.target);
    });
  }, { threshold: 0.15 });
  $$(".reveal, [data-count]").forEach((el) => io.observe(el));
} else {
  $$(".reveal").forEach((el) => el.classList.add("is-visible"));
  $$("[data-count]").forEach((el) => (el.textContent = el.dataset.count));
}

// ---- Testimonials ----
const quotes = $$(".quote");
const dots = $("#quoteDots");
let qi = 0;
quotes.forEach((_, i) => {
  const b = document.createElement("button");
  b.setAttribute("aria-label", `Show testimonial ${i + 1}`);
  b.addEventListener("click", () => { showQuote(i); restart(); });
  dots.appendChild(b);
});
function showQuote(i) {
  qi = i;
  quotes.forEach((q, j) => q.classList.toggle("is-active", j === i));
  $$("button", dots).forEach((d, j) => d.classList.toggle("is-active", j === i));
}
let timer;
const restart = () => { clearInterval(timer); timer = setInterval(() => showQuote((qi + 1) % quotes.length), 6000); };
showQuote(0);
restart();

// ---- Enquiry form ----
// No backend yet: the form checks the fields and shows a confirmation.
// Connect it to your CRM, Formspree, Google Sheets, etc.
$("#enquiryForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const form = e.target;
  const status = $("#formStatus");
  let valid = true;
  $$("input[required]", form).forEach((inp) => {
    const ok = inp.checkValidity() && inp.value.trim() !== "";
    inp.classList.toggle("is-invalid", !ok);
    if (!ok) valid = false;
  });
  if (!valid) {
    status.className = "form__status err";
    status.textContent = "Please fill in your name, a valid phone number and email.";
    return;
  }
  status.className = "form__status ok";
  status.textContent = `Thank you, ${form.elements.name.value.trim().split(" ")[0]}. An advisor will call you within one business day.`;
  form.reset();
});

$("#year").textContent = new Date().getFullYear();
