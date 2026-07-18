/* ==========================================================================
   LIGHT DRIVE - CATALOG FILTERING & RENDERING ENGINE
   ========================================================================== */

let activeType = "ALL";
let activePrice = 2000;
let activeTransmissions = [];

// --- Render Fleet Items dynamically in the grid ---
function renderFleetList(vehicles) {
  const container = document.getElementById("fleet-grid-container");
  const counter = document.getElementById("units-counter");
  if (!container) return;

  container.innerHTML = "";
  counter.innerText = `DISPLAYING: ${vehicles.length} UNITS`;

  if (vehicles.length === 0) {
    container.innerHTML = `
      <div style="grid-column: span 2; text-align: center; padding: 5rem 0; border: 1px dashed var(--color-border); font-family: var(--font-mono); color: var(--color-text-muted);">
        📡 TELEMETRY ALERT: No vehicles match the active query.
      </div>
    `;
    return;
  }

  vehicles.forEach(vehicle => {
    // Determine badge class
    let badgeClass = "badge-gold";
    if (vehicle.status === "LIMITED SERIES" || vehicle.status === "NEW FLEET") badgeClass = "badge-orange";
    if (vehicle.status === "AVAILABLE") badgeClass = "badge-teal";
    if (vehicle.status === "SELECTION") badgeClass = "badge-dark";

    // Determine custom specs to show per vehicle model (mirroring Screenshot 3)
    let spec1Label = "Power";
    let spec1Val = vehicle.power;
    let spec2Label = "Acceleration";
    let spec2Val = vehicle.acceleration;

    if (vehicle.name === "VANTAGE F1 EDITION") {
      spec1Label = "0-60 MPH";
      spec1Val = "3.5s";
      spec2Label = "TOP SPEED";
      spec2Val = "195 MPH";
    } else if (vehicle.name === "911 GT3 TOURING") {
      spec1Label = "ENGINE";
      spec1Val = "4.0L Flat-6";
      spec2Label = "DRIVE";
      spec2Val = "RWD";
    } else if (vehicle.name === "RANGE ROVER SWB") {
      spec1Label = "SEATS";
      spec1Val = "5 Adults";
      spec2Label = "CARGO";
      spec2Val = "40.7 FT³";
    } else if (vehicle.name === "ROMA SPIDER") {
      spec1Label = "ENGINE";
      spec1Val = "V8 Twin-Turbo";
      spec2Label = "POWER";
      spec2Val = "612 HP";
    } else if (vehicle.name === "NEON GT-X") {
      spec1Label = "POWER";
      spec1Val = "820 HP";
      spec2Label = "0-60 MPH";
      spec2Val = "2.1S";
    } else if (vehicle.name === "PHANTOM GT-X") {
      spec1Label = "TOP SPEED";
      spec1Val = "320 KM/H";
      spec2Label = "DAY RATE";
      spec2Val = "$1,200";
    } else if (vehicle.name === "STELLAR ROADSTER") {
      spec1Label = "0-100 KM/H";
      spec1Val = "2.8 SEC";
      spec2Label = "DAY RATE";
      spec2Val = "$850";
    } else if (vehicle.name === "APEX SUV ULTRA") {
      spec1Label = "ENGINE";
      spec1Val = "V12 HYBRID";
      spec2Label = "DAY RATE";
      spec2Val = "$950";
    }

    // Format display rate
    const displayRate = vehicle.dayRate >= 100000 
      ? `$${(vehicle.dayRate).toLocaleString()}` 
      : `$${vehicle.dayRate}/Day`;

    container.innerHTML += `
      <div class="fleet-card" onclick="window.location.href='details.html?id=${vehicle.id}'">
        <div class="fleet-card-header">
          <div>
            <span class="card-brand">${vehicle.brand}</span>
            <h3 class="card-title" style="font-size: 1.8rem;">${vehicle.name}</h3>
          </div>
          <div class="fleet-rating">
            <span class="star-icon">★</span> ${vehicle.rating}
          </div>
        </div>

        <span class="card-badge ${badgeClass}" style="top: 2rem; right: 2rem;">${vehicle.status}</span>

        <div class="fleet-card-img-wrapper">
          <img src="${vehicle.image}" alt="${vehicle.name}">
        </div>

        <div class="fleet-card-specs">
          <div class="spec-item">
            <span class="spec-label">${spec1Label}</span>
            <span class="spec-val">${spec1Val}</span>
          </div>
          <div class="spec-item" style="text-align: right;">
            <span class="spec-label">${spec2Label}</span>
            <span class="spec-val">${spec2Val}</span>
          </div>
        </div>

        <div class="fleet-card-actions">
          <span style="font-family: var(--font-mono); font-weight: bold; color: var(--color-accent); font-size: 1.1rem;">
            ${displayRate}
          </span>
          <a href="details.html?id=${vehicle.id}" class="fleet-card-link">VIEW DETAILS &nbsp; &rarr;</a>
        </div>
      </div>
    `;
  });
}

// --- Apply Filter Logic ---
function applyFilters() {
  const fleet = getDbFleet();
  
  const filtered = fleet.filter(vehicle => {
    // 1. Price Filter (Special handle for NEON GT-X which is 142,500)
    if (vehicle.dayRate > 2000) {
      // It's the high-value Neon GT-X. Only show it if price filter is at max ($2000)
      if (activePrice < 2000) return false;
    } else {
      if (vehicle.dayRate > activePrice) return false;
    }

    // 2. Type/Category Filter
    if (activeType !== "ALL" && vehicle.category !== activeType) {
      return false;
    }

    // 3. Transmission Filter
    if (activeTransmissions.length > 0) {
      if (!activeTransmissions.includes(vehicle.transmission)) {
        return false;
      }
    }

    return true;
  });

  renderFleetList(filtered);
}

// --- Interactive UI callbacks ---

window.updateSliderLabel = function(value) {
  activePrice = parseInt(value);
  const label = document.getElementById("rate-max-label");
  if (value === "2000") {
    label.innerText = "Max: $2000+";
  } else {
    label.innerText = `Max: $${value}`;
  }
  applyFilters();
};

window.filterType = function(type, buttonEl) {
  activeType = type;
  
  // Highlight active capsule button
  const buttons = document.querySelectorAll("#type-filter-group .btn-capsule");
  buttons.forEach(btn => btn.classList.remove("active"));
  buttonEl.classList.add("active");
  
  applyFilters();
};

window.filterTransmission = function() {
  activeTransmissions = [];
  const transClutch = document.getElementById("trans-clutch");
  const transManual = document.getElementById("trans-manual");

  if (transClutch && transClutch.checked) activeTransmissions.push("Dual-Clutch");
  if (transManual && transManual.checked) activeTransmissions.push("Manual 6-Speed");

  applyFilters();
};

window.resetAllFilters = function() {
  activeType = "ALL";
  activePrice = 2000;
  activeTransmissions = [];

  // Reset UI components
  const slider = document.getElementById("rate-slider");
  if (slider) slider.value = 2000;
  
  const label = document.getElementById("rate-max-label");
  if (label) label.innerText = "Max: $2000+";

  const buttons = document.querySelectorAll("#type-filter-group .btn-capsule");
  buttons.forEach(btn => {
    btn.classList.remove("active");
    if (btn.innerText === "ALL") btn.classList.add("active");
  });

  const checkboxes = document.querySelectorAll(".checkbox-item input");
  checkboxes.forEach(cb => cb.checked = false);

  applyFilters();
};

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  // Check if we arrived with search query parameters from Home
  const searchDest = sessionStorage.getItem("light_drive_search_dest");
  if (searchDest) {
    // Simulate query filtering message
    console.log(`Filtering for location: ${searchDest}`);
    // Clear search so it doesn't persist forever
    sessionStorage.removeItem("light_drive_search_dest");
  }
  
  applyFilters();
});
