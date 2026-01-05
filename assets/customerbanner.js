function customerbanner() {
  const FONT_SIZES_CUSTOMER = {
    small: "16px",
    medium: "18px",
    large: "22px",
  };

  function handleBackgroundToggle() {
    const type = document.getElementById("backgroundTypeSelect").value;
    document.getElementById("solidColorGroup").style.display =
      type === "solid" ? "block" : "none";
    document.getElementById("gradientGroup").style.display =
      type === "gradient" ? "block" : "none";
    updateCustomerBannerPreview(); 
  }

  function updateCustomerBannerPreview() {
    const badgeTextSpan = document.getElementById("badgeText");
    const badgeContainer = document.getElementById("customerBanner");
    
    // 1. Update Text Content
    badgeTextSpan.textContent = document.getElementById("badgeTextInput").value;

    // 2. Update Image
    document.getElementById("customerImage").src = document.getElementById("imageUrlInput").value;

    // 3. Get Style Values
    const textColor = document.getElementById("textColorPicker").value;
    const selectedSize = document.getElementById("fontSizeSelect").value;
    const fontSizePx = FONT_SIZES_CUSTOMER[selectedSize] || FONT_SIZES_CUSTOMER["medium"];

    // 4. Background Logic
    const backgroundType = document.getElementById("backgroundTypeSelect").value;
    let backgroundStyle;

    if (backgroundType === "solid") {
      backgroundStyle = document.getElementById("solidBgPicker").value;
    } else {
      const startColor = document.getElementById("gradientStartPicker").value;
      const endColor = document.getElementById("gradientEndPicker").value;
      const direction = document.getElementById("gradientDirectionSelect").value;
      backgroundStyle = `linear-gradient(${direction}, ${startColor}, ${endColor})`;
    }

    // 5. Apply Styles to Preview
    badgeContainer.style.background = backgroundStyle;
    badgeTextSpan.style.color = textColor;       // Directly target span color
    badgeTextSpan.style.fontSize = fontSizePx;   // Directly target span size
  }

  // --- ATTACH LISTENERS ---
  document.querySelectorAll("input, select").forEach((el) => {
    el.addEventListener("input", updateCustomerBannerPreview);
  });

  document.getElementById("backgroundTypeSelect").addEventListener("change", handleBackgroundToggle);

  // --- COPY BUTTON Logic ---
  const copyCodeBtn = document.getElementById("copyCustomerCode");
  copyCodeBtn.addEventListener("click", () => {
    const textColor = document.getElementById("textColorPicker").value;
    const selectedSize = document.getElementById("fontSizeSelect").value;
    const fontSizePx = FONT_SIZES_CUSTOMER[selectedSize] || FONT_SIZES_CUSTOMER["medium"];
    const badgeText = document.getElementById("badgeTextInput").value;
    const imageUrl = document.getElementById("imageUrlInput").value;

    const backgroundType = document.getElementById("backgroundTypeSelect").value;
    let backgroundCSS = backgroundType === "solid" 
      ? `background: ${document.getElementById("solidBgPicker").value};` 
      : `background-image: linear-gradient(${document.getElementById("gradientDirectionSelect").value}, ${document.getElementById("gradientStartPicker").value}, ${document.getElementById("gradientEndPicker").value});`;

    const html = `
<div style="display: flex; align-items: center; justify-content: center; padding: 6px 18px; border-radius: 10px; font-weight: 700; flex-wrap: wrap; ${backgroundCSS}">
  <img src="${imageUrl}" alt="Customer Profile" style="width: 100px; height: auto; margin-right: 10px;">
  <span style="color: ${textColor}; font-size: ${fontSizePx}; font-weight: bold; text-align:center; ">${badgeText}</span>
</div>`.trim();

    navigator.clipboard.writeText(html);

    // Feedback animation
    copyCodeBtn.textContent = "Copied! ✔";
    copyCodeBtn.style.background = "#4CAF50";
    setTimeout(() => {
      copyCodeBtn.textContent = "Copy Code";
      copyCodeBtn.style.background = "";
    }, 2000);
  });

  // INITIALIZATION
  handleBackgroundToggle();
}

customerbanner();