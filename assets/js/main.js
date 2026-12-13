/* =====================================================
   AUTOS MYC · main.js  (shared on every page)
   - navbar behaviour, scroll reveal, footer year
   - shared vehicle-card renderer + external REST API (exchange rate)
   - Home: featured vehicles loaded from assets/json/autos.json (jQuery)
   ===================================================== */

const numeroWhatsApp = "50689933921";          // main WhatsApp line
const coordenadasMYC = { lat: 10.103753376695101, lng: -84.36070846229846 };

window.MYC = {

    wa(texto) {
        return "https://wa.me/" + numeroWhatsApp + "?text=" + encodeURIComponent(texto);
    },

    esc(s) {
        return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    },

    /* "₡6,500,000" -> 6500000 (NaN when the price is "On request") */
    colones(precio) {
        return parseInt(String(precio).replace(/[^\d]/g, ""), 10);
    },

    /* EXTERNAL REST API: live CRC/USD rate (open.er-api.com). Cached per session. Fails silently. */
    async tipoCambio() {
        try {
            const cache = sessionStorage.getItem("myc_fx");
            if (cache) return JSON.parse(cache);
            const r = await fetch("https://open.er-api.com/v6/latest/USD");
            if (!r.ok) throw new Error("fx http " + r.status);
            const j = await r.json();
            const data = { crc: j.rates.CRC, fecha: j.time_last_update_utc };
            sessionStorage.setItem("myc_fx", JSON.stringify(data));
            return data;
        } catch (e) {
            console.warn("Exchange-rate API not available:", e.message);
            return null;
        }
    },

    /* Premium vehicle card (inventory + home) */
    cardHTML(a, fx) {
        const e = MYC.esc;
        const n = MYC.colones(a.precio);
        const usd = (fx && !isNaN(n)) ? "≈ US$ " + Math.round(n / fx.crc).toLocaleString("en-US") : "";
        const msg = "Hello Autos MYC, I'm interested in the " + a.anio + " " + a.marca + " " + a.modelo + " (" + (a.color || "") + "). Is it still available?";
        const fotos = (a.imagenes && a.imagenes.length > 1) ? '<span class="car-count"><i class="fa-regular fa-images"></i> ' + a.imagenes.length + "</span>" : "";
        return `
        <div class="col-md-6 col-xl-4 car-col reveal">
          <article class="car-card" data-id="${a.id}">
            <div class="car-media btn-detalle" data-id="${a.id}" role="button" tabindex="0" aria-label="View details of ${e(a.marca)} ${e(a.modelo)}">
              <img src="${e(a.imagen)}" alt="${e(a.marca)} ${e(a.modelo)} ${a.anio}" loading="lazy">
              <span class="car-badge">${e(a.tipo || "Vehicle")}</span>${fotos}
              <span class="car-year">${a.anio}</span>
            </div>
            <div class="car-body">
              <p class="car-brand">${e(a.marca)}</p>
              <h3 class="car-model">${e(a.modelo)}</h3>
              <div class="car-color">${e(a.color || "")}</div>
              <div class="car-price">${e(a.precio)}<small>${usd}</small></div>
              <div class="car-specs">
                <div><i class="fa-regular fa-calendar"></i>${a.anio}<span>Year</span></div>
                <div><i class="fa-solid fa-gears"></i>${e(a.transmision)}<span>Transmission</span></div>
                <div><i class="fa-solid fa-gas-pump"></i>${e(a.combustible)}<span>Fuel</span></div>
              </div>
              <div class="car-actions">
                <a class="btn btn-danger" href="${MYC.wa(msg)}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i> Inquire</a>
                <a class="btn btn-ghost btn-detalle" data-id="${a.id}" href="inventario.html?car=${a.id}">Details</a>
              </div>
            </div>
          </article>
        </div>`;
    },

    /* scroll-reveal for dynamically added nodes */
    reveal(root) {
        const els = (root || document).querySelectorAll(".reveal:not(.in)");
        if (!("IntersectionObserver" in window)) { els.forEach(el => el.classList.add("in")); return; }
        const io = new IntersectionObserver(entries => {
            entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
        }, { threshold: .12 });
        els.forEach(el => io.observe(el));
    }
};

/* ---------- Navbar shrink + reveal + year ---------- */
window.addEventListener("scroll", () => {
    const nav = document.querySelector(".navbar-myc");
    if (nav) nav.classList.toggle("scrolled", window.scrollY > 40);
}, { passive: true });

window.addEventListener("load", () => {
    MYC.reveal();
    document.querySelectorAll(".js-year").forEach(el => el.textContent = new Date().getFullYear());
    console.log("Autos MYC started correctly · WhatsApp:", numeroWhatsApp);
});

/* ---------- HOME: featured vehicles (JSON + fallback) ---------- */
(function () {
    const box = document.getElementById("featuredCars");
    if (!box) return;

    const respaldo = [
    {
        "id": 1,
        "marca": "Toyota",
        "modelo": "Corolla",
        "anio": 2015,
        "precio": "₡6,500,000",
        "transmision": "Automatic",
        "combustible": "Gasoline",
        "tipo": "Sedan",
        "color": "White",
        "imagen": "assets/img/corolla1.jpeg",
        "imagenes": [
            "assets/img/corolla1.jpeg",
            "assets/img/corolla2.jpeg"
        ],
        "destacado": true
    },
    {
        "id": 2,
        "marca": "Toyota",
        "modelo": "Hilux",
        "anio": 2020,
        "precio": "₡18,900,000",
        "transmision": "Manual",
        "combustible": "Diesel",
        "tipo": "Pickup",
        "color": "White",
        "imagen": "assets/img/hilux1.jpeg",
        "imagenes": [
            "assets/img/hilux1.jpeg",
            "assets/img/hilux2.jpeg"
        ],
        "destacado": true
    },
    {
        "id": 3,
        "marca": "Kia",
        "modelo": "Picanto",
        "anio": 2018,
        "precio": "₡5,900,000",
        "transmision": "Automatic",
        "combustible": "Gasoline",
        "tipo": "Hatchback",
        "color": "Blue",
        "imagen": "assets/img/picanto1.jpeg",
        "imagenes": [
            "assets/img/picanto1.jpeg",
            "assets/img/picanto2.jpeg"
        ],
        "destacado": true
    }
];

    const pintar = async (lista) => {
        const fx = await MYC.tipoCambio();
        box.innerHTML = lista.map(a => MYC.cardHTML(a, fx)).join("");
        MYC.reveal(box);
    };

    fetch("assets/json/autos.json")
        .then(r => { if (!r.ok) throw new Error("autos.json"); return r.json(); })
        .then(data => pintar(data.filter(a => a.destacado).slice(0, 3)))
        .catch(() => { console.warn("Using local featured data."); pintar(respaldo); });
})();
