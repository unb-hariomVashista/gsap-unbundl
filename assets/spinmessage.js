function spinmessage() {
  console.log("Spin Builder Loaded");

  let messages = [
    { emoji: "🚀", strong: "500+ items", text: "sold in the last 3 days!" },
    { emoji: "🛒", strong: "2.5K people", text: "have this in carts!" },
    {
      emoji: "👀",
      strong: "7,562 people",
      text: "viewed in the last 24 hours!",
    },
  ];

  const spinLine = document.getElementById("spinLine");
  const fontSizeInput = document.getElementById("fontSizeInput"); // <-- NOW SELECT
  const strongColorInput = document.getElementById("strongColorInput");
  const normalColorInput = document.getElementById("normalColorInput");
  const bgColorInput = document.getElementById("bgColorInput");
  const intervalInput = document.getElementById("intervalInput");
  const messagesContainer = document.getElementById("messagesContainer");
  const copyBtn = document.getElementById("copySpinCodeBtn");

  let currentIndex = 0;
  let intervalTimer = null;

  function renderMessageFields() {
    messagesContainer.innerHTML = "";

    messages.forEach((msg, index) => {
      const row = document.createElement("div");
      row.className = "message-row";

      row.innerHTML = `
        <label>Emoji</label>
        <input type="text" placeholder="Emoji" value="${msg.emoji}" data-field="emoji" data-index="${index}">
        
        <label>Strong text</label>
        <input type="text" placeholder="Strong text" value="${msg.strong}" data-field="strong" data-index="${index}">
        
        <label>Message text</label>
        <input type="text" placeholder="Message text" value="${msg.text}" data-field="text" data-index="${index}">
      `;

      messagesContainer.appendChild(row);
    });
  }

  messagesContainer.addEventListener("input", (e) => {
    const i = e.target.dataset.index;
    const field = e.target.dataset.field;

    messages[i][field] = e.target.value;
    updatePreview();
  });

  function updatePreview() {
    spinLine.innerHTML = "";

    messages.forEach((msg) => {
      const div = document.createElement("div");
      div.className = "spin-widget-item";
      div.innerHTML = `
        ${msg.emoji}
        <span class="spin-widget-strong">${msg.strong}</span>
        ${msg.text}
      `;
      spinLine.appendChild(div);
    });

    const widget = document.querySelector(".spin-widget");
    const viewport = document.querySelector(".spin-widget-viewport");

    widget.style.setProperty("--font-size", fontSizeInput.value + "px");
    widget.style.setProperty("--strong-color", strongColorInput.value);
    widget.style.setProperty("--normal-color", normalColorInput.value);
    widget.style.setProperty("--bg-color", bgColorInput.value);
    widget.style.setProperty("--interval-ms", intervalInput.value);

    viewport.style.height = Number(fontSizeInput.value) + 10 + "px";

    startSpin();
  }

  function startSpin() {
    clearInterval(intervalTimer);

    const rowHeight = spinLine.children[0]?.offsetHeight || 20;

    function rotate() {
      currentIndex = (currentIndex + 1) % messages.length;
      spinLine.style.transform = `translateY(-${currentIndex * rowHeight}px)`;
    }

    intervalTimer = setInterval(rotate, parseInt(intervalInput.value));
  }

  // UPDATED LISTENERS
  fontSizeInput.addEventListener("change", updatePreview); // <-- updated
  strongColorInput.addEventListener("input", updatePreview);
  normalColorInput.addEventListener("input", updatePreview);
  bgColorInput.addEventListener("input", updatePreview);
  intervalInput.addEventListener("input", updatePreview);

  // COPY CODE BUTTON
  copyBtn.addEventListener("click", () => {
    const spinHTML = document.getElementById("spinPreview").outerHTML;

    const css = `
<style>
.spin-widget {
  font-size: ${fontSizeInput.value}px;
  color: ${normalColorInput.value};
  background: ${bgColorInput.value};
  width: 100%;
  padding: 12px;
  padding-bottom: 14px;
}

.spin-widget-viewport {
  overflow: hidden;
  height: ${Number(fontSizeInput.value) + 10}px;
}

.spin-widget-line {
  display: grid;
  grid-auto-rows: auto;
  transition: transform 0.5s ease-in-out;
}

.spin-widget-item {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  white-space: nowrap;
  gap: 4px;
}

.spin-widget-strong {
  font-weight: 700;
  color: ${strongColorInput.value};
}
@media (max-width: 768px) {
.spin-widget {
    padding-inline: 2px;
}
</style>`;

    const jsMessages = JSON.stringify(messages);

    const js = `
<script>
document.addEventListener("DOMContentLoaded", function() {

  const messages = ${jsMessages};

  const spinLine = document.querySelector(".spin-widget-line");
  let index = 0;

  function render() {
    spinLine.innerHTML = "";
    messages.forEach(msg => {
      const div = document.createElement("div");
      div.className = "spin-widget-item";
      div.innerHTML = \`\${msg.emoji} <span class="spin-widget-strong">\${msg.strong}</span> \${msg.text}\`;
      spinLine.appendChild(div);
    });
  }

  function start() {
    const rowHeight = spinLine.children[0]?.offsetHeight || 20;
    setInterval(() => {
      index = (index + 1) % messages.length;
      spinLine.style.transform = "translateY(-" + (index * rowHeight) + "px)";
    }, ${intervalInput.value});
  }

  render();
  start();
});
</script>`;

    const finalCode = css + "\n\n" + spinHTML + "\n\n" + js;

    navigator.clipboard.writeText(finalCode).then(() => {
      copyBtn.textContent = "Copied! ✔";
      copyBtn.style.background = "#4CAF50";
      copyBtn.style.color = "#fff";

      setTimeout(() => {
        copyBtn.textContent = "Copy Code";
        copyBtn.style.background = "";
        copyBtn.style.color = "";
      }, 1500);
    });
  });

  renderMessageFields();
  updatePreview();
}

spinmessage();
