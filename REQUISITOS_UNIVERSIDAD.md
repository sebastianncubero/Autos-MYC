# Autos MYC · ISW-512 – Where each requirement is applied

| Requirement | Where |
|---|---|
| HTML5, CSS3 external stylesheet, Bootstrap 5, Mobile First | All pages · `assets/css/style.css` |
| Bootstrap Carousel on Home (premium hero) | `index.html` → `#carouselAutos` (3 slides, fade transition, logo area) |
| Navigation with hover effects, same on every page | Navbar in all 9 pages · `.navbar-myc .nav-link` in `style.css` |
| Round-trip links between pages | "Previous / Next" pager at the bottom of every page |
| Social bar + WhatsApp link | `index.html` (social bar), footer on all pages, floating WhatsApp button |
| JSON consumed as REST (dynamic content) | `assets/json/autos.json` (inventory + home featured) · `assets/json/galeria.json` (gallery) · fetch() with local fallback |
| **External REST API** | `assets/js/main.js` → `MYC.tipoCambio()` (open.er-api.com CRC/USD rate, shown in inventory cards) |
| **JavaScript validations / interactions (3+ pages)** | `contacto.js` (form validation, age), `inventario.js` (filters/search/sort/modal), `galeria.js` (filters + lightbox), `ubicacion.html` (geolocation) |
| **jQuery / DOM library** | `inventario.js`, `galeria.js`, `contacto.js` (selectors, events, DOM updates) |
| Contact form (email, name, birth date, income range, hidden age, single-choice gender, multiple-choice degree) | `contacto.html` + `contacto.js` (`#edadOculta` is the hidden age field) |
| Geolocation + route with Google | `ubicacion.html` → `comoLlegar()` uses `navigator.geolocation` and opens Google Maps directions |
| HTML5 audio and video | `multimedia.html` |
| Author page | `autor.html` |
| About page | `acerca.html` |
