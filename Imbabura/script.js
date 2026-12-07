// Menú para pantallas pequeñas
const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");

menuToggle.addEventListener("click", () => {
  menu.classList.toggle("abierto");
});

document.querySelectorAll("#menu a").forEach(enlace => {
  enlace.addEventListener("click", () => menu.classList.remove("abierto"));
});

// Mapa interactivo de Imbabura con Leaflet y OpenStreetMap
const mapa = L.map("mapaImbabura").setView([0.37, -78.15], 10);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(mapa);

const sitios = [
  { nombre: "Ibarra", detalle: "Capital provincial · Laguna de Yahuarcocha", coords: [0.3517, -78.1223] },
  { nombre: "Otavalo", detalle: "Cultura y artesanías · Lago San Pablo", coords: [0.2346, -78.2625] },
  { nombre: "Cotacachi", detalle: "Laguna de Cuicocha y artesanías en cuero", coords: [0.3010, -78.2643] },
  { nombre: "Antonio Ante (Atuntaqui)", detalle: "Tradición textil y comercio", coords: [0.3327, -78.2137] },
  { nombre: "Pimampiro", detalle: "Paisajes rurales y producción agrícola", coords: [0.3910, -77.9407] },
  { nombre: "San Miguel de Urcuquí", detalle: "Aguas termales de Chachimbiro y naturaleza", coords: [0.4200, -78.1900] },
  { nombre: "Laguna de Yahuarcocha", detalle: "Ibarra · Paisaje natural y memoria histórica", coords: [0.3800, -78.1050] },
  { nombre: "Cascada de Peguche", detalle: "Otavalo · Sendero y cascada", coords: [0.2600, -78.2350] },
  { nombre: "Laguna de Cuicocha", detalle: "Cotacachi · Laguna de origen volcánico", coords: [0.3060, -78.3640] },
  { nombre: "Termas de Chachimbiro", detalle: "Urcuquí · Aguas termales", coords: [0.4330, -78.2700] }
];

sitios.forEach(sitio => {
  L.marker(sitio.coords).addTo(mapa)
    .bindPopup(`<strong>${sitio.nombre}</strong><br>${sitio.detalle}`);
});
