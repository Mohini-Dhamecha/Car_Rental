/* ==========================================================================
   LIGHT DRIVE - CENTRAL ADMINISTRATION ENGINE
   ========================================================================== */

let activeTab = "dash";

// --- Tab Switching Logic ---
window.switchAdminTab = function(tabName) {
  activeTab = tabName;

  // 1. Manage tab buttons active class
  document.getElementById("tab-dash").classList.toggle("active", tabName === 'dash');
  document.getElementById("tab-fleet").classList.toggle("active", tabName === 'fleet');
  document.getElementById("tab-bookings").classList.toggle("active", tabName === 'bookings');
  document.getElementById("tab-settings").classList.toggle("active", tabName === 'settings');

  // 2. Hide/show sections
  document.getElementById("sec-dash").style.display = tabName === 'dash' ? "block" : "none";
  document.getElementById("sec-fleet").style.display = tabName === 'fleet' ? "block" : "none";
  document.getElementById("sec-bookings").style.display = tabName === 'bookings' ? "block" : "none";
  document.getElementById("sec-settings").style.display = tabName === 'settings' ? "block" : "none";

  // 3. Load tab specific data
  if (tabName === 'dash') {
    loadDashboardData();
  } else if (tabName === 'fleet') {
    renderFleetCrudTable();
  } else if (tabName === 'bookings') {
    renderBookingsTable("all");
  }
};

// --- Load Dashboard Data & Stats ---
function loadDashboardData() {
  const bookings = getDbBookings();
  const fleet = getDbFleet();

  // 1. Calculations Statistics
  let totalRevenue = 340000; // Base baseline revenue
  let activeBookings = 0;

  bookings.forEach(b => {
    if (b.status === "confirmed") {
      totalRevenue += b.total;
      activeBookings++;
    } else if (b.status === "pending") {
      activeBookings++;
    }
  });

  document.getElementById("stat-revenue").innerText = `$${totalRevenue.toLocaleString()}`;
  document.getElementById("stat-active-count").innerText = activeBookings;

  // 2. Render Recent Bookings Table (Last 5)
  const recentTableBody = document.getElementById("dash-recent-bookings-body");
  if (recentTableBody) {
    recentTableBody.innerHTML = "";
    
    // Sort reverse by ID
    const sortedBookings = [...bookings].sort((a, b) => b.id - a.id).slice(0, 5);
    
    sortedBookings.forEach(b => {
      let statusClass = `status-${b.status}`;
      
      let actionButtons = "";
      if (b.status === "pending") {
        actionButtons = `
          <button class="btn-action-outline" onclick="updateBookingState(${b.id}, 'confirmed')">APPROVE</button>
          <button class="btn-action-delete" onclick="updateBookingState(${b.id}, 'cancelled')">CANCEL</button>
        `;
      } else if (b.status === "confirmed") {
        actionButtons = `
          <button class="btn-action-outline" onclick="updateBookingState(${b.id}, 'completed')">COMPLETE</button>
        `;
      } else {
        actionButtons = `<span style="color: var(--color-text-muted); font-size: 0.8rem; font-family: var(--font-mono);">TERMINATED</span>`;
      }

      recentTableBody.innerHTML += `
        <tr>
          <td style="font-family: var(--font-mono); font-weight: bold;">#LD-${b.id}</td>
          <td><strong>${b.carName}</strong></td>
          <td>${b.customerName}<br><span style="font-size: 0.8rem; color: var(--color-text-muted);">${b.customerEmail}</span></td>
          <td style="font-size: 0.85rem;">${b.pickupDate} to ${b.returnDate}</td>
          <td style="font-weight: 600; color: var(--color-accent); font-family: var(--font-mono);">$${b.total.toLocaleString()}</td>
          <td><span class="status-pill ${statusClass}">${b.status}</span></td>
          <td>
            <div style="display: flex; gap: 0.5rem;">
              ${actionButtons}
            </div>
          </td>
        </tr>
      `;
    });
  }

  // 3. Render Fleet deployment status checklist on right
  const ratioList = document.getElementById("fleet-ratio-list");
  if (ratioList) {
    ratioList.innerHTML = "";
    
    // Display status of first 5 fleet items
    fleet.slice(0, 5).forEach(car => {
      // Determine simulated status
      let isBooked = bookings.some(b => b.carId === car.id && (b.status === "confirmed" || b.status === "pending"));
      let statusText = isBooked ? "BOOKED / ON ROAD" : "IN HANGAR / AVAILABLE";
      let statusColor = isBooked ? "var(--color-accent)" : "var(--color-teal)";

      ratioList.innerHTML += `
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--color-border); padding-bottom: 0.8rem;">
          <div>
            <span style="font-family: var(--font-mono); font-size: 0.7rem; color: var(--color-text-muted); text-transform: uppercase;">${car.brand}</span>
            <h4 style="font-family: var(--font-body); font-weight: 600; font-size: 1.05rem; letter-spacing: 0;">${car.name}</h4>
          </div>
          <span style="font-family: var(--font-mono); font-size: 0.8rem; font-weight: bold; color: ${statusColor};">${statusText}</span>
        </div>
      `;
    });
  }
}

// --- Render Fleet CRUD Hangar Table ---
function renderFleetCrudTable() {
  const fleet = getDbFleet();
  const tbody = document.getElementById("fleet-crud-body");
  if (!tbody) return;

  tbody.innerHTML = "";

  fleet.forEach(car => {
    let tagClass = "badge-gold";
    if (car.status === "LIMITED SERIES" || car.status === "NEW FLEET") tagClass = "badge-orange";
    if (car.status === "AVAILABLE") tagClass = "badge-teal";
    if (car.status === "SELECTION") tagClass = "badge-dark";

    tbody.innerHTML += `
      <tr>
        <td>
          <img src="${car.image}" alt="${car.name}" style="width: 70px; height: 40px; object-fit: contain; background: var(--color-bg-light); border: 1px solid var(--color-border); padding: 2px;">
        </td>
        <td style="font-family: var(--font-mono); font-weight: bold;">${car.brand}</td>
        <td><strong>${car.name}</strong></td>
        <td>${car.category}</td>
        <td style="font-family: var(--font-mono); font-weight: bold; color: var(--color-accent);">$${car.dayRate.toLocaleString()}</td>
        <td><span class="card-badge ${tagClass}" style="position: static; display: inline-block;">${car.status}</span></td>
        <td>
          <div style="display: flex; gap: 0.5rem;">
            <button class="btn-action-outline" onclick="openVehicleModal('edit', ${car.id})">EDIT</button>
            <button class="btn-action-delete" onclick="deleteVehicle(${car.id})">DELETE</button>
          </div>
        </td>
      </tr>
    `;
  });
}

// --- CRUD Modals Handlers ---

window.openVehicleModal = function(mode, id = null) {
  const modal = document.getElementById("vehicle-modal");
  const title = document.getElementById("modal-form-title");
  const form = document.getElementById("vehicle-form");
  const editId = document.getElementById("vehicle-edit-id");

  if (!modal) return;

  form.reset();
  editId.value = "";

  if (mode === "add") {
    title.innerText = "ADD NEW VEHICLE";
  } else {
    title.innerText = "EDIT VEHICLE PROFILE";
    
    // Fetch car data and pre-fill form
    const fleet = getDbFleet();
    const car = fleet.find(c => c.id === id);
    if (!car) return;

    editId.value = car.id;
    document.getElementById("v-brand").value = car.brand;
    document.getElementById("v-name").value = car.name;
    document.getElementById("v-category").value = car.category;
    document.getElementById("v-rate").value = car.dayRate;
    document.getElementById("v-status").value = car.status;
    document.getElementById("v-rating").value = car.rating;
    document.getElementById("v-image").value = car.image;
    document.getElementById("v-desc").value = car.description;
    document.getElementById("v-power").value = car.power;
    document.getElementById("v-acc").value = car.acceleration;
    document.getElementById("v-range").value = car.range;
    document.getElementById("v-charge").value = car.chargeTime;
  }

  modal.classList.add("active");
};

window.closeVehicleModal = function() {
  const modal = document.getElementById("vehicle-modal");
  if (modal) modal.classList.remove("active");
};

window.handleVehicleSubmit = function(event) {
  event.preventDefault();

  const editIdVal = document.getElementById("vehicle-edit-id").value;
  const brand = document.getElementById("v-brand").value.trim().toUpperCase();
  const name = document.getElementById("v-name").value.trim().toUpperCase();
  const category = document.getElementById("v-category").value;
  const rate = parseInt(document.getElementById("v-rate").value);
  const status = document.getElementById("v-status").value;
  const rating = document.getElementById("v-rating").value;
  const image = document.getElementById("v-image").value;
  const desc = document.getElementById("v-desc").value;
  const power = document.getElementById("v-power").value;
  const acceleration = document.getElementById("v-acc").value;
  const range = document.getElementById("v-range").value;
  const chargeTime = document.getElementById("v-charge").value;

  let fleet = getDbFleet();

  if (editIdVal) {
    // Edit Mode
    const id = parseInt(editIdVal);
    fleet = fleet.map(c => {
      if (c.id === id) {
        return {
          ...c,
          brand, name, category, dayRate: rate, status, rating, image, description: desc,
          power, acceleration, range, chargeTime
        };
      }
      return c;
    });
    alert("SUCCESS: Vehicle profile updated inside the registry.");
  } else {
    // Add Mode
    const newId = fleet.length > 0 ? Math.max(...fleet.map(c => c.id)) + 1 : 1;
    const newCar = {
      id: newId,
      brand, name, category, dayRate: rate, status, rating, image, description: desc,
      power, acceleration, range, chargeTime,
      gallery: [image],
      features: ["AWD TRANSMISSION", "DYNAMIC HUDS", "PREMIUM LEATHER", "ABS SECURITY"],
      specs: {
        motorTopology: { val: "Telemetry Active Setup", badge: "0.28 CD" },
        dimensions: { val: "4800 x 1900 x 1300 mm", badge: "1,800 KG" },
        safetySystems: { val: "6-Airbag Protection", badge: "NCAP 5" },
        infotainment: { val: "12-inch Digital Console", badge: "STEREO 3D" }
      }
    };
    fleet.push(newCar);
    alert("SUCCESS: New vehicle deployed to operational hangar.");
  }

  saveDbFleet(fleet);
  closeVehicleModal();
  renderFleetCrudTable();
};

window.deleteVehicle = function(id) {
  if (confirm("WARNING: Are you sure you want to decommission this vehicle from telemetry registry?")) {
    let fleet = getDbFleet();
    fleet = fleet.filter(c => c.id !== id);
    saveDbFleet(fleet);
    renderFleetCrudTable();
  }
};

// --- Bookings Log rendering & filters ---

window.renderBookingsTable = function(filterStatus = "all") {
  const bookings = getDbBookings();
  const tbody = document.getElementById("bookings-log-body");
  if (!tbody) return;

  tbody.innerHTML = "";

  const filtered = filterStatus === "all" 
    ? bookings 
    : bookings.filter(b => b.status === filterStatus);

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" style="text-align: center; padding: 3rem; color: var(--color-text-muted); font-family: var(--font-mono);">
          📡 NO RECORDED TELEMETRY TRANSACTIONS UNDER THIS QUERY.
        </td>
      </tr>
    `;
    return;
  }

  filtered.sort((a, b) => b.id - a.id).forEach(b => {
    let statusClass = `status-${b.status}`;
    
    let actionButtons = "";
    if (b.status === "pending") {
      actionButtons = `
        <button class="btn-action-outline" onclick="updateBookingState(${b.id}, 'confirmed')">APPROVE</button>
        <button class="btn-action-delete" onclick="updateBookingState(${b.id}, 'cancelled')">CANCEL</button>
      `;
    } else if (b.status === "confirmed") {
      actionButtons = `
        <button class="btn-action-outline" onclick="updateBookingState(${b.id}, 'completed')">COMPLETE</button>
        <button class="btn-action-delete" onclick="updateBookingState(${b.id}, 'cancelled')">CANCEL</button>
      `;
    } else {
      actionButtons = `<span style="color: var(--color-text-muted); font-size: 0.8rem; font-family: var(--font-mono);">TERMINATED</span>`;
    }

    tbody.innerHTML += `
      <tr>
        <td style="font-family: var(--font-mono); font-weight: bold;">#LD-${b.id}</td>
        <td>
          <strong>${b.carName}</strong><br>
          <span style="font-size: 0.75rem; color: var(--color-text-muted); font-family: var(--font-mono);">DRV: ${b.hasDriver ? 'Elite Chauffeur' : 'Self-Drive'}</span>
        </td>
        <td>
          <strong>${b.customerName}</strong><br>
          <span style="font-size: 0.8rem; color: var(--color-text-muted);">${b.customerEmail}</span>
        </td>
        <td style="font-size: 0.85rem;">
          <div><strong style="color: var(--color-accent);">Pickup:</strong> ${b.pickupLoc} (${b.pickupDate})</div>
          <div><strong style="color: var(--color-text-muted);">Drop:</strong> ${b.dropLoc} (${b.returnDate})</div>
        </td>
        <td style="font-weight: 600; color: var(--color-accent); font-family: var(--font-mono); font-size: 1.05rem;">
          $${b.total.toLocaleString()}
        </td>
        <td><span class="status-pill ${statusClass}">${b.status}</span></td>
        <td>
          <div style="display: flex; gap: 0.4rem;">
            ${actionButtons}
          </div>
        </td>
      </tr>
    `;
  });
};

window.filterBookingsTable = function(status) {
  renderBookingsTable(status);
};

// Update booking status in database
window.updateBookingState = function(id, newState) {
  let bookings = getDbBookings();
  bookings = bookings.map(b => {
    if (b.id === id) {
      return { ...b, status: newState };
    }
    return b;
  });
  saveDbBookings(bookings);

  // Re-load currently active tab
  if (activeTab === "dash") {
    loadDashboardData();
  } else if (activeTab === "bookings") {
    const filterVal = document.getElementById("bookings-status-filter").value;
    renderBookingsTable(filterVal);
  }
};

// --- DOM Initialization ---
document.addEventListener("DOMContentLoaded", () => {
  // Ensure we are logged in as admin to access
  const session = JSON.parse(localStorage.getItem("light_drive_session") || "null");
  if (!session) {
    alert("ACCESS DENIED: Credentials verification required.");
    window.location.href = "login.html";
    return;
  }
  
  // Set custom user name if registered
  document.getElementById("admin-user-name").innerText = session.name;
  
  // Initialize
  loadDashboardData();
});
