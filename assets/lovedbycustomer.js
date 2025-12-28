
function lovedbycustomer() {
  const FONT_SIZES_CUSTOMER = {
  small: "14px",
  medium: "16px",
  large: "18px",
};

  document.getElementById("badgeText").textContent =
    document.getElementById("badgeTextInput").value;

  document.getElementById("badgeIcon").textContent =
    document.getElementById("iconInput").value; // Get current color and font size values

  const textColor = document.getElementById("textColorPicker").value;
  const badgeBg = document.getElementById("badgeBgPicker").value;
  const selectedSize = document.getElementById("fontSizeSelect").value;
  const fontSizePx =
    FONT_SIZES_CUSTOMER[selectedSize] || FONT_SIZES_CUSTOMER["medium"]; // Default to medium // Apply styles to the preview badge

  const badge = document.getElementById("customerBadge");
  badge.style.background = badgeBg;
  badge.style.color = textColor;
  badge.style.fontSize = fontSizePx; 

document.querySelectorAll("input, select").forEach((el) => {
  el.addEventListener("input", lovedbycustomer);
});

// COPY BUTTON Logic
const copyCodeBtn = document.getElementById("copyCustomerCode");

copyCodeBtn.addEventListener("click", () => {
  const textColor = document.getElementById("textColorPicker").value;
  const badgeBg = document.getElementById("badgeBgPicker").value;
  const selectedSize = document.getElementById("fontSizeSelect").value;
  const fontSizePx =
    FONT_SIZES_CUSTOMER[selectedSize] || FONT_SIZES_CUSTOMER["medium"];
  const badgeText = document.getElementById("badgeTextInput").value; 
  const badgeIcon = document.getElementById("iconInput").value; 

  const html = `
<div style="display: inline-flex; align-items: center; padding: 6px 16px; border-radius: 20px; white-space: nowrap; background: ${badgeBg}; color: ${textColor}; font-size: ${fontSizePx};">
<span style="margin-right: 8px; line-height: 1;">${badgeIcon}</span>
<span>${badgeText}</span>
</div>
`.trim();

  navigator.clipboard.writeText(html); // Feedback animation
  const originalText = "Copy Code";
  copyCodeBtn.textContent = "Copied! ✔";
  copyCodeBtn.style.background = "#4CAF50";
  copyCodeBtn.style.color = "#fff";
  copyCodeBtn.style.transform = "scale(1.05)";
  copyCodeBtn.style.transition = "0.3s";

  setTimeout(() => {
    copyCodeBtn.style.background = "";
    copyCodeBtn.textContent = originalText;
    copyCodeBtn.style.color = "";
    copyCodeBtn.style.transform = "scale(1)";
  }, 2000);
});
}
lovedbycustomer();
