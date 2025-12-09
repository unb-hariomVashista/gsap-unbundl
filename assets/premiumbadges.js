function premiumbadges() {
  const previewSection = document.getElementById("preview-section");
  const stepsPreview = document.getElementById("steps-preview");

  const headerColorPicker = document.getElementById("headerColorPicker");
  const headerFontSize = document.getElementById("headerFontSize");
  const bgColorPicker = document.getElementById("bgColorPicker");
  const copyCodeBtn = document.getElementById("copyCodeBtn");

  // Default badge data
  let stepsData = [
    {
      image: "https://cdn.shopify.com/s/files/1/0569/9570/9022/files/plane.svg?v=1765174513",
      text: "Fast Shipping",
      bg: "#ececec",
    },
    {
      image: "https://cdn.shopify.com/s/files/1/0569/9570/9022/files/support.svg?v=1765174513",
      text: "24/7 Support",
      bg: "#ececec",
    },
    {
      image: "https://cdn.shopify.com/s/files/1/0569/9570/9022/files/return.svg?v=1765174513",
      text: "30 Days Return",
      bg: "#ececec",
    },
  ];

  /* -------------------------
      UPDATE LIVE PREVIEW
  ------------------------- */
  function updatePreview() {
    previewSection.style.backgroundColor = bgColorPicker.value;

    document.querySelectorAll(".badge-card").forEach((card, index) => {
      const step = stepsData[index];

      // Set background
      card.style.background = step.bg;

      // Set image
      const img = card.querySelector(".badge-icon");
      img.src = step.image;

      // Set text
      const title = card.querySelector(".badge-text");
      title.textContent = step.text;

      // Global styling
      title.style.color = headerColorPicker.value;
      title.style.fontSize = headerFontSize.value;

      img.style.width = headerFontSize.value;
      img.style.height = headerFontSize.value;
    });
  }

  /* ----------------------------------
      INPUT FIELDS → UPDATE PREVIEW
  ---------------------------------- */
  document.querySelectorAll(".step-input-block").forEach((block) => {
    const i = block.dataset.index;

    // Fill default input values
    block.querySelector(".step-image-input").value = stepsData[i].image;
    block.querySelector(".step-title-input").value = stepsData[i].text;
    block.querySelector(".step-bg-input").value = stepsData[i].bg;

    // Image URL update
    block.querySelector(".step-image-input").addEventListener("input", (e) => {
      stepsData[i].image = e.target.value;
      updatePreview();
    });

    // Title update
    block.querySelector(".step-title-input").addEventListener("input", (e) => {
      stepsData[i].text = e.target.value;
      updatePreview();
    });

    // Background update
    block.querySelector(".step-bg-input").addEventListener("input", (e) => {
      stepsData[i].bg = e.target.value;
      updatePreview();
    });
  });

  /* -----------------------------
      GLOBAL STYLE CHANGES
  ------------------------------ */
  headerColorPicker.addEventListener("input", updatePreview);
  headerFontSize.addEventListener("change", updatePreview);
  bgColorPicker.addEventListener("input", updatePreview);

  /* -----------------------------
      GENERATE LIQUID CODE
  ------------------------------ */
  function generateLiquid() {
    const itemsHTML = stepsData
      .map(
        (step) => `
<div class="badge-card" style="background:${step.bg}; padding:4px 8px; border-radius:20px; display:flex; align-items:center; gap:8px;">
  <img src="${step.image}" style="width:${headerFontSize.value}; height:${headerFontSize.value};" />
  <span style="color:${headerColorPicker.value}; font-size:${headerFontSize.value}; font-weight:700;">${step.text}</span>
</div>`
      )
      .join("");

    return `
<div class="premium-badges" style="background:${bgColorPicker.value}; padding:8px; display:flex; gap:8px; flex-wrap: wrap; border-radius: 4px">
  ${itemsHTML}
</div>`;
  }

  /* -----------------------------
      COPY CODE BUTTON
  ------------------------------ */
  copyCodeBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(generateLiquid());
    const originalText = "Copy Code";
    copyCodeBtn.textContent = "Copied! ✔";
    copyCodeBtn.style.background = "#4CAF50";
    copyCodeBtn.style.color = "#fff";
    copyCodeBtn.style.transform = "scale(1.05)";
    copyCodeBtn.style.transition = "0.3s";

    setTimeout(() => {
      copyCodeBtn.textContent = originalText;
      copyCodeBtn.style.background = "";
      copyCodeBtn.style.color = "";
      copyCodeBtn.style.transform = "scale(1)";
    }, 2000);
  });

  updatePreview();
}

premiumbadges();
