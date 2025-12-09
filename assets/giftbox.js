function giftbox() {
  // console.log("GIFTBOX STARTED");

  const previewSection = document.getElementById("preview-section");
  const previewTitle = document.getElementById("preview-title");
  const stepsPreview = document.getElementById("steps-preview");

  const titleInput = document.getElementById("titleInput");
  const headerColorPicker = document.getElementById("headerColorPicker");
  const headerFontSize = document.getElementById("headerFontSize");
  const bgColorPicker = document.getElementById("bgColorPicker");

  const copyCodeBtn = document.getElementById("copyCodeBtn");

  // FIXED — 3 CARDS ONLY
  let stepsData = [
    {
      badge: "FREE ₹49",
      title: "FREE E-BOOK",
      image: "https://cdn.shopify.com/s/files/1/0774/7816/6842/files/input_kopyasi_32.png?v=1764764783",
      bg: "#fce1ec"
    },
    {
      badge: "FREE ₹6",
      title: "FREE SHIPPING",
      image: "https://cdn.shopify.com/s/files/1/0774/7816/6842/files/input_kopyasi_31.png?v=1764764662",
      bg: "#fce1ec"
    },
    {
      badge: "FREE ₹49",
      title: "LASH CURLER",
      image: "https://cdn.shopify.com/s/files/1/0774/7816/6842/files/input_kopyasi_33.png?v=1764764662",
      bg: "#fce1ec"
    }
  ];

  // ------------------------------------------
  // UPDATE PREVIEW
  // ------------------------------------------
  function updatePreview() {
    previewTitle.textContent = titleInput.value;
    previewSection.style.backgroundColor = bgColorPicker.value;
    previewTitle.style.color = headerColorPicker.value;
    previewTitle.style.fontSize = headerFontSize.value;

    document.querySelectorAll(".free-gift-card").forEach((card, index) => {
      const step = stepsData[index];

      card.style.background = step.bg;
      card.querySelector(".gift-badge").textContent = step.badge;
      card.querySelector("img").src = step.image;
      card.querySelector("h3").textContent = step.title;
    });
  }

  // ------------------------------------------
  // CONNECT EXISTING HTML INPUTS TO JS DATA
  // ------------------------------------------
  document.querySelectorAll(".step-input-block").forEach(block => {
    const i = parseInt(block.dataset.index, 10);

    block.querySelector(".step-badge-input").value = stepsData[i].badge;
    block.querySelector(".step-title-input").value = stepsData[i].title;
    block.querySelector(".step-image-input").value = stepsData[i].image;
    block.querySelector(".step-bg-input").value = stepsData[i].bg;

    block.querySelector(".step-badge-input").addEventListener("input", e => {
      stepsData[i].badge = e.target.value;
      updatePreview();
    });

    block.querySelector(".step-title-input").addEventListener("input", e => {
      stepsData[i].title = e.target.value;
      updatePreview();
    });

    block.querySelector(".step-image-input").addEventListener("input", e => {
      stepsData[i].image = e.target.value;
      updatePreview();
    });

    block.querySelector(".step-bg-input").addEventListener("input", e => {
      stepsData[i].bg = e.target.value;
      updatePreview();
    });
  });

  // ------------------------------------------
  // COPY SHOPIFY LIQUID CODE
  // ------------------------------------------
  function generateLiquid() {
    const stepsHTML = stepsData.map(step => `
      <div class="free-gift-card" style="background:${step.bg}">
        <span class="gift-badge">${step.badge}</span>
        <img src="${step.image}">
        <h3>${step.title}</h3>
      </div>
    `).join("");

    return `
<div class="free-gift-section" style="background:${bgColorPicker.value}; text-align:center; max-width: 800px; padding: 20px 10px;">
  <h2 style="color:${headerColorPicker.value}; font-size:${headerFontSize.value};">${titleInput.value}</h2>

  <div class="free-gift-grid">
    ${stepsHTML}
  </div>
</div>
<style>
.free-gift-section h2 {
font-size: 14px;
font-weight: 700;
text-transform: uppercase;
letter-spacing: 0.5px;
color: #333;
margin-bottom: 0px;
}

.free-gift-grid {
display: flex;
gap: 8px;
margin-top: 20px;
justify-content: center;
}

.free-gift-card {
width: 200px;
background: #fff;
padding: 12px;
border: 2px dashed #000;
border-radius: 12px;
text-align: center;
position: relative;
}

.free-gift-card img {
width: 65px;
height: 65px;
margin: 10px auto;
display: block;
}

.gift-badge {
display: inline-block;
background: #ff6fa3;
color: #fff;
font-size: 10px;
font-weight: 700;
padding: 3px;
border-radius: 4px;
width: 80px;
position: absolute;
top: -12px;
left: 50%;
transform: translateX(-50%);
}

.free-gift-card h3 {
font-size: 10px;
font-weight: 700;
margin-top: 10px;
text-transform: uppercase;
}
</style>
`;
  }

  // ------------------------------------------
  // COPY CODE BUTTON
  // ------------------------------------------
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

  // ------------------------------------------
  // HEADER INPUT UPDATES
  // ------------------------------------------
  [titleInput, headerColorPicker, headerFontSize, bgColorPicker]
    .forEach(input => input.addEventListener("input", updatePreview));

  // Initialize
  updatePreview();
}

giftbox();
