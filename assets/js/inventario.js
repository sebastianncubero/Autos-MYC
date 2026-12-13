/* =====================================================
   AUTOS MYC · inventario.js
   Loads assets/json/autos.json with fetch().
   If fetch fails (e.g. opened as file:///) the local fallback
   data below is used and filtering keeps working.
   Requires jQuery + main.js (MYC helpers).
   ===================================================== */

let autos = [];
let tipoCambio = null;

/* DATOS DE RESPALDO (same content as assets/json/autos.json) */
const autosLocal = [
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
    },
    {
        "id": 4,
        "marca": "Toyota",
        "modelo": "Tundra",
        "anio": 2005,
        "precio": "On request",
        "transmision": "On request",
        "combustible": "On request",
        "tipo": "Pickup",
        "color": "Black",
        "imagen": "assets/img/toyota-tundra-1.jpeg",
        "imagenes": [
            "assets/img/toyota-tundra-1.jpeg",
            "assets/img/toyota-tundra-2.jpeg"
        ],
        "destacado": false
    },
    {
        "id": 5,
        "marca": "Toyota",
        "modelo": "4Runner",
        "anio": 2005,
        "precio": "On request",
        "transmision": "On request",
        "combustible": "On request",
        "tipo": "SUV",
        "color": "Gray",
        "imagen": "assets/img/toyota-4runner-1.jpeg",
        "imagenes": [
            "assets/img/toyota-4runner-1.jpeg",
            "assets/img/toyota-4runner-2.jpeg"
        ],
        "destacado": false
    },
    {
        "id": 6,
        "marca": "Toyota",
        "modelo": "RAV4",
        "anio": 2003,
        "precio": "On request",
        "transmision": "On request",
        "combustible": "On request",
        "tipo": "SUV",
        "color": "White",
        "imagen": "assets/img/toyota-rav4-1.jpeg",
        "imagenes": [
            "assets/img/toyota-rav4-1.jpeg",
            "assets/img/toyota-rav4-2.jpeg"
        ],
        "destacado": false
    },
    {
        "id": 7,
        "marca": "Toyota",
        "modelo": "Land Cruiser Prado",
        "anio": 2005,
        "precio": "On request",
        "transmision": "On request",
        "combustible": "On request",
        "tipo": "SUV",
        "color": "Maroon",
        "imagen": "assets/img/toyota-land-cruiser-prado.jpeg",
        "imagenes": [
            "assets/img/toyota-land-cruiser-prado.jpeg"
        ],
        "destacado": false
    },
    {
        "id": 8,
        "marca": "Toyota",
        "modelo": "Yaris Sedan",
        "anio": 2008,
        "precio": "On request",
        "transmision": "On request",
        "combustible": "On request",
        "tipo": "Sedan",
        "color": "White",
        "imagen": "assets/img/toyota-yaris-sedan-1.jpeg",
        "imagenes": [
            "assets/img/toyota-yaris-sedan-1.jpeg",
            "assets/img/toyota-yaris-sedan-2.jpeg",
            "assets/img/toyota-yaris-sedan-3.jpeg",
            "assets/img/toyota-yaris-sedan-4.jpeg"
        ],
        "destacado": false
    },
    {
        "id": 9,
        "marca": "Toyota",
        "modelo": "Yaris Hatchback",
        "anio": 2012,
        "precio": "On request",
        "transmision": "On request",
        "combustible": "On request",
        "tipo": "Hatchback",
        "color": "Blue Gray",
        "imagen": "assets/img/toyota-yaris-hatchback-1.jpeg",
        "imagenes": [
            "assets/img/toyota-yaris-hatchback-1.jpeg",
            "assets/img/toyota-yaris-hatchback-2.jpeg"
        ],
        "destacado": false
    },
    {
        "id": 10,
        "marca": "Toyota",
        "modelo": "Corolla S",
        "anio": 2015,
        "precio": "On request",
        "transmision": "On request",
        "combustible": "On request",
        "tipo": "Sedan",
        "color": "Blue Gray",
        "imagen": "assets/img/toyota-corolla-blue-1.jpeg",
        "imagenes": [
            "assets/img/toyota-corolla-blue-1.jpeg",
            "assets/img/toyota-corolla-blue-2.jpeg"
        ],
        "destacado": false
    },
    {
        "id": 11,
        "marca": "Toyota",
        "modelo": "Corolla",
        "anio": 2010,
        "precio": "On request",
        "transmision": "On request",
        "combustible": "On request",
        "tipo": "Sedan",
        "color": "Graphite",
        "imagen": "assets/img/toyota-corolla-gray-1.jpeg",
        "imagenes": [
            "assets/img/toyota-corolla-gray-1.jpeg",
            "assets/img/toyota-corolla-gray-2.jpeg"
        ],
        "destacado": false
    },
    {
        "id": 12,
        "marca": "Hyundai",
        "modelo": "Tucson",
        "anio": 2017,
        "precio": "On request",
        "transmision": "On request",
        "combustible": "On request",
        "tipo": "SUV",
        "color": "White",
        "imagen": "assets/img/hyundai-tucson-white.jpeg",
        "imagenes": [
            "assets/img/hyundai-tucson-white.jpeg"
        ],
        "destacado": false
    },
    {
        "id": 13,
        "marca": "Hyundai",
        "modelo": "Tucson",
        "anio": 2017,
        "precio": "On request",
        "transmision": "On request",
        "combustible": "On request",
        "tipo": "SUV",
        "color": "Silver",
        "imagen": "assets/img/hyundai-tucson-silver-1.jpeg",
        "imagenes": [
            "assets/img/hyundai-tucson-silver-1.jpeg",
            "assets/img/hyundai-tucson-silver-2.jpeg"
        ],
        "destacado": false
    },
    {
        "id": 14,
        "marca": "Hyundai",
        "modelo": "ix35",
        "anio": 2012,
        "precio": "On request",
        "transmision": "On request",
        "combustible": "On request",
        "tipo": "SUV",
        "color": "Red",
        "imagen": "assets/img/hyundai-ix35-red.jpeg",
        "imagenes": [
            "assets/img/hyundai-ix35-red.jpeg"
        ],
        "destacado": false
    },
    {
        "id": 15,
        "marca": "Hyundai",
        "modelo": "Elantra",
        "anio": 2013,
        "precio": "On request",
        "transmision": "On request",
        "combustible": "On request",
        "tipo": "Sedan",
        "color": "Silver",
        "imagen": "assets/img/hyundai-elantra-1.jpeg",
        "imagenes": [
            "assets/img/hyundai-elantra-1.jpeg",
            "assets/img/hyundai-elantra-2.jpeg"
        ],
        "destacado": false
    },
    {
        "id": 16,
        "marca": "Hyundai",
        "modelo": "Elantra",
        "anio": 2017,
        "precio": "On request",
        "transmision": "On request",
        "combustible": "On request",
        "tipo": "Sedan",
        "color": "Silver",
        "imagen": "assets/img/hyundai-elantra-3.jpeg",
        "imagenes": [
            "assets/img/hyundai-elantra-3.jpeg",
            "assets/img/hyundai-elantra-4.jpeg"
        ],
        "destacado": false
    },
    {
        "id": 17,
        "marca": "Honda",
        "modelo": "Odyssey",
        "anio": 2012,
        "precio": "On request",
        "transmision": "On request",
        "combustible": "On request",
        "tipo": "Minivan",
        "color": "White",
        "imagen": "assets/img/honda-odyssey.jpeg",
        "imagenes": [
            "assets/img/honda-odyssey.jpeg"
        ],
        "destacado": false
    },
    {
        "id": 18,
        "marca": "Honda",
        "modelo": "CR-V",
        "anio": 1999,
        "precio": "On request",
        "transmision": "On request",
        "combustible": "On request",
        "tipo": "SUV",
        "color": "Green",
        "imagen": "assets/img/honda-crv.jpeg",
        "imagenes": [
            "assets/img/honda-crv.jpeg"
        ],
        "destacado": false
    },
    {
        "id": 19,
        "marca": "Honda",
        "modelo": "Civic",
        "anio": 2004,
        "precio": "On request",
        "transmision": "On request",
        "combustible": "On request",
        "tipo": "Hatchback",
        "color": "Light Blue",
        "imagen": "assets/img/honda-civic.jpeg",
        "imagenes": [
            "assets/img/honda-civic.jpeg"
        ],
        "destacado": false
    },
    {
        "id": 20,
        "marca": "Nissan",
        "modelo": "Tiida",
        "anio": 2010,
        "precio": "On request",
        "transmision": "On request",
        "combustible": "On request",
        "tipo": "Sedan",
        "color": "Silver",
        "imagen": "assets/img/nissan-tiida-1.jpeg",
        "imagenes": [
            "assets/img/nissan-tiida-1.jpeg",
            "assets/img/nissan-tiida-2.jpeg"
        ],
        "destacado": false
    }
];

/* INTENTA CARGAR JSON */
fetch("assets/json/autos.json")
    .then(response => {
        if (!response.ok) { throw new Error("No se pudo leer autos.json"); }
        return response.json();
    })
    .then(data => { autos = data; iniciar(); console.log("✅ Autos cargados desde JSON"); })
    .catch(error => {
        console.warn("⚠ No se pudo usar JSON. Usando datos locales.");
        autos = autosLocal;
        iniciar();
    });

async function iniciar() {
    poblarFiltros();
    aplicarFiltros();
    tipoCambio = await MYC.tipoCambio();           // external REST API
    if (tipoCambio) {
        $("#fxInfo").removeClass("d-none").find("span").text("1 USD = ₡" + tipoCambio.crc.toFixed(2));
        aplicarFiltros();
    }
    const q = new URLSearchParams(location.search).get("car");   // deep link from Home
    if (q) abrirDetalle(parseInt(q, 10));
}

/* MOSTRAR AUTOS */
function mostrarAutos(listaAutos) {
    const $c = $("#autosContainer");
    $c.empty();
    $("#resultCount").text(listaAutos.length + (listaAutos.length === 1 ? " vehicle" : " vehicles"));
    if (!listaAutos.length) {
        $c.html('<div class="col-12"><div class="no-results"><i class="fa-solid fa-magnifying-glass"></i>' +
                '<h4>No vehicles match your search</h4><p>Try another brand, model or reset the filters.</p></div></div>');
        return;
    }
    $c.html(listaAutos.map(a => MYC.cardHTML(a, tipoCambio)).join(""));
    MYC.reveal(document.getElementById("autosContainer"));
}

/* FILTROS */
function poblarFiltros() {
    const marcas = [...new Set(autos.map(a => a.marca))].sort();
    const tipos = [...new Set(autos.map(a => a.tipo).filter(Boolean))].sort();
    $("#filtroMarca").html('<option value="">All brands</option>' + marcas.map(m => `<option>${m}</option>`).join(""));
    $("#filtroTipo").html('<option value="">All types</option>' + tipos.map(t => `<option>${t}</option>`).join(""));
}

function aplicarFiltros() {
    const texto = ($("#buscarAuto").val() || "").toLowerCase().trim();
    const marca = $("#filtroMarca").val();
    const tipo = $("#filtroTipo").val();
    const orden = $("#ordenAutos").val();

    let r = autos.filter(a =>
        (!texto || (a.marca + " " + a.modelo).toLowerCase().includes(texto) || String(a.anio).includes(texto)) &&
        (!marca || a.marca === marca) &&
        (!tipo || a.tipo === tipo)
    );

    if (orden === "anio-desc") r.sort((a, b) => b.anio - a.anio);
    if (orden === "anio-asc")  r.sort((a, b) => a.anio - b.anio);
    if (orden === "precio-asc" || orden === "precio-desc") {
        const p = a => isNaN(MYC.colones(a.precio)) ? Infinity : MYC.colones(a.precio);
        r.sort((a, b) => orden === "precio-asc" ? p(a) - p(b) : (isNaN(MYC.colones(b.precio)) ? -1 : p(b)) - (isNaN(MYC.colones(a.precio)) ? -1 : p(a)));
    }
    mostrarAutos(r);
}

$("#buscarAuto").on("keyup input", aplicarFiltros);                 // search by brand or model
$("#filtroMarca, #filtroTipo, #ordenAutos").on("change", aplicarFiltros);
$("#resetFiltros").on("click", function () {
    $("#buscarAuto").val(""); $("#filtroMarca, #filtroTipo").val(""); $("#ordenAutos").val("");
    aplicarFiltros();
});

/* DETALLE (modal con carrusel de fotos) */
function abrirDetalle(id) {
    const a = autos.find(x => x.id === id);
    if (!a) return;
    const fotos = (a.imagenes && a.imagenes.length) ? a.imagenes : [a.imagen];
    $("#detailTitle").text(a.marca + " " + a.modelo + " · " + a.anio);
    $("#detailSlides").html(fotos.map((f, i) =>
        `<div class="carousel-item ${i === 0 ? "active" : ""}"><img src="${f}" alt="${a.marca} ${a.modelo} photo ${i + 1}"></div>`).join(""));
    $("#detailCarousel .carousel-control-prev, #detailCarousel .carousel-control-next").toggle(fotos.length > 1);
    const n = MYC.colones(a.precio);
    const usd = (tipoCambio && !isNaN(n)) ? " (≈ US$ " + Math.round(n / tipoCambio.crc).toLocaleString("en-US") + ")" : "";
    $("#detailList").html(
        [["Price", a.precio + usd], ["Year", a.anio], ["Type", a.tipo], ["Color", a.color], ["Transmission", a.transmision], ["Fuel", a.combustible]]
        .map(r => `<li><span>${r[0]}</span><span>${MYC.esc(r[1])}</span></li>`).join(""));
    $("#detailWA").attr("href", MYC.wa("Hello Autos MYC, I'm interested in the " + a.anio + " " + a.marca + " " + a.modelo + " (" + a.color + ")."));
    bootstrap.Modal.getOrCreateInstance(document.getElementById("detailModal")).show();
}

$(document).on("click", ".btn-detalle", function (e) {
    e.preventDefault();
    abrirDetalle(parseInt($(this).data("id"), 10));
});
$(document).on("keydown", ".car-media", function (e) {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abrirDetalle(parseInt($(this).data("id"), 10)); }
});
