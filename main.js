/* =====================================================================
   main.js  :  builds the pages using the information from data.js.
   Normally NOT need to edit this file!!!!
   Order: 1 Helpers | 2 Navbar | 3 Footer | 4 Home extras | 5 Share button
          6 Categories | 7 Contact form | 8 Animations | 9 Back-to-top arrow | 10 Poetry read-more
   ===================================================================== */

/* ===================== 1. HELPERS ================== */

const $ = (selector) => document.querySelector(selector);

// File name of the page we are on, e.g. "events.html"
const currentPage = location.pathname.split("/").pop() || "index.html";

/* =================== 2. NAVBAR ===================== */

function buildNavbar() {
  const links = NAV_LINKS.map(([text, file]) => {
    // Literature pages (literature-....html) keep "Alumni" highlighted
    const active = file === currentPage || (file === "alumni.html" && currentPage.startsWith("literature-")) ? "on" : "";
    return `<a href="${file}" class="${active}">${text}</a>`;
  }).join("");

  $("#nav").innerHTML = `
    <nav><div class="wrap">
      <a class="logos" href="index.html">
        <img src="images/logo/uaf.png" alt="UAF">
        <img src="images/logo/saw.png" alt="SAW">
        <img src="images/logo/sto.png" alt="Office of the Senior Tutor">
      </a>
      <a class="brand" href="index.html"><b>SAW UAF</b><small>Society of Agricultural Writers</small></a>
      <div class="links" id="links">${links}</div>
      <a class="btn sm" href="join.html">Become a Member</a>
      <button class="burger" id="burger" aria-label="Menu">☰</button>
    </div></nav>`;

  // Phone menu: open / close
  $("#burger").onclick = () => $("#links").classList.toggle("open");
}

/* ======================= 3. FOOTER ====================== */

// Round social icons (used in the footer)
function socialIcons() {
  return SOCIALS.map(
    (s) =>
      `<a href="${s.link}" title="${s.name}" target="_blank">${icon(s.id)}</a>`,
  ).join("");
}

function buildFooter() {
  const columns = FOOTER_COLUMNS.map(
    (col) => `
    <div>
      <h4>${col.title}</h4>
      <ul>${col.links.map(([text, file]) => `<li><a href="${file}">${text}</a></li>`).join("")}</ul>
    </div>`,
  ).join("");

  $("#foot").innerHTML = `
    <footer><div class="wrap">
      <div class="fgrid">
        <div class="fbrand">
          <div class="flogos">
            <img src="images/logo/uaf.png" alt="UAF">
            <img src="images/logo/saw.png" alt="SAW">
            <img src="images/logo/sto.png" alt="Office of the Senior Tutor">
          </div>
          <h4>Society of Agricultural Writers</h4>
          <p>${FOOTER_INTRO}</p>
          <div class="soc">${socialIcons()}</div>
        </div>
        ${columns}
      </div>
      <div class="copy">© Society of Agricultural Writers · University of Agriculture, Faisalabad</div>
    </div></footer>`;
}

/* ============== 4. HOME PAGE EXTRAS (counters + team photo) ============== */

const STAT_ICONS = [
  '<svg viewBox="0 0 24 24"><path d="M16 11c1.7 0 3-1.3 3-3s-1.3-3-3-3-3 1.3-3 3 1.3 3 3 3zm-8 0c1.7 0 3-1.3 3-3S9.7 5 8 5 5 6.3 5 8s1.3 3 3 3zm0 2c-2.3 0-7 1.2-7 3.5V19h14v-2.5C15 14.2 10.3 13 8 13zm8 0c-.3 0-.6 0-1 .1 1.2.8 2 2 2 3.4V19h6v-2.5c0-2.3-4.7-3.5-7-3.5z"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M12 3 1 9l11 6 9-4.9V17h2V9L12 3zM5 13.2v4L12 21l7-3.8v-4L12 17l-7-3.8z"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.6 2 4.7 4.5 5 .6 1.5 1.9 2.6 3.5 2.9V19H8v2h8v-2h-3v-3.1c1.6-.3 2.9-1.4 3.5-2.9C19 12.7 21 10.6 21 8V7c0-1.1-.9-2-2-2zM5 8V7h2v3.8C5.800 10.400 5 9.300 5 8zm14 0c0 1.300-.8 2.400-2 2.800V7h2v1z"/></svg>'
];

function buildHomeExtras() {
  if ($("#stats")) {
    $("#stats").innerHTML = STATS.map(
      (s, i) => `
      <div class="stat rv" data-count="${s.number}"><span class="sico">${STAT_ICONS[i % STAT_ICONS.length]}</span><b>0</b><p>${s.label}</p></div>`,
    ).join("");
  }

  if ($("#team-photo")) {
    $("#team-photo").innerHTML = TEAM_PHOTO
      ? `<img class="photo" src="${TEAM_PHOTO}" alt="SAW team">`
      : `<div class="ph">[PLACEHOLDER TEAM PICTURE]<br>Set TEAM_PHOTO in data.js</div>`;
  }

  if ($("#founder-photo")) {
    $("#founder-photo").innerHTML = FOUNDER_PHOTO
      ? `<img class="photo" src="${FOUNDER_PHOTO}" alt="Founder">`
      : `<div class="ph">[PLACEHOLDER FOUNDER PICTURE]<br>Set FOUNDER_PHOTO in data.js</div>`;
  }
}

/* ============= 5. SHARE BUTTONS (poetry) + MISSING PICTURES ============== */

// Share button on a poetry card: phone share menu, or WhatsApp on a computer
document.addEventListener("click", (event) => {
  const button = event.target.closest(".share-btn");
  if (!button) return;

  const card = button.closest(".pcard");
  const title = card.querySelector("h3").innerText;
  const poet = card.querySelector("small").innerText;
  const poem = card.querySelector("pre").innerText;
  // Website link: set SITE_URL in data.js (empty = this website's own address is used)
  const siteLink = (typeof SITE_URL === "string" && SITE_URL.trim()) ? SITE_URL.trim() : new URL("./", location.href).href;
  const message = `${title}\n ${poet}\n\n${poem}\n\nSociety of Agricultural Writers - SAW, UAF\n${siteLink}`;

  if (navigator.share) navigator.share({ title: title, text: message });
  else window.open("https://wa.me/?text=" + encodeURIComponent(message));
});

// If a picture file is missing, show images/placeholder.png instead
// Missing picture? People (cabinet / alumni) get the blank person picture,
// events and news get the grey "ADD PICTURE" box.
function usePlaceholder(img) {
  if (img.dataset.failed) return;
  img.dataset.failed = "yes";
  const isPerson = img.src.includes("/alumni/") || img.src.includes("/cabinet/");
  img.src = isPerson ? "images/alumni/blank.png" : "images/placeholder.png";
}
document.addEventListener(
  "error",
  (event) => {
    // pictures that fail later
    if (event.target.tagName === "IMG") usePlaceholder(event.target);
  },
  true,
);
document.querySelectorAll("img").forEach((img) => {
  // pictures that already failed
  if (img.complete && img.naturalWidth === 0) usePlaceholder(img);
});

/* ================= 7. CONTACT / JOIN FORM ================ */

// Big buttons shown on the left side of the form
function socialButtons() {
  return SOCIALS.map(
    (s) => `
    <a class="sbtn" style="--c:${s.color}" href="${s.link}" target="_blank">
      <span class="ib">${icon(s.id)}</span>
      <span><b>${s.name}</b><small>${s.detail}</small></span>
    </a>`,
  ).join("");
}

// Fields that are in BOTH forms
const COMMON_FIELDS = `
  <input name="name" placeholder="Name">
  <input name="regno" placeholder="Registration No. / CNIC">
  <input name="department" placeholder="Department">
  <input name="semester" placeholder="Semester">
  <input name="whatsapp" placeholder="WhatsApp Contact (e.g. 03001234567)">`;

// Contact form (Home page)
const CONTACT_FIELDS = `${COMMON_FIELDS}
  <textarea name="message" rows="4" placeholder="Message"></textarea>`;

// Membership form (Join page): plan + Easypaisa payment screenshot
const JOIN_FIELDS = `${COMMON_FIELDS}
  <p class="pay-note">${PAYMENT_NOTE}</p>
  <select name="plan">
    <option value="">Select membership plan</option>
    <option value="1 Month - 200 PKR">1 Month - 200 PKR</option>
    <option value="1 Year - 500 PKR">1 Year - 500 PKR</option>
  </select>
  <input name="transactionId" placeholder="Easypaisa Transaction ID (optional)">
  <label class="file-box">
    <span id="file-text">Click here to attach your Easypaisa payment screenshot</span>
    <input type="file" name="screenshot" id="screenshot" accept="image/*">
    <img id="file-preview" alt="Screenshot preview">
  </label>
  <textarea name="message" rows="3" placeholder="Message (optional)"></textarea>`;

function buildForm() {
  const slot = $("#form-slot");
  if (!slot) return;

  // The Join page has  data-form="join"  on its form-slot (membership form with payment screenshot)
  const isJoin = slot.dataset.form === "join";
  const fields = isJoin ? JOIN_FIELDS : CONTACT_FIELDS;
  const buttonText = isJoin ? "Submit Membership Request" : "Send Message";

  slot.innerHTML = `
    <div class="cwrap">
      <div class="connect"><h3>Connect with us</h3>${socialButtons()}</div>
      <div class="formcard">
        <form id="f" novalidate data-type="${isJoin ? "membership" : "message"}">
          ${fields}
          <input class="hp" name="website" tabindex="-1" autocomplete="off"> <!-- spam trap: bots fill it -->
          <button class="btn" type="submit" style="justify-content:center">${buttonText}</button>
          <p id="msg"></p>
        </form>
      </div>
    </div>`;

  $("#f").addEventListener("submit", sendForm);
  if (isJoin) $("#screenshot").addEventListener("change", showScreenshotPreview);
}

// Shows the chosen screenshot inside the dashed box
function showScreenshotPreview() {
  const file = $("#screenshot").files[0];
  if (!file) return resetScreenshotBox();

  $("#file-text").textContent = "Selected: " + file.name + " (click to change)";
  $("#file-preview").src = URL.createObjectURL(file);
  $("#file-preview").classList.add("show");
}

function resetScreenshotBox() {
  if (!$("#file-text")) return;
  $("#file-text").textContent = "Click here to attach your Easypaisa payment screenshot";
  $("#file-preview").classList.remove("show");
}

// Makes the screenshot small (max 1600px, JPEG) so it uploads fast. Returns text data.
function compressImage(file) {
  return new Promise((resolve, reject) => {
    const picture = new Image();
    const url = URL.createObjectURL(file);

    picture.onload = () => {
      const scale = Math.min(1, 1600 / Math.max(picture.width, picture.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(picture.width * scale);
      canvas.height = Math.round(picture.height * scale);
      canvas.getContext("2d").drawImage(picture, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.85));
    };
    picture.onerror = () => reject(new Error("This file is not a valid image."));
    picture.src = url;
  });
}

async function sendForm(event) {
  event.preventDefault();
  const form = event.target;
  const isJoin = form.dataset.type === "membership";
  const data = Object.fromEntries(new FormData(form));
  delete data.screenshot; // the picture is added later (as text)

  const button = form.querySelector("button");
  const buttonText = button.textContent;

  // Small helper to show the green / red message under the button
  const say = (text, good) => {
    $("#msg").textContent = text;
    $("#msg").className = good ? "ok" : "err";
  };

  // 1) Check that the needed fields are filled
  const required = ["name", "regno", "department", "semester", "whatsapp"];
  required.push(isJoin ? "plan" : "message");
  if (required.some((field) => !data[field].trim()))
    return say(isJoin ? "Please fill in all fields and choose a plan." : "Please fill in all fields.", false);

  // 2) Check the WhatsApp number
  if (!/^[0-9+\- ]{10,15}$/.test(data.whatsapp))
    return say("Enter a valid WhatsApp number.", false);

  // 3) Join page: the payment screenshot is a must
  const file = isJoin ? $("#screenshot").files[0] : null;
  if (isJoin && !file) return say("Please attach your Easypaisa payment screenshot.", false);
  if (isJoin && !file.type.startsWith("image/"))
    return say("The screenshot must be a picture (JPG or PNG).", false);

  // 4) Spam trap: a real person never fills this hidden box
  if (data.website) return say("Thank you! Your message was sent successfully.", true);

  // 5) Backend must be connected
  if (SCRIPT_URL.startsWith("PASTE"))
    return say("Backend not connected yet (see Code.gs).", false);

  // 6) Send to Google Sheet (and the screenshot to Google Drive)
  button.disabled = true;
  button.textContent = "Sending...";
  try {
    data.type = form.dataset.type;
    if (file) data.screenshot = await compressImage(file);

    await fetch(SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(data),
    });

    form.reset();
    resetScreenshotBox();
    say(
      isJoin
        ? "Thank you! Your membership request was received. We will contact you on WhatsApp."
        : "Thank you! Your message was sent successfully.",
      true,
    );
  } catch (error) {
    say("Something went wrong. Please try again.", false);
  }
  button.disabled = false;
  button.textContent = buttonText;
}

/* =============== 8. ANIMATIONS (fade-in on scroll + counting numbers) =============== */

function countUp(card) {
  const target = Number(card.dataset.count);
  const numberTag = card.querySelector("b");
  let value = 0;

  const timer = setInterval(() => {
    value += Math.ceil(target / 60);
    if (value >= target) {
      value = target;
      clearInterval(timer);
    }
    numberTag.textContent = value + "+";
  }, 25);
}

function startAnimations() {
  const watcher = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        watcher.unobserve(entry.target);
        entry.target.classList.add("show");
        if (entry.target.dataset.count) countUp(entry.target);
      });
    },
    { threshold: 0.15 },
  );

  document
    .querySelectorAll(".rv, [data-count]")
    .forEach((item) => watcher.observe(item));
}

/* ============ 9. BACK-TO-TOP ARROW (bottom right, all pages) ============ */

function buildBackToTop() {
  // Create the arrow button and put it on the page
  document.body.insertAdjacentHTML("beforeend",
    `<button id="to-top" aria-label="Back to top" title="Back to top">
       <svg viewBox="0 0 24 24"><path d="M12 5l-7 7 1.4 1.4L11 8.8V20h2V8.8l4.6 4.6L19 12z"/></svg>
     </button>`);

  const button = $("#to-top");

  // Show the arrow only after the visitor has scrolled down a little
  window.addEventListener("scroll", () => {
    button.classList.toggle("show", window.scrollY > 400);
  });

  // Click: smoothly go back to the top
  button.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}


/* ============ 10. POETRY "READ MORE" (long poems fold automatically) ============ */

function buildReadMore() {
  document.querySelectorAll(".pcard pre").forEach((poem) => {
    poem.classList.add("clamp");

    // Short poem: no button needed
    if (poem.scrollHeight <= poem.clientHeight + 4) {
      poem.classList.remove("clamp");
      return;
    }

    const button = document.createElement("button");
    button.className = "more-btn";
    button.lang = "ur";
    button.textContent = "مزید پڑھیں";
    poem.after(button);

    button.addEventListener("click", () => {
      const open = poem.closest(".pcard").classList.toggle("open");
      button.textContent = open ? "کم کریں" : "مزید پڑھیں";
    });
  });

  // Coming from "View Poetry": scroll to that poem again after folding
  if (location.hash && $(location.hash)) $(location.hash).scrollIntoView();
}


/* ==================== RUN EVERYTHING ===================== */

buildNavbar();
buildFooter();
buildHomeExtras();
buildForm();
startAnimations();
buildBackToTop();

// Fold long poems after the Urdu font is loaded (so heights are correct)
document.fonts.ready.then(buildReadMore);



/* ===== Urdu pages: keep number ranges like 1987-89 readable (left to right inside Urdu text) ===== */
function fixNumberRanges() {
  document.querySelectorAll('[lang="ur"]').forEach((root) => {
    if (root.tagName === "PRE") return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((n) => {
      if (!n.parentNode || n.parentNode.closest("pre, script, style, bdi")) return;
      if (!/\d+[-–]\d+/.test(n.nodeValue)) return;
      const span = document.createElement("span");
      span.innerHTML = n.nodeValue
        .replace(/&/g, "&amp;").replace(/</g, "&lt;")
        .replace(/(\d+(?:[-–]\d+)+)/g, '<bdi dir="ltr">$1</bdi>');
      n.replaceWith(...span.childNodes);
    });
  });
}
fixNumberRanges();


/* ===== Alumni photos: just put a picture named like the card (e.g. images/alumni/waqar-abbas.jpg) and it shows up ===== */
function autoPhotos() {
  document.querySelectorAll("img[data-photo]").forEach((img) => {
    const base = img.getAttribute("data-photo");
    const exts = ["jpeg", "jpg", "png", "webp", "JPG", "JPEG", "PNG"];
    const tryNext = (i) => {
      if (i >= exts.length) return;
      const probe = new Image();
      probe.onload = () => { img.src = base + "." + exts[i]; };
      probe.onerror = () => tryNext(i + 1);
      probe.src = base + "." + exts[i];
    };
    tryNext(0);
  });
}
autoPhotos();
