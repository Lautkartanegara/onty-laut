const WA_NUMBER = "62XXXXXXXXXX";
const root = document.documentElement;
const M = window.Motion;
const EASE = [0.22, 1, 0.36, 1];
const isTouch = window.matchMedia("(hover: none)").matches;

document.getElementById("year").textContent = new Date().getFullYear();

// Fallback: without Motion, show everything
if (!M) {
  root.classList.remove("js");
}

// Smooth scroll
let lenis = null;
if (window.Lenis) {
  lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
  const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
}
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    const el = id === "#top" ? document.body : document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    closeMenu();
    lenis ? lenis.scrollTo(el, { offset: -70, duration: 1.6 }) : el.scrollIntoView({ behavior: "smooth" });
  });
});

// Mobile menu
const burger = document.getElementById("burger");
const menu = document.getElementById("mobileMenu");
function closeMenu() { burger.classList.remove("open"); menu.classList.remove("open"); }
burger.addEventListener("click", () => {
  burger.classList.toggle("open");
  menu.classList.toggle("open");
});

// Nav hide/show
const nav = document.getElementById("nav");
let lastY = 0;
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  nav.classList.toggle("scrolled", y > 40);
  nav.classList.toggle("hidden", y > lastY && y > 400 && !menu.classList.contains("open"));
  lastY = y;
}, { passive: true });

// Intro sequence
function intro() {
  const pre = document.getElementById("preloader");
  if (!M) { pre.remove(); return; }
  const { animate, stagger } = M;
  const counter = document.getElementById("preCount");
  animate(0, 100, {
    duration: 1.4, ease: [0.65, 0, 0.35, 1],
    onUpdate: (v) => { counter.textContent = String(Math.round(v)).padStart(3, "0"); },
  }).then(() => {
    animate(".pre-inner", { opacity: 0, transform: "scale(.94)" }, { duration: 0.4 });
    animate(".pre-top", { transform: "translateY(-100%)" }, { duration: 1.1, ease: [0.76, 0, 0.24, 1], delay: 0.25 });
    animate(".pre-bottom", { transform: "translateY(100%)" }, { duration: 1.1, ease: [0.76, 0, 0.24, 1], delay: 0.25 })
      .then(() => pre.remove());
    animate(".hero-title .line > span", { transform: ["translateY(115%) rotate(4deg)", "translateY(0%) rotate(0deg)"] },
      { duration: 1.3, ease: EASE, delay: stagger(0.12, { startDelay: 0.55 }) });
    animate("#heroFrame", { clipPath: ["inset(100% 0 0 0 round 240px 240px 8px 8px)", "inset(0% 0 0 0 round 240px 240px 8px 8px)"] },
      { duration: 1.6, ease: [0.76, 0, 0.24, 1], delay: 0.6 });
    animate(".hero-fade", { opacity: 1, transform: "translateY(0px)" }, { duration: 1, ease: EASE, delay: stagger(0.1, { startDelay: 1 }) });
  });
}
if (document.readyState === "complete") intro(); else window.addEventListener("load", intro);
// Safety net if load is slow
setTimeout(() => { const p = document.getElementById("preloader"); if (p && !M) p.remove(); }, 6000);

// Hero: 3D tilt, spotlight, custom cursor, parallax
const hero = document.getElementById("hero");
const heroVisual = document.getElementById("heroVisual");
const frame = document.getElementById("heroFrame");
const heroImg = document.getElementById("heroImg");
const cursor = document.getElementById("heroCursor");
let tx = 0, ty = 0, cx = 0, cy = 0, scrollShift = 0;

if (!isTouch) {
  heroVisual.addEventListener("mousemove", (e) => {
    const r = heroVisual.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    tx = (px - 0.5) * 14; ty = (py - 0.5) * -14;
    frame.style.setProperty("--mx", px * 100 + "%");
    frame.style.setProperty("--my", py * 100 + "%");
  });
  heroVisual.addEventListener("mouseenter", () => cursor.classList.add("on"));
  heroVisual.addEventListener("mouseleave", () => { tx = 0; ty = 0; cursor.classList.remove("on"); });
  hero.addEventListener("mousemove", (e) => {
    const r = hero.getBoundingClientRect();
    cursor.style.left = e.clientX - r.left + "px";
    cursor.style.top = e.clientY - r.top + "px";
  });
}
(function loop() {
  cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
  frame.style.transform = `rotateY(${cx}deg) rotateX(${cy}deg) translateY(${scrollShift * -60}px)`;
  heroImg.style.transform = `scale(1.12) translate(${cx * -1.2}px, ${scrollShift * 90 + cy}px)`;
  requestAnimationFrame(loop);
})();

if (M) {
  M.scroll((p) => { scrollShift = p; }, { target: hero, offset: ["start start", "end start"] });
  M.scroll(M.animate(".hero-bg-word", { transform: ["translate(-50%,-50%)", "translate(-62%,-50%)"] }, { ease: "linear" }),
    { target: hero, offset: ["start start", "end start"] });
  M.scroll(M.animate(".foot-word", { transform: ["translateY(30%)", "translateY(0%)"] }, { ease: "linear" }),
    { target: document.querySelector(".footer"), offset: ["start end", "end end"] });
}

// Scroll reveals
if (M) {
  const { animate, inView } = M;
  document.querySelectorAll("[data-reveal]").forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(48px)";
    inView(el, () => {
      const sib = [...el.parentElement.children].filter((c) => c.hasAttribute("data-reveal"));
      const i = Math.max(0, sib.indexOf(el));
      animate(el, { opacity: 1, transform: "translateY(0px)" }, { duration: 1.1, ease: EASE, delay: Math.min(i, 5) * 0.08 });
      el.classList.add("in");
    }, { amount: 0.12 });
  });
  document.querySelectorAll("[data-clip]").forEach((el) => {
    el.style.clipPath = "inset(100% 0 0 0)";
    const img = el.querySelector("img");
    inView(el.parentElement, () => {
      animate(el, { clipPath: "inset(0% 0 0 0)" }, { duration: 1.5, ease: [0.76, 0, 0.24, 1] });
      animate(img, { transform: ["scale(1.3)", "scale(1)"] }, { duration: 1.8, ease: EASE });
    }, { amount: 0.1 });
  });
}

// Magnetic buttons
if (!isTouch) {
  document.querySelectorAll(".magnetic").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.25;
      const y = (e.clientY - r.top - r.height / 2) * 0.35;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });
    btn.addEventListener("mouseleave", () => { btn.style.transform = ""; });
  });
}

// Testimonials
const items = [...document.querySelectorAll(".testi-item")];
const tCount = document.getElementById("tCount");
let ti = 0;
let tTimer;
function showT(n) {
  items[ti].classList.remove("active");
  ti = (n + items.length) % items.length;
  items[ti].classList.add("active");
  tCount.textContent = `${String(ti + 1).padStart(2, "0")} / ${String(items.length).padStart(2, "0")}`;
  clearInterval(tTimer);
  tTimer = setInterval(() => showT(ti + 1), 7000);
}
document.getElementById("tPrev").addEventListener("click", () => showT(ti - 1));
document.getElementById("tNext").addEventListener("click", () => showT(ti + 1));
tTimer = setInterval(() => showT(ti + 1), 7000);

// FAQ accordion
document.querySelectorAll(".acc-q").forEach((q) => {
  q.addEventListener("click", () => {
    const item = q.parentElement;
    const open = item.classList.contains("open");
    document.querySelectorAll(".acc-item.open").forEach((o) => o.classList.remove("open"));
    if (!open) item.classList.add("open");
  });
});

// WhatsApp form
document.getElementById("waForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const text = `Halo Sparta Group, saya ${f.get("nama")}.\nSaya tertarik dengan program: ${f.get("program")}.\n${f.get("pesan") || ""}`;
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, "_blank");
});
