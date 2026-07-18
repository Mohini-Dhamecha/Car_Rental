/* ==========================================================================
   LIGHT DRIVE - GLOBAL DATABASE & UTILITY MODULE
   ========================================================================== */

// --- Initial Vehicle Fleet Seed Dataset ---
const SEED_VEHICLES = [
  {
    id: 1,
    name: "NEON GT-X",
    brand: "TESLA",
    category: "GT",
    transmission: "Dual-Clutch",
    power: "820 HP",
    acceleration: "2.1 S",
    range: "480 MI",
    chargeTime: "15 MIN",
    dayRate: 142500, // Reserve deposit (or high rate) as per detail screen
    image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&q=80&w=300",
      "https://images.unsplash.com/photo-1525609004556-c46c7d6cf0a3?auto=format&fit=crop&q=80&w=300",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=300",
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=300"
    ],
    features: ["AWD QUAD MOTOR", "AIR SUSPENSION", "LEVEL 3 ADAS", "CERAMIC BRAKES"],
    specs: {
      motorTopology: { val: "Liquid-Cooled Synchronous", badge: "0.23 CD" },
      dimensions: { val: "4970 x 1964 x 1378 mm", badge: "2,100 KG" },
      safetySystems: { val: "8-Airbag Array", badge: "NCAP 5+" },
      infotainment: { val: '32" OLED Quantum Display', badge: "8K RES" }
    },
    rating: "5.0",
    status: "LIMITED SERIES",
    description: "Experience the pinnacle of electric performance. The GT-X merges telemetry-driven precision with an ultra-luxury interior designed for the discerning driver."
  },
  {
    id: 2,
    name: "PHANTOM GT-X",
    brand: "LAMBORGHINI",
    category: "Hypercar",
    transmission: "Dual-Clutch",
    power: "770 HP",
    acceleration: "2.8 S",
    range: "350 MI",
    chargeTime: "N/A",
    dayRate: 1200,
    image: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&q=80&w=800",
    gallery: ["https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&q=80&w=800"],
    features: ["V12 NATURAL", "ACTIVE AERO", "4-WHEEL STEER", "CARBON CHASSIS"],
    specs: {
      motorTopology: { val: "V12 Multipoint Injection", badge: "0.32 CD" },
      dimensions: { val: "4797 x 2030 x 1136 mm", badge: "1,525 KG" },
      safetySystems: { val: "Front & Side Airbags", badge: "ABS & ESC" },
      infotainment: { val: "8.4 Haptic Touchscreen", badge: "NAV CONNECT" }
    },
    rating: "4.9",
    status: "NEW FLEET",
    description: "Uncompromised performance. Built for the track, legal on the road. The Phantom GT-X delivers pure, unadulterated speed with raw acoustic excellence."
  },
  {
    id: 3,
    name: "STELLAR ROADSTER",
    brand: "MERCEDES-BENZ",
    category: "Hypercar",
    transmission: "Dual-Clutch",
    power: "577 HP",
    acceleration: "3.5 S",
    range: "420 MI",
    chargeTime: "N/A",
    dayRate: 850,
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800",
    gallery: ["https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800"],
    features: ["AMG SPEEDSHIFT", "RIDE CONTROL", "HAND-BUILT V8", "SOFT TOP CONVERTIBLE"],
    specs: {
      motorTopology: { val: "Hand-Built 4.0L Bi-Turbo V8", badge: "0.29 CD" },
      dimensions: { val: "4544 x 1939 x 1287 mm", badge: "1,660 KG" },
      safetySystems: { val: "Attention Assist", badge: "Pre-Safe 5+" },
      infotainment: { val: "10.25-inch Display Panel", badge: "COMAND" }
    },
    rating: "5.0",
    status: "AVAILABLE",
    description: "Open-air luxury met with unmatched performance. The AMG Stellar Roadster redefines grand touring with comfort that adapts to your sensory preferences."
  },
  {
    id: 4,
    name: "APEX SUV ULTRA",
    brand: "LOTUS",
    category: "SUV",
    transmission: "Dual-Clutch",
    power: "905 HP",
    acceleration: "2.95 S",
    range: "373 MI",
    chargeTime: "20 MIN",
    dayRate: 950,
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800",
    gallery: ["https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800"],
    features: ["905 HP DUAL MOTOR", "LIDAR ACTIVE ARRAYS", "AIR SUSPENSION", "HIGH PROFILE RIMS"],
    specs: {
      motorTopology: { val: "AWD Electric Motors", badge: "0.26 CD" },
      dimensions: { val: "5103 x 2019 x 1630 mm", badge: "2,490 KG" },
      safetySystems: { val: "ADAS Level 4", badge: "5-Star Rating" },
      infotainment: { val: "15.1-inch OLED Display", badge: "KEF SOUND" }
    },
    rating: "4.8",
    status: "POPULAR",
    description: "The world's first hyper-SUV. Bringing sports-car dynamics to an imposing luxury utility frame. Electric power that responds instantaneously."
  },
  {
    id: 5,
    name: "VANTAGE F1 EDITION",
    brand: "ASTON MARTIN",
    category: "GT",
    transmission: "Dual-Clutch",
    power: "527 HP",
    acceleration: "3.5 S",
    range: "450 MI",
    chargeTime: "N/A",
    dayRate: 750,
    image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=800",
    gallery: ["https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=800"],
    features: ["F1 SUSPENSION TUNE", "CARBON DETAILS", "8-SPEED AUTOMATIC", "TRACK TIRES"],
    specs: {
      motorTopology: { val: "4.0L V8 Twin-Turbo", badge: "0.31 CD" },
      dimensions: { val: "4465 x 1942 x 1274 mm", badge: "1,570 KG" },
      safetySystems: { val: "Rigid Aluminum Tub", badge: "Track DSC" },
      infotainment: { val: "Aston Martin Audio System", badge: "8\" SCREEN" }
    },
    rating: "4.9",
    status: "SIGNATURE",
    description: "Direct track technology integrated into a luxury silhouette. Engineered as a celebration of return to Formula 1 racing operations."
  },
  {
    id: 6,
    name: "911 GT3 TOURING",
    brand: "PORSCHE",
    category: "GT",
    transmission: "Manual 6-Speed",
    power: "502 HP",
    acceleration: "3.7 S",
    range: "390 MI",
    chargeTime: "N/A",
    dayRate: 900,
    image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=800",
    gallery: ["https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=800"],
    features: ["NATURALLY ASPIRATED 4.0L", "6-SPEED MANUAL GT", "RWD SYSTEM", "REAR AXLE STEER"],
    specs: {
      motorTopology: { val: "Naturally Aspirated Boxer 6", badge: "0.33 CD" },
      dimensions: { val: "4573 x 1852 x 1279 mm", badge: "1,418 KG" },
      safetySystems: { val: "Lightweight Roll Cage", badge: "Porsche Stability" },
      infotainment: { val: "Porsche Communication Mgmt", badge: "BOSE AUDIO" }
    },
    rating: "5.0",
    status: "SIGNATURE",
    description: "An understated purist's design. The Touring package conceals the GT3's motorsport heart underneath an elegant wingless body style."
  },
  {
    id: 7,
    name: "RANGE ROVER SWB",
    brand: "LAND ROVER",
    category: "SUV",
    transmission: "Dual-Clutch",
    power: "523 HP",
    acceleration: "4.4 S",
    range: "510 MI",
    chargeTime: "N/A",
    dayRate: 600,
    image: "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&q=80&w=800",
    gallery: ["https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&q=80&w=800"],
    features: ["EXECUTIVE SEATS", "MERIDIAN 3D AUDIO", "ACTIVE NOISE CANCEL", "SWB MANEUVERABLE"],
    specs: {
      motorTopology: { val: "4.4L Twin-Turbo V8", badge: "0.30 CD" },
      dimensions: { val: "5052 x 2047 x 1870 mm", badge: "2,510 KG" },
      safetySystems: { val: "3D Surround Camera Suite", badge: "NCAP 5" },
      infotainment: { val: "13.1-inch Curved Touchscreen", badge: "PIVI PRO" }
    },
    rating: "4.8",
    status: "SELECTION",
    description: "The benchmark of luxury travel comfort. The Range Rover Short Wheelbase isolates passenger compartments from road disruptions."
  },
  {
    id: 8,
    name: "ROMA SPIDER",
    brand: "FERRARI",
    category: "GT",
    transmission: "Dual-Clutch",
    power: "612 HP",
    acceleration: "3.4 S",
    range: "430 MI",
    chargeTime: "N/A",
    dayRate: 1100,
    image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=800",
    gallery: ["https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=800"],
    features: ["V8 TURBO ENGINES", "SLIDE SLIP CONTROL 6.0", "FABRIC SOFT TOP", "8-SPEED DUAL-CLUTCH"],
    specs: {
      motorTopology: { val: "90° Turbocharged V8", badge: "0.32 CD" },
      dimensions: { val: "4656 x 1974 x 1301 mm", badge: "1,556 KG" },
      safetySystems: { val: "Side slip control array", badge: "FDE ESC" },
      infotainment: { val: "8.4-inch portrait layout", badge: "JBL AUDIO" }
    },
    rating: "5.0",
    status: "SIGNATURE",
    description: "A contemporary representation of the carefree Italian lifestyle of the 1950s and 60s. High performance paired with soft-top romance."
  }
];

// --- Initialize Fleet Database in LocalStorage ---
function getDbFleet() {
  let fleet = localStorage.getItem("light_drive_fleet");
  if (!fleet) {
    localStorage.setItem("light_drive_fleet", JSON.stringify(SEED_VEHICLES));
    return SEED_VEHICLES;
  }
  return JSON.parse(fleet);
}

function saveDbFleet(fleetArray) {
  localStorage.setItem("light_drive_fleet", JSON.stringify(fleetArray));
}

// --- Initialize Booking Logs in LocalStorage ---
function getDbBookings() {
  let bookings = localStorage.getItem("light_drive_bookings");
  if (!bookings) {
    const initialBookings = [
      {
        id: 1001,
        carId: 5,
        carName: "VANTAGE F1 EDITION",
        pickupLoc: "Monaco Bay",
        dropLoc: "Nice Airport",
        pickupDate: "2026-07-20",
        returnDate: "2026-07-23",
        hasDriver: false,
        insurance: "premium",
        total: 2450,
        status: "confirmed",
        customerName: "Alexander Vane",
        customerEmail: "alexander@drive.com",
        createdAt: "2026-07-15"
      },
      {
        id: 1002,
        carId: 3,
        carName: "STELLAR ROADSTER",
        pickupLoc: "Zurich Downtown",
        dropLoc: "Zurich Downtown",
        pickupDate: "2026-07-25",
        returnDate: "2026-07-27",
        hasDriver: true,
        insurance: "basic",
        total: 2000,
        status: "pending",
        customerName: "Mohini Patel",
        customerEmail: "mohini@test.com",
        createdAt: "2026-07-17"
      }
    ];
    localStorage.setItem("light_drive_bookings", JSON.stringify(initialBookings));
    return initialBookings;
  }
  return JSON.parse(bookings);
}

function saveDbBookings(bookingsArray) {
  localStorage.setItem("light_drive_bookings", JSON.stringify(bookingsArray));
}

// --- Navigation Header Template ---
function renderHeader() {
  const container = document.getElementById("header-container");
  if (!container) return;

  const currentPath = window.location.pathname;
  const isCarsActive = currentPath.includes("cars.html") || currentPath.includes("details.html");
  const isAboutActive = currentPath.includes("about.html");
  const isContactActive = currentPath.includes("contact.html");
  const isHomeActive = !isCarsActive && !isAboutActive && !isContactActive && (currentPath.endsWith("index.html") || currentPath.endsWith("/"));

  // Check login state
  const session = JSON.parse(localStorage.getItem("light_drive_session") || "null");
  let loginButtonHtml = "";

  if (session) {
    if (session.role === "admin") {
      loginButtonHtml = `<a href="admin.html" class="btn-login active">CONSOLE</a>`;
    } else {
      loginButtonHtml = `<a href="#" onclick="logoutUser()" class="btn-login">LOGOUT (${session.name.split(' ')[0]})</a>`;
    }
  } else {
    loginButtonHtml = `<a href="login.html" class="btn-login">LOGIN</a>`;
  }

  container.innerHTML = `
    <header class="site-header">
      <a href="index.html" class="logo">LIGHT DRIVE</a>
      <ul class="nav-links">
        <li class="${isHomeActive ? 'active' : ''}"><a href="index.html">HOME</a></li>
        <li class="${isCarsActive ? 'active' : ''}"><a href="cars.html">CARS</a></li>
        <li class="${isAboutActive ? 'active' : ''}"><a href="#">ABOUT</a></li>
        <li class="${isContactActive ? 'active' : ''}"><a href="#">CONTACT</a></li>
      </ul>
      <div class="header-actions">
        ${loginButtonHtml}
      </div>
    </header>
  `;
}

// --- Footer Template ---
function renderFooter() {
  const container = document.getElementById("footer-container");
  if (!container) return;

  container.innerHTML = `
    <footer class="site-footer">
      <div class="footer-top">
        <div class="footer-brand">
          <div class="footer-logo">LIGHT DRIVE</div>
          <p>The world's leading luxury car share platform, engineered for enthusiasts who demand excellence.</p>
        </div>
        <div class="footer-links">
          <h4>COMPANY</h4>
          <ul>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#">Fleet Guide</a></li>
          </ul>
        </div>
        <div class="footer-links">
          <h4>EXPERIENCE</h4>
          <ul>
            <li><a href="#">The Journal</a></li>
            <li><a href="#">Membership</a></li>
            <li><a href="#">Support</a></li>
          </ul>
        </div>
        <div class="footer-socials">
          <h4>CONNECT</h4>
          <div class="social-icons">
            <button class="social-icon-btn"><i class="globe-icon">🌐</i></button>
            <button class="social-icon-btn"><i class="paperplane-icon">✈</i></button>
            <button class="social-icon-btn"><i class="share-icon">🔗</i></button>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <div>&copy; 2024 Light Drive. All rights reserved.</div>
        <div class="footer-bottom-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Fleet Guide</a>
        </div>
      </div>
    </footer>
  `;
}

// --- Logout functionality ---
window.logoutUser = function() {
  localStorage.removeItem("light_drive_session");
  window.location.reload();
};

// --- Page Initialization Setup ---
document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  renderFooter();
});
