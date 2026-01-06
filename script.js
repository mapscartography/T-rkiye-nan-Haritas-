/* ===============================
   MAP SETUP (LOCKED TO TURKEY)
   =============================== */

const turkeyBounds = [
  [35.8, 25.7],
  [42.1, 44.8]
];

const map = L.map('map', {
  maxBounds: turkeyBounds,
  maxBoundsViscosity: 1.0,
  minZoom: 6,
  maxZoom: 10
}).setView([39.0, 35.0], 6);

L.tileLayer(
  'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
  {
    attribution: '© OpenStreetMap contributors © CARTO'
  }
).addTo(map);

/* ===============================
   MARKERS
   =============================== */

let markers = [];

/* ===============================
   BELIEF DATA (EASY TO EXPAND)
   =============================== */

const beliefs = {
  belief1: {
    name: "Baykuş",
    image: "images/belief1.png",
    description: "Bu inanışın daha konumları veri tabanına girilmedi.",
    locations: [
      { lat: 41.0082, lng: 28.9784, label: "Istanbul" },
      { lat: 38.4237, lng: 27.1428, label: "Izmir" }
    ]
  },

  belief2: {
    name: "Köpek",
    image: "images/belief2.png",
    description: "This belief is commonly associated with central and northern regions of Turkey.",
    locations: [
      { lat: 39.9334, lng: 32.8597, label: "Ankara" },
      { lat: 41.2867, lng: 36.33, label: "Samsun" }
    ]
  },

  belief4: {
    name: "Kedi",
    image: "images/belief4.png",
    description: "Bu inanış kedilerle ilişkilendirilir.",
    locations: [
      { lat: 41.015, lng: 28.979, label: "İstanbul" },
      { lat: 38.731, lng: 35.478, label: "Kayseri" }
    ]
  },

  belief5: {
    name: "Peygamber Kılıcı",
    image: "images/belief5.png",
    description: "Bu inanış PEYGAMBERIMIZLE ilişkilendirilir.",
    locations: [
      { lat: 38.35018, lng: 38.31667, label: "Malatya" },
    ]
  },

  belief3: {
    name: "İncir",
    image: "images/belief3.png",
    description: "This belief has strong roots in southeastern and eastern Anatolia.",
    locations: [
      { lat: 36.62167, lng: 29.11639, label: "Muğla-Fethiye" },
    ]
  }
};

/* ===============================
   MAIN FUNCTION
   =============================== */

function showBelief(key, buttonElement) {

  /* Clear old markers */
  markers.forEach(m => map.removeLayer(m));
  markers = [];

  /* Remove active state from all buttons */
  document.querySelectorAll('.belief-button')
    .forEach(btn => btn.classList.remove('active'));

  /* Activate clicked button */
  buttonElement.classList.add('active');

  const belief = beliefs[key];

  /* Create image icon */
  const icon = L.icon({
    iconUrl: belief.image,
    iconSize: [40, 40],
    iconAnchor: [20, 20]
  });

  /* Add markers */
  belief.locations.forEach(place => {
    const marker = L.marker([place.lat, place.lng], { icon })
      .addTo(map)
      .bindPopup(place.label);

    markers.push(marker);
  });

  /* Update info box */
  document.getElementById("infoBox").innerHTML = `
    <h3>${belief.name}</h3>
    <img src="${belief.image}" alt="">
    <p>${belief.description}</p>
    <strong>Locations:</strong>
    <ul>
      ${belief.locations.map(l => `<li>${l.label}</li>`).join("")}
    </ul>
  `;
}