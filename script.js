// ---- Settings: change these to suit your market ----
const CURRENCY = "INR";           // e.g. "USD", "GBP", "EUR"
const LOCALE = "en-IN";           // e.g. "en-US", "en-GB"
const CONTACT_EMAIL = "hello@example.com"; // enquiries open in the visitor's email app

// ---- Your properties: edit, add or remove entries ----
const properties = [
  { id: 1, title: "Sunlit 2BHK near the park", area: "Riverside", mode: "sale", type: "Apartment", price: 6500000, beds: 2, baths: 2, sqft: 1050, color: "#14715d" },
  { id: 2, title: "Family house with garden", area: "Lakeview", mode: "sale", type: "House", price: 14500000, beds: 4, baths: 3, sqft: 2400, color: "#2c5aa0" },
  { id: 3, title: "Modern studio, walk to metro", area: "Midtown", mode: "rent", type: "Apartment", price: 18000, beds: 1, baths: 1, sqft: 480, color: "#7a4fa0" },
  { id: 4, title: "Gated villa with pool", area: "Hillcrest", mode: "sale", type: "Villa", price: 32000000, beds: 5, baths: 5, sqft: 4200, color: "#a05a2c" },
  { id: 5, title: "3BHK apartment, city view", area: "Midtown", mode: "rent", type: "Apartment", price: 35000, beds: 3, baths: 2, sqft: 1500, color: "#2c8aa0" },
  { id: 6, title: "Cozy 3-bed home near school", area: "Riverside", mode: "rent", type: "House", price: 28000, beds: 3, baths: 2, sqft: 1600, color: "#5a7a2c" }
];

const $ = (id) => document.getElementById(id);
const money = (n) => new Intl.NumberFormat(LOCALE, { style: "currency", currency: CURRENCY, maximumFractionDigits: 0 }).format(n);

// Simple house illustration so no photos are needed. Replace with <img> when you have photos.
const houseSvg = (c) => `
<svg viewBox="0 0 320 200" role="img" aria-hidden="true">
  <rect width="320" height="200" fill="${c}" opacity="0.18"/>
  <rect y="150" width="320" height="50" fill="${c}" opacity="0.35"/>
  <rect x="90" y="80" width="140" height="75" fill="${c}"/>
  <polygon points="75,82 160,28 245,82" fill="${c}" opacity="0.75"/>
  <rect x="146" y="112" width="28" height="43" fill="#fff" opacity="0.85"/>
  <rect x="104" y="100" width="26" height="22" fill="#fff" opacity="0.7"/>
  <rect x="190" y="100" width="26" height="22" fill="#fff" opacity="0.7"/>
</svg>`;

function card(p) {
  const suffix = p.mode === "rent" ? " <small>/ month</small>" : "";
  return `
  <article class="card">
    <div class="thumb">${houseSvg(p.color)}<span class="tag">${p.mode === "rent" ? "For rent" : "For sale"}</span></div>
    <div class="card-body">
      <p class="price">${money(p.price)}${suffix}</p>
      <h3>${p.title}</h3>
      <p class="place">${p.type} in ${p.area}</p>
      <ul class="facts">
        <li>${p.beds} bed</li><li>${p.baths} bath</li><li>${p.sqft} sq ft</li>
      </ul>
      <button class="button" data-enquire="${p.id}">Enquire about this</button>
    </div>
  </article>`;
}

function render() {
  const q = $("q").value.trim().toLowerCase();
  const mode = $("mode").value;
  const type = $("type").value;
  const beds = Number($("beds").value);

  const list = properties.filter((p) =>
    (!q || (p.area + " " + p.title).toLowerCase().includes(q)) &&
    (!mode || p.mode === mode) &&
    (!type || p.type === type) &&
    p.beds >= beds
  );

  $("grid").innerHTML = list.map(card).join("");
  $("count").textContent = list.length === 1 ? "1 property found" : `${list.length} properties found`;
  $("empty").hidden = list.length > 0;
}

["q", "mode", "type", "beds"].forEach((id) => $(id).addEventListener("input", render));
$("reset").addEventListener("click", () => { $("search").reset(); render(); });

// "Enquire" buttons fill in the contact form and scroll to it
$("grid").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-enquire]");
  if (!btn) return;
  const p = properties.find((x) => x.id === Number(btn.dataset.enquire));
  $("message").value = `Hello, I'm interested in "${p.title}" in ${p.area} (${money(p.price)}). Please share more details.`;
  $("contact").scrollIntoView({ behavior: "smooth" });
  $("name").focus({ preventScroll: true });
});

// Contact form: opens the visitor's email app with the message filled in.
// (GitHub Pages has no server. For a real form backend, use a free service such as Formspree.)
$("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const body = `${$("message").value}\n\nName: ${$("name").value}\nEmail: ${$("email").value}\nPhone: ${$("phone").value}`;
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Property enquiry")}&body=${encodeURIComponent(body)}`;
  $("form-note").textContent = "Your email app should open with the message ready to send.";
});

$("year").textContent = new Date().getFullYear();
render();
