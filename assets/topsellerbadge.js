function topsellerbadge() {
  document.getElementById("leftTextBox").textContent =
    document.getElementById("leftTextInput").value;

  document.getElementById("badgeTitle").textContent =
    document.getElementById("badgeTitleInput").value;

  document.getElementById("badgeSubtitle").textContent =
    document.getElementById("badgeSubtitleInput").value;

  // Colors
  document.getElementById("leftTextBox").style.background =
    document.getElementById("leftBgPicker").value;

  const badge = document.getElementById("badge");
  badge.style.borderColor = document.getElementById("borderColorPicker").value;

  badge.style.background = document.getElementById("badgeBgPicker").value;

  // Text colors
  document.getElementById("badgeTitle").style.color =
    document.getElementById("textColorPicker").value;

  document.getElementById("badgeSubtitle").style.color =
    document.getElementById("textColorPicker").value;


// Attach listeners
document.querySelectorAll("input, select").forEach((el) => {
  el.addEventListener("input", topsellerbadge);
});

// COPY BUTTON — SAME LIKE GIFTCARD BUILDER
const copyCodeBtn = document.getElementById("copyBadgeCode");

copyCodeBtn.addEventListener("click", () => {
  const html = `
<div class="premium-badge" style="border-color:${borderColorPicker.value};background:${badgeBgPicker.value}; display: flex;
    border-radius: 12px;
    border-width: 2px;
    border-style: solid;
    padding: 0;
    overflow: hidden;
    width: max-content;">
  <div class="premium-left" style="background:${leftBgPicker.value}; padding: 12px 18px; font-weight: 700; font-size: 16px; color: #fff; display: flex; align-items: center; justify-content: center;">${leftTextInput.value}</div>
  <div class="premium-content" style="padding: 8px 12px;">
    <div class="premium-text-title" style="color:${textColorPicker.value}; font-weight: 700;font-size: 12px;line-height: 16px;">${badgeTitleInput.value}</div>
    <div class="premium-text-sub" style="color:${textColorPicker.value}; font-size: 10px;margin-top: 2px;font-style: italic;">${badgeSubtitleInput.value}</div>
  </div>
</div>
  `.trim();

  navigator.clipboard.writeText(html);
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
topsellerbadge();
