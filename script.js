// Toggle menu untuk tampilan mobile
const menuToggle = document.getElementById("menu-toggle");
const nav = document.querySelector("nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("active");
});
document.addEventListener("DOMContentLoaded", () => {
  const menuData = {
    "Best Menu": [
      { name: "Ayam Geprek", price: 13000 },
      { name: "Indomie Goreng", price: 10000 },
      { name: "Nasi Campur", price: 12000 },
      { name: "Nasi Kuning", price: 10000 },
      { name: "Indomie Nyemek", price: 10000 }
    ],
    "Cemilan": [
      { name: "Peyek", price: 3000 },
      { name: "Keripik Pisang", price: 5000 },
      { name: "Keripik Asin Asin", price: 5000 },
      { name: "Kacang", price: 5000 },
      { name: "Risol", price: 5000 },
      { name: "Basreng", price: 5000 },
      { name: "Macaroni", price: 5000 }
    ],
    "Minuman": [
      { name: "Jus Alpukat", price: 10000 },
      { name: "Jus Mangga", price: 10000 },
      { name: "Jus Sirsak", price: 10000 },
      { name: "Es Teh", price: 5000 },
      { name: "Es Jeruk", price: 7000 },
      { name: "Kopi", price: 5000 }
    ],
    "Menu Makan Pagi - Siang": [
      { name: "Ayam Penyet", price: 15000 }
    ],
    "Menu Makan Sore": [
      { name: "Nasi Goreng", price: 13000 },
      { name: "Nasi Gila", price: 13000 }
    ]
  };

  const menuAccordion = document.getElementById("menuAccordion");

  Object.keys(menuData).forEach((category, index) => {
    const collapseId = `collapse${index}`;
    const card = document.createElement("div");
    card.classList.add("accordion-item", "mb-3");

    card.innerHTML = `
      <h2 class="accordion-header" id="heading${index}">
        <button class="accordion-button ${index !== 0 ? "collapsed" : ""}" type="button"
          data-bs-toggle="collapse" data-bs-target="#${collapseId}" aria-expanded="${index === 0}" aria-controls="${collapseId}">
          ${category}
        </button>
      </h2>
      <div id="${collapseId}" class="accordion-collapse collapse ${index === 0 ? "show" : ""}" aria-labelledby="heading${index}" data-bs-parent="#menuAccordion">
        <div class="accordion-body row">
          ${menuData[category]
            .map(
              item => `
              <div class="col-md-4 mb-4">
                <div class="card h-100 shadow-sm border-0">
                  <img src="https://via.placeholder.com/150" class="card-img-top" alt="${item.name}">
                  <div class="card-body text-center">
                    <h5 class="card-title fw-bold">${item.name}</h5>
                    <p class="text-muted mb-2">Rp ${item.price.toLocaleString()}</p>
                    <button class="btn btn-brown btn-sm">Tambah</button>
                  </div>
                </div>
              </div>`
            )
            .join("")}
        </div>
      </div>
    `;
    menuAccordion.appendChild(card);
  });

  // Tombol checkout
  document.getElementById("checkoutButton").addEventListener("click", () => {
    alert("Simulasi checkout: pesanan Anda sedang diproses!");
  });
});