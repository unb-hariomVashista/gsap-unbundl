function featurelist() {
  // Update preview text
  const FONT_SIZES = {
    small: "12px",
    medium: "14px",
    large: "16px",
  };

  document.getElementById("feature1Text").textContent =
    document.getElementById("feature1Input").value;

  document.getElementById("feature2Text").textContent =
    document.getElementById("feature2Input").value;

  document.getElementById("feature3Text").textContent =
    document.getElementById("feature3Input").value; // Get current color and font size values

  const iconColor = document.getElementById("iconColorPicker").value;
  const textColor = document.getElementById("textColorPicker").value;
  const badgeBg = document.getElementById("badgeBgPicker").value;
  const selectedSize = document.getElementById("fontSizeSelect").value;
  const fontSizePx = FONT_SIZES[selectedSize] || FONT_SIZES["medium"]; // Default to medium // Apply colors to the preview badge

  const badge = document.getElementById("featureBadge");
  badge.style.background = badgeBg;
  badge.style.color = textColor; // Apply text color to the container // Apply font size to all feature items

  document.querySelectorAll("#featureBadge .feature-item").forEach((item) => {
    item.style.fontSize = fontSizePx;
  }); // Apply icon color and update icon font size based on text size (e.g., +2px)

  document.querySelectorAll("#featureBadge .feature-icon").forEach((icon) => {
    icon.style.color = iconColor;
    // Calculate icon size for better alignment
    const textBase = parseInt(fontSizePx.replace("px", ""));
    icon.style.fontSize = `${textBase + 2}px`;
  });

  // Attach listeners for dynamic update
  document.querySelectorAll("input, select").forEach((el) => {
    el.addEventListener("input", featurelist);
  });

  // COPY BUTTON Logic
  const copyCodeBtn = document.getElementById("copyFeatureCode");

  copyCodeBtn.addEventListener("click", () => {
    const iconColor = document.getElementById("iconColorPicker").value;
    const textColor = document.getElementById("textColorPicker").value;
    const badgeBg = document.getElementById("badgeBgPicker").value;
    const selectedSize = document.getElementById("fontSizeSelect").value;
    const fontSizePx = FONT_SIZES[selectedSize] || FONT_SIZES["medium"];
    const iconSizePx = `${parseInt(fontSizePx.replace("px", "")) + 2}px`;

    const feature1Text = document.getElementById("feature1Input").value;
    const feature2Text = document.getElementById("feature2Input").value;
    const feature3Text = document.getElementById("feature3Input").value; // HTML to be copied (Inline styles for portability)

    const html = `
<div style="padding: 15px; max-width: 800px; background: ${badgeBg}; color: ${textColor};">
<div style="display: flex; align-items: flex-start; margin-bottom: 12px; font-size: ${fontSizePx}; line-height: 1.4;">
<span style="margin-right: 8px; font-size: ${iconSizePx}; line-height: 1.4; min-width: ${iconSizePx}; color: ${iconColor};">✔</span>
<span>${feature1Text}</span>
</div>
<div style="display: flex; align-items: flex-start; margin-bottom: 12px; font-size: ${fontSizePx}; line-height: 1.4;">
<span style="margin-right: 8px; font-size: ${iconSizePx}; line-height: 1.4; min-width: ${iconSizePx}; color: ${iconColor};">✔</span>
<span>${feature2Text}</span>
</div>
<div style="display: flex; align-items: flex-start; font-size: ${fontSizePx}; line-height: 1.4;">
<span style="margin-right: 8px; font-size: ${iconSizePx}; line-height: 1.4; min-width: ${iconSizePx}; color: ${iconColor};">✔</span>
 <span>${feature3Text}</span>
</div>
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
// Initial call to set up the badge
featurelist();
