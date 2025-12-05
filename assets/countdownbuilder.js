function countdownbuilder() {
console.log("run coountdown")
  // Elements
  const previewSection = document.getElementById("countdown-preview-section");
  const countdownBoxesWrap = document.getElementById("countdown-boxes");
  const countdownTitleWrap = document.getElementById("countdown-title-wrap");

  const titleInput = document.getElementById("countdownTitleInput");
  const titleColor = document.getElementById("countdownTitleColor");
  const titleSize = document.getElementById("countdownTitleSize");
  const bgColor = document.getElementById("countdownBgColor");

  const boxBg = document.getElementById("countdownBoxBg");
  const boxBorder = document.getElementById("countdownBoxBorder");
  const boxText = document.getElementById("countdownBoxText");

  const dateInput = document.getElementById("countdownDate");
  const timeInput = document.getElementById("countdownTime");

  const startBtn = document.getElementById("countdownStartPreview");
  const stopBtn = document.getElementById("countdownStopPreview");
  const copyBtn = document.getElementById("countdownCopyBtn");

  let previewInterval = null;

  // Create the 4 boxes (days/hours/minutes/seconds) in preview
  function createPreviewBoxes() {
    countdownBoxesWrap.innerHTML = ""; // reset
    const labels = ["DAYS", "HOURS", "MINUTES", "SECONDS"];

    labels.forEach((lbl) => {
      const box = document.createElement("div");
      box.className = "cd-box";
      box.style.minWidth = "64px";
      box.style.padding = "6px";
      box.style.borderRadius = "6px";
      box.style.border = `2px solid ${boxBorder.value}`;
      box.style.background = boxBg.value;
      box.style.textAlign = "center";
      box.style.display = "flex";
      box.style.flexDirection = "column";
      box.style.alignItems = "center";
      box.style.justifyContent = "center";
      box.style.fontFamily = "inherit";

      const number = document.createElement("div");
      number.className = "cd-number";
      number.style.fontWeight = "700";
      number.style.fontSize = "16px";
      number.style.color = boxText.value;
      number.textContent = "00";

      const label = document.createElement("div");
      label.className = "cd-label";
      label.style.fontSize = "10px";
      label.style.marginTop = "6px";
      label.style.color = boxText.value;
      label.textContent = lbl;

      box.appendChild(number);
      box.appendChild(label);
      countdownBoxesWrap.appendChild(box);
    });
  }

  // Update title render on preview
  function updateTitlePreview() {
    countdownTitleWrap.innerHTML = ""; // could hold extra markup if needed
    const span = document.createElement("div");
    span.style.fontWeight = "700";
    span.style.color = titleColor.value;
    span.style.fontSize = titleSize.value;
    span.textContent = titleInput.value;
    countdownTitleWrap.appendChild(span);
  }

  // Update visual styling of section & boxes
  function updateStylingPreview() {
    previewSection.style.backgroundColor = bgColor.value;
    // Update each box style values
    document.querySelectorAll("#countdown-boxes .cd-box").forEach(box => {
      box.style.background = boxBg.value;
      box.style.border = `2px solid ${boxBorder.value}`;
      box.querySelectorAll(".cd-number, .cd-label").forEach(el => el.style.color = boxText.value);
    });
  }

  function computeTargetTimestamp() {
    const d = dateInput.value; // YYYY-MM-DD
    const t = timeInput.value || "00:00"; // HH:MM
    if (!d) return null;
    // Compose as local time (assumes user picks local date/time)
    const iso = d + "T" + t + ":00";
    const target = new Date(iso);
    if (isNaN(target.getTime())) return null;
    return target.getTime();
  }

  function formatNumber(n) {
    return String(n).padStart(2, "0");
  }

  function startPreviewTimer() {
    const targetTs = computeTargetTimestamp();
    if (!targetTs) {
      alert("Please choose a valid target date.");
      return;
    }
    stopPreviewTimer(); // clear existing
    previewInterval = setInterval(() => {
      const now = Date.now();
      let diff = Math.max(0, targetTs - now);

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      diff -= days * (1000 * 60 * 60 * 24);
      const hours = Math.floor(diff / (1000 * 60 * 60));
      diff -= hours * (1000 * 60 * 60);
      const minutes = Math.floor(diff / (1000 * 60));
      diff -= minutes * (1000 * 60);
      const seconds = Math.floor(diff / 1000);

      const nums = [formatNumber(days), formatNumber(hours), formatNumber(minutes), formatNumber(seconds)];
      document.querySelectorAll("#countdown-boxes .cd-number").forEach((el, idx) => el.textContent = nums[idx]);

      // If reached zero, stop
      if (targetTs - now <= 0) {
        stopPreviewTimer();
      }
    }, 250); // update frequently
  }

  function stopPreviewTimer() {
    if (previewInterval) {
      clearInterval(previewInterval);
      previewInterval = null;
    }
  }

  // Prepare initial UI
  createPreviewBoxes();
  updateTitlePreview();
  updateStylingPreview();

  // Wire input events
  [titleInput, titleColor, titleSize].forEach(el => el.addEventListener("input", updateTitlePreview));
  [bgColor, boxBg, boxBorder, boxText].forEach(el => el.addEventListener("input", updateStylingPreview));

  startBtn.addEventListener("click", () => {
    updateStylingPreview();
    startPreviewTimer();
  });
  stopBtn.addEventListener("click", stopPreviewTimer);

  // Copy code generator: builds a self-contained HTML+CSS+JS snippet
  function generateCountdownSnippet() {
    // Read current values
    const title = titleInput.value.replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const titleClr = titleColor.value;
    const titleFs = titleSize.value;
    const secBg = bgColor.value;
    const boxBgVal = boxBg.value;
    const boxBorderVal = boxBorder.value;
    const boxTextVal = boxText.value;

    const dateVal = dateInput.value;
    const timeVal = timeInput.value || "00:00";
    const targetIso = (dateVal ? (dateVal + "T" + timeVal + ":00") : "");

    // HTML (structure)
    const html = `
<div class="countdown-wrapper" style="background:${secBg};padding:12px;border-radius:8px;max-width:900px;margin:0 auto;text-align:center;">
  <div class="countdown-inner" style="display:inline-flex;align-items:center;justify-content: center; flex-wrap: wrap;gap:12px;">
    <div class="countdown-title" style="font-weight:700;color:${titleClr};font-size:${titleFs};">${title}</div>

    <div class="countdown-boxes" style="display:flex;gap:8px;">
      <div class="cd-box" style="min-width:64px;padding:6px;border-radius:6px;border:2px solid ${boxBorderVal};background:${boxBgVal};text-align:center;">
        <div class="cd-number" style="font-weight:700;font-size:16px;color:${boxTextVal}">00</div>
        <div class="cd-label" style="font-size:12px;font-weight:500;color:${boxTextVal}">DAYS</div>
      </div>
      <div class="cd-box" style="min-width:64px;padding:6px;border-radius:6px;border:2px solid ${boxBorderVal};background:${boxBgVal};text-align:center;">
        <div class="cd-number" style="font-weight:700;font-size:16px;color:${boxTextVal}">00</div>
        <div class="cd-label" style="font-size:12px;font-weight:500;;color:${boxTextVal}">HOURS</div>
      </div>
      <div class="cd-box" style="min-width:64px;padding:6px;border-radius:6px;border:2px solid ${boxBorderVal};background:${boxBgVal};text-align:center;">
        <div class="cd-number" style="font-weight:700;font-size:16px;color:${boxTextVal}">00</div>
        <div class="cd-label" style="font-size:12px;font-weight:500;;color:${boxTextVal}">MINUTES</div>
      </div>
      <div class="cd-box" style="min-width:64px;padding:6px;border-radius:6px;border:2px solid ${boxBorderVal};background:${boxBgVal};text-align:center;">
        <div class="cd-number" style="font-weight:700;font-size:16px;color:${boxTextVal}">00</div>
        <div class="cd-label" style="font-size:12px;font-weight:500;;color:${boxTextVal}">SECONDS</div>
      </div>
    </div>
  </div>
</div>
`;

    // JS (countdown logic) - self-contained, using target ISO string in local time
    const js = `
<script>
(function(){
  try {
    var targetIso = "${targetIso}";
    if (!targetIso) return;
    var target = new Date(targetIso).getTime();
    if (isNaN(target)) return;
    function pad(n){ return String(n).padStart(2,'0'); }
    function update(){
      var now = Date.now();
      var diff = Math.max(0, target - now);
      var days = Math.floor(diff / (1000*60*60*24));
      diff -= days * (1000*60*60*24);
      var hours = Math.floor(diff / (1000*60*60));
      diff -= hours * (1000*60*60);
      var minutes = Math.floor(diff / (1000*60));
      diff -= minutes * (1000*60);
      var seconds = Math.floor(diff / 1000);

      var nums = [pad(days), pad(hours), pad(minutes), pad(seconds)];
      var els = document.querySelectorAll('.countdown-wrapper .cd-number');
      els.forEach(function(el,i){ if (nums[i] !== undefined) el.textContent = nums[i]; });
      if (target - Date.now() <= 0) clearInterval(timer);
    }
    update();
    var timer = setInterval(update, 1000);
  } catch(e) { console.error(e); }
})();
</script>
`;

    // We will return a combined snippet (HTML + JS). CSS is inline to avoid external stylesheet.
    return html + "\n" + js;
  }

  copyBtn.addEventListener("click", () => {
    const snippet = generateCountdownSnippet();
    navigator.clipboard.writeText(snippet).then(() => {
      const original = "Copy Code";
      copyBtn.textContent = "Copied! ✔";
      copyBtn.style.background = "#4CAF50";
      copyBtn.style.color = "#fff";
      setTimeout(() => {
        copyBtn.textContent = original;
        copyBtn.style.background = "";
        copyBtn.style.color = "";
      }, 1800);
    }).catch(err => {
      alert("Copy failed. You can still manually select and copy the generated code.");
      console.error(err);
    });
  });

  // Clean-up on destroy (if needed)
  window.addEventListener("beforeunload", () => stopPreviewTimer());

  
  
  // setDefaultCountdown();
  // startPreviewTimer();   

}

countdownbuilder();