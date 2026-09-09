const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
const navOverlay = document.getElementById("navOverlay");

function setNav(open) {
    if (!open && !document.body.classList.contains("nav-open")) return;
    document.body.classList.toggle("nav-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    mobileMenu.setAttribute("aria-hidden", String(!open));
}

if (menuBtn) {
    menuBtn.addEventListener("click", () => {
        setNav(!document.body.classList.contains("nav-open"));
    });
}

navOverlay.addEventListener("click", () => setNav(false));

document.querySelectorAll(".mobile-menu a, .rail-nav a").forEach((link) => {
    link.addEventListener("click", () => {
        if (document.body.classList.contains("nav-open")) setNav(false);
    });
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setNav(false);
});

window.addEventListener("resize", () => {
    if (window.innerWidth >= 992) setNav(false);
});

document.querySelectorAll(".work-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
        const item = btn.parentElement;
        const open = item.dataset.open === "true";
        document.querySelectorAll(".work-item").forEach((el) => {
            el.dataset.open = "false";
        });
        item.dataset.open = open ? "false" : "true";
    });
});

const copyBtn = document.getElementById("copyEmail");
const copyMsg = document.getElementById("copyMsg");

copyBtn.addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(copyBtn.dataset.email);
        copyMsg.hidden = false;
        setTimeout(() => {
            copyMsg.hidden = true;
        }, 2000);
    } catch {
        copyMsg.textContent = "Salin manual: " + copyBtn.dataset.email;
        copyMsg.hidden = false;
    }
});

const form = document.getElementById("contactForm");
const formOk = document.getElementById("formOk");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;
    form.querySelectorAll("[required]").forEach((field) => {
        field.classList.remove("is-invalid");
        if (!field.value.trim()) {
            field.classList.add("is-invalid");
            valid = false;
        }
        if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
            field.classList.add("is-invalid");
            valid = false;
        }
    });
    if (!valid) return;
    formOk.hidden = false;
    form.reset();
});

document.getElementById("toTop").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

const sections = ["about", "work", "stack", "contact"].map((id) =>
    document.getElementById(id)
);
const navLinks = document.querySelectorAll(".rail-nav a");

const spy = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            navLinks.forEach((a) => {
                a.classList.toggle("active", a.dataset.section === entry.target.id);
            });
        });
    },
    { rootMargin: "-40% 0px -50% 0px" }
);

sections.forEach((sec) => spy.observe(sec));
