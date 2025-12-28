let DATA = [];

/* =====================
   CURSOR (UNCHANGED)
===================== */
const cursor = document.querySelector(".cursor");
let mx = 0, my = 0, cx = 0, cy = 0;

document.addEventListener("mousemove", e => {
  mx = e.clientX;
  my = e.clientY;
});

(function animateCursor() {
  cx += ((mx - cx) * 0.2) - 1.3;
  cy += ((my - cy) * 0.2) - 1.3;
  cursor.style.left = cx + "px";
  cursor.style.top = cy + "px";
  requestAnimationFrame(animateCursor);
})();

/* =====================
   THEME SWITCH
===================== */
const themes = ["dark", "blue", "green", "orange"];
document.querySelectorAll(".themes span").forEach((t, i) => {
  t.onclick = () => document.body.setAttribute("data-theme", themes[i]);
});

/* =====================
   VIEW SWITCHING
===================== */
document.querySelectorAll("nav button").forEach(btn => {
  btn.onclick = () => {
    // views
    document.querySelectorAll(".view").forEach(v =>
      v.classList.remove("active")
    );
    document.getElementById(btn.dataset.view).classList.add("active");

    // nav underline
    document.querySelectorAll("nav button").forEach(b =>
      b.classList.remove("active")
    );
    btn.classList.add("active");
  };
});


/* =====================
   LOAD DATA
===================== */
fetch("data.json")
  .then(r => r.json())
  .then(d => {
    DATA = d;
    loadStates();
    listStates();
  });

/* =====================
   SEARCH BY AREA
===================== */
const stateSelect = document.getElementById("stateSelect");
const districtSelect = document.getElementById("districtSelect");
const officeSelect = document.getElementById("officeSelect");

function loadStates() {
  stateSelect.innerHTML += [...new Set(DATA.map(x => x.state))]
    .sort()
    .map(s => `<option>${s}</option>`)
    .join("");
}

stateSelect.onchange = () => {
  districtSelect.innerHTML = "<option>District</option>";
  officeSelect.innerHTML = "<option>Post Office</option>";
  districtSelect.innerHTML += [...new Set(
    DATA.filter(x => x.state === stateSelect.value)
        .map(x => x.district)
  )].sort().map(d => `<option>${d}</option>`).join("");
};

districtSelect.onchange = () => {
  officeSelect.innerHTML = "<option>Post Office</option>";
  officeSelect.innerHTML += [...new Set(
    DATA.filter(x =>
      x.state === stateSelect.value &&
      x.district === districtSelect.value
    ).map(x => x.officeName)
  )].sort().map(o => `<option>${o}</option>`).join("");
};

officeSelect.onchange = () => {
  const d = DATA.find(x =>
    x.state === stateSelect.value &&
    x.district === districtSelect.value &&
    x.officeName === officeSelect.value
  );
  document.getElementById("areaResult").innerHTML = format(d);
};

/* =====================
   PINCODE SEARCH
===================== */
pinInput.oninput = () => {
  if (pinInput.value.length !== 6) return;
  const r = DATA.find(x => x.pincode === pinInput.value);
  pinResult.innerHTML = r ? format(r) : "Invalid pincode";
};

/* =====================
   OFFICE NAME SEARCH
===================== */
officeInput.oninput = () => {
  const q = officeInput.value.toLowerCase();
  if (q.length < 3) return;
  officeResult.innerHTML = DATA
    .filter(x => x.officeName.toLowerCase().includes(q))
    .slice(0, 10)
    .map(format)
    .join("");
};

/* =====================
   LIST STATES
===================== */
function listStates() {
  stateList.innerHTML = [...new Set(DATA.map(x => x.state))]
    .sort()
    .map(s => `<span onclick="jumpState('${s}')">${s}</span>`)
    .join("");
}

window.jumpState = (s) => {
  document.querySelector('[data-view="area"]').click();
  stateSelect.value = s;
  stateSelect.dispatchEvent(new Event("change"));
};

/* =====================
   FORMAT RESULT (FIXED)
===================== */
function format(d) {
  if (!d) return "";

  return `
    <strong>Office Name:</strong> ${d.officeName}<br><br>

    <strong>Circle Name:</strong> ${d.circle}<br>
    <strong>Region Name:</strong> ${d.region}<br>
    <strong>Division Name:</strong> ${d.division}<br><br>

    <strong>Pincode:</strong> ${d.pincode}<br>
    <strong>Office Type:</strong> ${d.officeType}<br>
    <strong>Delivery Status:</strong> ${d.delivery}<br><br>

    <strong>District:</strong> ${d.district}<br>
    <strong>State:</strong> ${d.state}<br><br>

    <strong>Latitude:</strong> ${d.latitude ?? "N/A"}<br>
    <strong>Longitude:</strong> ${d.longitude ?? "N/A"}
  `;
}
